/** Convert generated plain text to safe rich-editor content while preserving line breaks. */
export function editorHtmlFromText(value) {
  if(typeof value!=='string'||!value.trim())throw new Error('The writing service returned no text.');
  return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;').replace(/\r\n?|\n/g,'<br>');
}

/** Read a text response from the answer shapes already used by the clients. */
export function getAnswerText(answer) {
  while (Array.isArray(answer)) answer = answer[0];
  if (answer != null && typeof answer === 'object') answer = answer.value ?? answer.answer;
  if (answer == null || typeof answer === 'object') return null;
  return String(answer);
}

/** Use the field's own browser realm and native setter so framework listeners see edits. */
export function setAnswerFieldValue(field, answer) {
  const text = getAnswerText(answer);
  if (!field || text === null) return false;
  const browser = field.ownerDocument?.defaultView ?? globalThis;
  const constructor = {
    INPUT: browser.HTMLInputElement,
    TEXTAREA: browser.HTMLTextAreaElement,
    SELECT: browser.HTMLSelectElement,
  }[field.tagName];
  const setter = constructor && Object.getOwnPropertyDescriptor(constructor.prototype, 'value')?.set;
  const write = value => setter ? setter.call(field, value) : (field.value = value);
  const previous = field.value;
  write(text);
  if (String(field.value) !== text) {
    write(previous);
    return false;
  }
  for (const type of ['input', 'change']) {
    field.dispatchEvent(new browser.Event(type, {bubbles:true}));
  }
  return true;
}

export function applyLearnosityTextAnswers(container, answers, selector = '.lrn_cloze_response') {
  if (!container || !Array.isArray(answers)) return 0;
  let applied = 0;
  const fields = Array.from(container.querySelectorAll(selector));
  for (let index = 0; index < fields.length; index++) {
    if (setAnswerFieldValue(fields[index], answers[index])) applied++;
  }
  return applied;
}

/** Select a native choice once, preserving the browser's click/change behavior. */
export function selectAnswerInput(field) {
  if (!field || !['checkbox', 'radio'].includes(field.type)) return false;
  if (field.checked) return true;
  if (field.disabled || typeof field.click !== 'function') return false;
  field.click();
  return field.checked === true;
}
