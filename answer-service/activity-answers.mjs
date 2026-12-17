const TEXT_TYPES = new Set(['clozetext','clozedropdown','clozeformula','clozeformulaV2','imageclozeformula','imageclozeformulaV2','imageclozetext','imageclozedropdown','longtextV2','plaintext','shorttext','text','formula','formulaV2']);
const STRUCTURED_TYPES = new Set(['association','classification','clozeassociation','imageclozeassociation','imageclozeassociationV2','choicematrix','tokenhighlight','orderlist','sortlist']);
export const SUPPORTED_TYPES = ['mcq', ...TEXT_TYPES, ...STRUCTURED_TYPES,'graphplotting'];

export class ActivityInputError extends Error {}

const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);

function unwrap(input) {
  for (let depth = 0; depth < 8; depth++) {
    if (typeof input === 'string') {
      try { input = JSON.parse(input); }
      catch { throw new ActivityInputError('The activity response is not valid JSON.'); }
    } else if (record(input) && own(input, 'activityRes')) {
      input = input.activityRes;
    } else if (record(input) && own(input, 'responseText')) {
      input = input.responseText;
    } else {
      return input;
    }
  }
  throw new ActivityInputError('The response contains too many nested wrappers.');
}

export function collectQuestions(input) {
  const value = unwrap(input);
  if (!record(value)) throw new ActivityInputError('Send an activity response object.');
  const activity = value.data?.apiActivity ?? value.apiActivity ?? value;
  if (!record(activity)) throw new ActivityInputError('The activity data is not an object.');
  const questions = [];
  let recognized = false;
  const append = collection => {
    if (!Array.isArray(collection) && !record(collection)) return;
    recognized = true;
    const entries = Array.isArray(collection) ? collection : Object.entries(collection).map(([reference, question]) =>
      record(question) ? {...question, reference:question.reference ?? reference} : question);
    if (questions.length + entries.length > 10000) throw new ActivityInputError('The response contains too many question records.');
    questions.push(...entries);
  };
  append(activity.questionsApiActivity?.questions);
  append(activity.questions);
  if (Array.isArray(activity.items) || record(activity.items)) {
    recognized = true;
    for (const item of Object.values(activity.items)) append(item?.questions);
  }
  if (!recognized) throw new ActivityInputError('No activity question list was found in this response.');
  if (questions.length > 10000) throw new ActivityInputError('The response contains too many question records.');
  return questions;
}

export function questionId(question) {
  for (const value of [question.metadata?.sheet_reference, question.reference, question.response_id, question.id]) {
    if ((typeof value === 'string' && value.trim()) || (typeof value === 'number' && Number.isFinite(value))) {
      return String(value);
    }
  }
  return null;
}

function textValue(value) {
  // Alternative values for one blank are represented as an array; use its first accepted value.
  for (let depth = 0; depth < 16; depth++) {
    if (Array.isArray(value)) value = value[0];
    else if (record(value) && own(value, 'value')) value = value.value;
    else if (['string', 'number', 'boolean'].includes(typeof value)) return String(value);
    else return null;
  }
  return null;
}

function extractQuestion(question) {
  const validation = question.validation;
  if (!record(validation)) return {reason:'missing_validation'};
  const responses=[validation.valid_response, ...(Array.isArray(validation.alt_responses) ? validation.alt_responses : [])];
  if(question.type==='graphplotting'){
    const legacy=Array.isArray(validation.valid_response)?validation.valid_response:validation.valid_responses;
    if(Array.isArray(legacy)){
      const score=validation.valid_score==null?1:Number(validation.valid_score);
      for(const value of legacy.every(shape=>record(shape)&&typeof shape.type==='string')?[legacy]:legacy)responses.push({score,value});
    }
  }
  const candidates = responses
    .filter(response => record(response) && own(response, 'value'))
    .map(response=>({...response,score:response.score??1}))
    .filter(response => typeof response.score === 'number' && Number.isFinite(response.score) && response.score > 0);
  if (!candidates.length) return {reason:'missing_scored_response'};
  const response = candidates.reduce((best, next) => next.score > best.score ? next : best);
  if(question.type==='graphplotting'){
    const graph=normalizeGraphResponse(response.value);
    if(!graph.ok)return {reason:graph.reason,parsedResponse:response.value};
    return {type:question.type,answerValues:graph.shapes,graph:{canvas:question.canvas??{},grid:question.grid??{},ignoreRepeatedShapes:validation.ignore_repeated_shapes??'no'}};
  }
  if (!SUPPORTED_TYPES.includes(question.type)) return {reason:'unsupported_type',parsedResponse:response.value};
  const raw = Array.isArray(response.value) ? response.value : [response.value];
  if (!raw.length) return {reason:'empty_response'};
  let answerValues;
  if (question.type === 'mcq') {
    if (!raw.every(value => typeof value === 'string' || typeof value === 'number')) return {reason:'unsupported_response_shape'};
    answerValues = raw.map(String);
    if (Array.isArray(question.options)) {
      const options = new Set(question.options.filter(record).map(option => String(option.value)));
      if (answerValues.some(value => !options.has(value))) return {reason:'answer_option_missing'};
    }
  } else if(TEXT_TYPES.has(question.type)) {
    answerValues = raw.map(textValue);
    if (answerValues.some(value => value === null)) return {reason:'unsupported_response_shape'};
    if(question.type==='longtextV2'&&(answerValues.length!==1||!answerValues[0].trim()))return {reason:'empty_response'};
  } else {
    // Preserve positions, indexes, matrix rows and structured math values.
    answerValues=raw;
  }
  const result={type:question.type, answerValues};
  if(question.type==='choicematrix'&&Array.isArray(question.stems))result.stems=question.stems;
  if(STRUCTURED_TYPES.has(question.type)&&Array.isArray(question.possible_responses))result.possibleResponses=question.possible_responses;
  return result;
}

/** Read validation data supplied by the caller. Never executes or fetches question content. */
export function extractActivityAnswers(input) {
  const questions = collectQuestions(input);
  const groups = new Map();
  const unresolved = [];
  for (const question of questions) {
    if (!record(question)) {
      unresolved.push({questionId:null, type:null, reason:'invalid_question'});
      continue;
    }
    const id = questionId(question);
    if (id === null) {
      unresolved.push({questionId:null, type:question.type ?? null, reason:'missing_question_reference'});
      continue;
    }
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(question);
  }
  const answers = [],parsedResponses=[];
  for (const [id, copies] of groups) {
    const extracted = copies.map(extractQuestion);
    const accepted = extracted.filter(result => !result.reason);
    // MCQ selections are a set; ordering remains meaningful for blanks and structured answers.
    const signatures = new Set(accepted.map(result => JSON.stringify({
      type:result.type,
      answerValues:result.type === 'mcq' ? [...new Set(result.answerValues)].sort() : result.answerValues,
    })));
    if (signatures.size > 1) {
      unresolved.push({questionId:id, type:copies[0].type ?? null, reason:'conflicting_validation'});
    } else if (accepted.length) {
      answers.push({questionId:id, ...accepted[0]});
    } else {
      unresolved.push({questionId:id, type:copies[0].type ?? null, reason:extracted[0].reason});
      if(own(extracted[0],'parsedResponse'))parsedResponses.push({questionId:id,type:copies[0].type,response:extracted[0].parsedResponse});
    }
  }
  return {
    error:false,
    source:'activity-validation',
    answers,
    unresolved,
    parsedResponses,
    summary:{questions:answers.length + unresolved.length, answered:answers.length, unresolved:unresolved.length},
  };
}
import {normalizeGraphResponse} from '../reconstructed/graph-response.js';

