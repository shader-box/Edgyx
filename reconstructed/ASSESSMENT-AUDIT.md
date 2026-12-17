# Assessment and question format audit

Version 1.5.5 restores random selection for the empty-key outline/work self-checklist. The recovered `originals/module.decoded.js` MCQ branch at line 10385 clicks a random input when `answerValues` is empty. Our backend now supplies real option IDs for that self-check case, so the shared applier can select them without AI or a manual-input popup. It also respects authored minimums and caches selections for repeated passes. The original server implementation remains unavailable.

Version 1.5.2 update: the separate `/api/write` and `/api/write/notes` contracts are now implemented using Puter. The original EdgeEx request contains the instruction text and AI method and consumes `.text` from the response. Classic writing and Edmentum discussion share that contract with optional context. The missing server route was the cause of the writing-service error. See `backend/AI.md` for the implemented behavior and remaining limits.

Update for version 1.5.0: `/api/answers/learnosity` has a Puter cloud fallback for eligible questions without activity validation, and `/api/answers/quick` generates classic choice answers from question content. Classic lookup failure now permits that fallback. The lookup database and Edmentum answer-content adapter remain missing.

This audit compares the saved original client snapshots, readable modules, and current local backend. It describes the implementation gaps and the limits of the existing parser.

## Assessment handling

| Platform or product | Finding |
| --- | --- |
| EdgeEx | The recovered client distinguishes assessments from instructional activities. The backend first extracts activity validation, then uses configured AI for eligible unresolved questions. |
| Classic Edgenuity | The recovered client has separate lookup and content-generation paths. Lookup is unavailable; configured AI serves the choice-content path. |
| Nova | The recovered renderer has a separate frame module and its own question handling. |
| Edmentum | The recovered client uses a different question and response format. The Learnosity extractor cannot interpret that format as a replacement for the Edmentum service. |

The original snapshots are client-side JavaScript. Their presence establishes client behavior but does not establish the implementation, model, or data sources used by the original servers. Puter generation is a new implementation. Unimplemented lookup and writing services still return explicit errors.

## Verified request contracts

| Client path | Request supplied by the recovered client | Current result |
| --- | --- | --- |
| EdgeEx `/api/answers/improv` | `itemIds` from Learnosity sheet references, with question reference/response ID fallbacks | Authenticated HTTP 501; the EdgeEx handler catches the lookup failure and continues to `/learnosity`. Version 1.4.5 removes the client shortcut that returned a synthetic empty answer list. |
| EdgeEx `/api/answers/learnosity` | `activityRes`, current-page `components`, and per-question `questionContext` | Extracts explicit validation, then uses cleaned question/context data for configured Puter generation of eligible missing answers. |
| Classic `/api/answers/quicker` | Deduplicated `questionIds` read from `.question-key` input values | Authenticated HTTP 501. The client expects `answerIds`; question IDs alone do not contain the question or accepted answer. |
| Classic `/api/answers/quick` | `question: {id, context: {text, images}, answers}` collected from the displayed question | Generates choices through Puter when configured. The frontend now retains prompt text even when it shares a block with choices. |
| Edmentum `/api/answers/edmentum/fetch` | `questionIds` derived from launch manifest `ItemId` values | Authenticated HTTP 501. This request contains no question content for AI generation. |
| Classic review `/api/answers/store` | Scraped reviewed `answers` | Authenticated HTTP 501; there is no answer database ingestion implementation. |
| Writing `/api/write` and `/api/write/notes` | `{question,context?,method?}` or `{transcript}` | Version 1.5.2 generates validated text through Puter and returns `.text` for the existing editors/notes consumer. |

Trace points in `reconstructed/module.js`: `handleLearnosity`, `fetchClassicAssessmentAnswerIds`, the `/api/answers/quick` call, and `helper367`. Edmentum uses `fetchEdmentumAnswers` and `helper224` in `reconstructed/module-edmentum.js`. These are recovered client contracts, not recovered server code.

For EdgeEx context, `helper367` reads the surrounding passage and option-image alt text. `helper366` converts math accessibility labels and image descriptions to text, removes script/style nodes, and normalizes whitespace. Passage text is capped at 4,000 characters. This is not a complete visual capture: an image without useful alt text, a canvas, or omitted surrounding content may remain unavailable to a text-only consumer.

## Parser coverage

The current extractor declares 25 Learnosity types. Those include choices, text and formula blanks, dropdowns, matching, classification, highlighting, ordering and graph geometry. The declared types overlap all seven question types in the recovered Nova renderer. Of the recognizable Learnosity question cases in the main recovered module, audio is the exception to the parser's declared coverage. Audio requires a different interaction and assessment workflow.

The recovered Edmentum module contains fourteen distinct uppercase question identifiers, including its own graph and drag-and-drop formats. These identifiers describe a separate response format. Learnosity parser coverage is therefore not evidence of complete Edmentum support.

Graph parsing currently handles points, lines, segments, rays, vectors and circles. Other graph shapes, open-ended manual marking, recordings, uploads and unknown widgets require additional format-specific handling. A parser that has no supplied validation cannot establish the accepted response.

Version 1.4.5 fixes backend parsing of keyed questions under `questionsApiActivity` and item records. Equivalent multiple-choice answer sets no longer conflict solely because their order differs; positional text and structured responses retain their original conflict checks. The EdgeEx frontend still requires an array in `questionsApiActivity.questions`; accepting other backend input shapes does not establish frontend support for them.

## Verification

Verification includes parser and graph normalization tests, authenticated HTTP error tests, and local EdgeEx instruction/quiz integration fixtures. The quiz fixture follows the real captured-activity bridge, local license redemption, failed lookup, validation extraction, and DOM selection. Fixture markup and supplied answers are synthetic; there is no live AI call, school-session submission, or evidence of universal renderer support. The latest full-suite result is recorded in `ACTIVITY-SUPPORT.md`.

Relevant implementation files: `answer-service/activity-answers.mjs`, `reconstructed/graph-response.js`, `reconstructed/ACTIVITY-SUPPORT.md`, and `backend/server.mjs`.
