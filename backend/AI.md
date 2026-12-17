# Cloud AI answers through Puter

Version 1.5.5 restores the original random-click behavior for an outline/work self-checklist whose activity validation explicitly contains an empty answer list. It selects one actual option, or the authored minimum number of distinct options, without calling AI or displaying the input-required popup. The backend labels these records `source: "unscored-random"`; they are not claimed to be scored answers. Selections are cached per owner and question for five minutes so repeated passes do not toggle different boxes. No new configuration is needed.

Version 1.5.4 fixes the empty-response fallback for MCQ, dropdown, matching, ordering and other supported formats. Empty graph compositions can also request AI geometry. Previously only empty `longtextV2` records were eligible. Malformed or obsolete validation can now request a fresh generated answer, but conflicting accepted validation remains unresolved. Client diagnostics show AI status and attempted-question count.

For other personal checklists without an explicit empty answer list, the backend uses supplied `questionContext[id].ownWork`, `.outline` or `.draft` text, or returns `user_input_required` when that context is missing. Factual questions with empty validation still use the normal AI fallback. The version 1.5.4 input-required behavior for the empty-key outline checklist is superseded by version 1.5.5.

Version 1.5.3 fixes unscored `longtextV2` writing inside the activity-answer route. Per-question page context now captures the visible topic and instruction from the surrounding question container, excluding editable student answers, toolbars and navigation. Capture waits for the requested question reference to mount. This covers prompts whose actual topic is above the editor while the activity stimulus only says to write a claim.

The AI prompt explicitly handles open-ended writing with several valid positions rather than requiring a scored answer key. Blank longtext validation can trigger generation. If AI abstains or returns an invalid value, unresolved entries now identify `ai_no_answer` or `ai_invalid_answer` and retain the original parser reason as `validationReason`. Rich-editor application selects the matching CKEDITOR/NGCKEDITOR instance when available, waits for the new content, and emits change events after the update.

Version 1.5.2 restores the separate writing paths described below. The original EdgeEx writer sends `{question,method}` to `/api/write` and applies the returned `.text` through NGCKEDITOR. Classic writing and Edmentum discussion also use this route, sometimes with `context`. The saved decoded original confirms those contracts; the original server implementation was not recovered. Our previous backend still returned HTTP 501 here, which caused the writing error even while choice-answer generation worked.

The backend now accepts `/api/write` with `question`, optional string `context`, and `method` (`aionly` or `aihumanize`), and `/api/write/notes` with a `transcript`. Both call the configured Puter adapter, validate a nonempty `{text}` response, preserve the license checks, and use a bounded five-minute credential/content cache. The `aihumanize` setting selects natural wording in this implementation; it does not call or reproduce an external humanizer service.

EdgeEx writing capture now includes nearby passage text and accessible math labels. Generated writing stays plain text in the API and is escaped before entering rich-text editors. Notes containing quotes or newlines are serialized as JSON correctly. Failed writing requests display the actual escaped error and release the busy state for retry. No live school submission is part of verification.

Version 1.5.0 adds actual cloud generation to the existing authenticated answer backend. It calls the official Puter SDK, not a local language model or Nexus's service. Puter provides a free monthly allowance; its amount and model availability are controlled by Puter. This is not unlimited free inference. When the allowance is exhausted the backend reports `ai_quota_exhausted`. It never creates an account, buys credits, upgrades a plan, or switches to a separate paid API automatically. If you connect an already-paid Puter account, calls use that account's allowance and billing settings.

## Connect and run

From the project folder:

```powershell
npm ci --prefix backend
node backend/connect-ai.mjs
node backend/check-ai.mjs
node backend/server.mjs
```

The connect command opens the official Puter sign-in flow. Complete it in your browser. The SDK's local callback saves the token to `backend/data/ai.json`; the token is never printed or bundled into the userscript. That directory is ignored by Git. Protect this file like a password. `node backend/check-ai.mjs` makes one real cloud request with a simple arithmetic question and checks the returned option. It reports a configuration error if no token is present.

If the backend is already running, restart it after connection. Configuration is loaded at startup. As an alternative to the local file, set `PUTER_AUTH_TOKEN` in the backend process environment. `AI_MODELS` is an optional comma-separated ordered list of up to three Puter model IDs. The default is `openai/gpt-4o-mini`, then `openai/gpt-4.1-mini`. The example file is `backend/ai-config.example.json`; its empty token is deliberately not a credential.

Rebuild and install the updated client:

```powershell
node tools/build-userscript.mjs
```

Install `dist/nexus-readable.user.js`, or open `http://127.0.0.1:4181/nexus.user.js` with your userscript manager. Keep your existing user license. The userscript talks to your backend on port 4181; that backend sends selected question content to Puter's cloud. The provider token stays on the backend. Classic Edgenuity also requires its existing **AI guessing for unknown questions** setting to be enabled.

## Implemented paths

| Path | Behavior |
| --- | --- |
| `POST /api/answers/learnosity` | Reads existing validation first. Empty-key outline/work self-checklists receive real option IDs with `source: "unscored-random"` and zero cloud attempts. Sends up to eight other eligible unresolved questions per request to AI with question fields, page components and passage context. Validates responses with the existing parser and returns `source: "ai"` on generated answer records and an `ai` status object. |
| `POST /api/answers/quick` | Receives classic Edgenuity's `question: {id, context: {text, images}, answers}`. Requires actual text and unique choice/dropdown IDs. Returns only validated `answerIds` from supplied options. |
| `/api/answers/quicker` | Still reports HTTP 501 because there is no stored-answer database. The owned frontend now recognizes that specific failure and continues to its enabled content-based AI fallback. Authentication and network failures remain errors. |
| `POST /api/write` and `POST /api/write/notes` | Generate validated writing text and study notes through the same provider. |
| Other lookup and Edmentum answer routes | Still report their unavailable service explicitly. They are not fake AI endpoints. |

Classic extraction now keeps the prompt when the same page block contains both question text and choices. Previously that branch sent choices while omitting the prompt. EdgeEx generation errors are displayed with a concrete configuration/quota/provider reason.

## Reliability and data handling

- Strict JSON output is requested. Single scalar choices and text blanks are normalized to one-element lists before validation, matching the existing activity format. The backend separately validates IDs, duplicate records, JSON values, choice membership and selection count, dropdown values, positional blanks, matrix indexes, ordering permutations, classification indexes and graph geometry. This validates format and applicability; it does not prove an AI answer is correct.
- Supplied accepted activity responses are preserved. Missing or zero-score validation can trigger AI. Conflicting accepted validation and unsupported widgets are not overwritten by guesses. The model is told to abstain when essential context is unavailable. Invalid generated answers remain unresolved.
- Cloud requests have a 14-second total deadline, a 1,600-token output cap, two-request concurrency cap, bounded retries and model fallback for transient/unavailable-model failures. Authentication and allowance errors are not retried. Long `Retry-After` values return a rate-limit error rather than retrying early. Invalid JSON stops with an explicit error. The SDK receives an abort signal; an in-flight model call may still consume provider allowance after cancellation.
- Identical requests share in-flight work. A maximum of 100 owner-and-content-specific results are cached in memory for five minutes. No AI question cache is written to disk. Requests over the 64,000-character context budget are rejected, and questions beyond eight are reported as deferred.
- Only selected question fields and cleaned context are forwarded. Account/session structures and obvious credential fields are excluded; script/style nodes are removed. Arbitrary question text could still contain personal information. No backend code fetches page URLs or image URLs. Images are represented by available descriptions, not pixel data.
- Existing license checks, scopes, user binding and revocation apply before generation. A cached answer cannot bypass those checks.

## Limits and verification

Version 1.5.5 passed all 205 tests, the generated-script syntax check and the activation smoke test. After restarting the backend, an authenticated HTTP request with the supplied six-option outline checklist returned one existing option, no unresolved entries and zero AI attempts. Repeating the request retained the same selection. The temporary verification credential was revoked, and the served installer matched the rebuilt 1.5.5 file byte-for-byte. The page integration fixture confirmed one selected checkbox and no modal; this was not a live school-page submission.

Edmentum's existing answer lookup contains only item IDs, without question text or choices. Its separate extraction/generation adapter remains missing; Edmentum discussion writing uses the now-supported `/api/write` route. Classic free-text tasks that require choice IDs instead of `/api/write`, online content that depends on the unimplemented `/api/fetch` service, audio, uploads, unimplemented graph tools, image-dependent questions without adequate descriptions, and arbitrary custom widgets are not covered. Learnosity's 25 parser formats are not a guarantee that AI can solve every question or that every renderer works.

Offline tests substitute only the cloud transport and exercise actual authenticated HTTP routes, extraction, validation, merging and UI selection. They cover retries, cancellation, quota failures, invalid outputs, cache isolation, empty-response fallback across formats, EdgeEx choice application, random checklist selection with no popup or AI call, authored selection minimums, repeat stability, writing context capture, delayed question mounting, safe editor insertion and retry after a writing failure. A manual longtext fixture follows captured activity through page-context extraction, authenticated HTTP generation and a native rich-editor update. Such tests do not establish live model accuracy.

Puter is now connected locally. The real `node backend/check-ai.mjs` request passed using `openai/gpt-4o-mini`. A separate authenticated HTTP request to the running backend's `/api/answers/learnosity` also generated and returned the correct option for a simple arithmetic question without supplied validation. Its temporary verification API key was revoked immediately afterward. These checks establish live connectivity and response handling for that example, not accuracy on all question types. The backend is running at `http://127.0.0.1:4181` with the saved provider connection.

A live authenticated `/api/write` check against version 1.5.2 returned “The plant grows 6 cm in three days.” from a prompt asking for three days of growth and context specifying 2 cm per day. The temporary verification key was revoked. The installer response was verified byte-for-byte against the rebuilt userscript; no live school submission was performed.

A live authenticated `/api/answers/learnosity` request against version 1.5.3 also generated a nonempty claim for the supplied individual-freedoms/national-security prompt with zero-score manual validation. It returned one generated answer and no unresolved entries. The temporary verification key was revoked and the served userscript was checked against the rebuilt file. This live check used the provided prompt with a representative payload; the installed school-session DOM has not been inspected or submitted.

Version 1.5.4 live verification generated the correct two prime-number choices from an MCQ with an empty validation list. Its outline-checklist input prompt is historical and has been replaced by the requested random-selection behavior in version 1.5.5.

Provider references, checked December 16, 2026: [Puter usage allowance](https://docs.puter.com/user-pays-model/), [Node.js support](https://docs.puter.com/supported-platforms/#nodejs), [chat API and structured output](https://docs.puter.com/AI/chat/), [available models](https://developer.puter.com/ai/models/), and [terms](https://puter.com/terms).
