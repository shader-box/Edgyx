# Activity response capture and answer coverage

Version 1.5.5 restores the original random-click behavior for outline/work self-checklists with an explicitly empty validation answer list. The backend returns actual option IDs with `source: "unscored-random"`, honors the authored selection minimum, and keeps repeated selections stable for five minutes. The existing shared applier selects those boxes without an input-required popup or cloud request. Factual questions with empty validation retain the version 1.5.4 AI fallback.

Verification for 1.5.5: all 205 tests, generated-script syntax and activation checks passed. A real authenticated request to the restarted backend selected one of the supplied six checklist options with zero AI attempts; repeating it kept the same selection. The page integration fixture showed one checked box and no modal. The temporary verification credential was revoked, and the installer matched the rebuilt file. No school-page submission was performed.

Version 1.5.4 fixes skipped AI fallback for empty MCQ and other supported validation records, including empty graph compositions. Console diagnostics distinguish AI attempts from validation-only extraction. Its personal-checklist input prompt is superseded by version 1.5.5 for the empty-key self-check case.

Version 1.5.3 captures the full visible prompt for each mounted question while excluding editor answers and toolbar content. The activity AI instructions support open-ended `longtextV2` claims without requiring a scored answer. Blank manual validation can fall back to AI, and an unsuccessful generated answer reports its AI outcome. Matching rich-editor instances are updated through their native API and checked after rendering. All 198 tests and the activation smoke test passed. A live authenticated generation check using the supplied claim prompt returned one written answer with no unresolved entries; the backend was restarted and the rebuilt installer verified.

Version 1.5.2 implements `/api/write` and `/api/write/notes` through Puter. EdgeEx writing capture includes the original instruction, accessible math text and nearby passages. Rich editors receive escaped text, writing failures show their actual error and release the busy state, and notes use valid JSON serialization. All 192 tests, the generated-script activation check and a real authenticated cloud writing request passed. The backend was restarted and the installer was verified to serve the rebuilt 1.5.2 file.

Version 1.5.0 adds configurable Puter cloud generation after activity validation extraction, plus classic choice generation and a fix for omitted classic question text. See `backend/AI.md`. Existing parser/UI limitations still apply. Provider credentials are backend-only, and live generation requires connecting a Puter account. Tests use a substituted cloud transport and do not establish live provider accuracy.

Version 1.4.5 fixes nested keyed question collections in the backend parser and false conflicts between equivalent MCQ answer sets. Blank positions and ordered responses remain significant. The active client now sends `/api/answers/improv` to our backend instead of synthesizing an empty success; the EdgeEx assessment handler falls back to validation extraction after the explicit HTTP 501. Writing subroutes, including notes, consistently report the missing service rather than HTTP 404. Local instruction and quiz integration fixtures cover capture through DOM selection; neither fixture calls an AI provider or submits a school assessment.

Verification for 1.4.5: all 164 tests passed using `node --test reconstructed/*.test.mjs backend/*.test.mjs answer-service/*.test.mjs main.clean.test.mjs offline-audit.test.mjs local-server.test.mjs`. Rebuild with `node tools/build-userscript.mjs`, run the existing server with `node backend/server.mjs`, and reinstall `dist/nexus-readable.user.js`. No new provider credentials or configuration were added; AI generation and the answer database remain unavailable.

The generated userscript observes XHR and fetch responses for `https://items.learnosity.com/<any-version>/activity?...a=get`. It leaves the request URL, signed request body, and page response unchanged. Its Learnosity frame bridge runs at document start. A parent inbox keeps early responses until the UI and local license initialize. The response then reaches our protected `/api/answers/learnosity` endpoint as JSON.

The endpoint reads accepted responses already present under `validation.valid_response` or positive-score alternatives. It chooses the highest score and uses the documented default score of 1 when omitted. It does not generate answers when validation is absent. Conflicting copies remain unresolved. Parser metadata, question IDs, and original response values are not taken as evidence of a correct answer by themselves.

| Format group | Parsed types |
| --- | --- |
| Graphing | `graphplotting` (points, lines, segments, rays, vectors and circles) |
| Choices | `mcq`, `choicematrix`, `tokenhighlight` |
| Text | `clozetext`, `imageclozetext`, `longtextV2`, `plaintext`, `shorttext`, `text` |
| Dropdowns | `clozedropdown`, `imageclozedropdown` |
| Math | `clozeformula`, `clozeformulaV2`, `imageclozeformula`, `imageclozeformulaV2`, `formula`, `formulaV2` |
| Matching and labels | `association`, `clozeassociation`, `imageclozeassociation`, `imageclozeassociationV2` |
| Classification and ordering | `classification`, `orderlist`, `sortlist` |

Matrix rows and classification cells retain nested arrays. Text blanks retain all positions and numeric zero. Accepted responses for other widget types are retained in `parsedResponses`, with an explicit `unsupported_type` entry in `unresolved`; they are not passed off as applied answers. Drawing, recordings, file uploads, custom widgets and manual-marking essays are not universally supported. Graph polygons, labels, sine curves and parabolas are not yet automated.

Version 1.4.4 fixes controlled multiple-choice selection. It uses the associated visible label for hidden inputs, waits for both the native checked value and Learnosity's `lrn_selected` renderer state, and resolves inputs again after every change. Extra selections are cleared before all required answers are selected. Already-correct choices are left selected. Matrix rows use the same asynchronous selection and resolve their current inputs after rerendering. Failed or cancelled clicks return a specific reason and stop progression. Regression fixtures cover delayed controlled updates and replacement input nodes. Chrome verification showed that selecting through the visible label correctly updates both required boxes; that diagnostic change was restored to the prior selection without submitting.

Version 1.4.3 fixes a false graph-confirmation failure in the real renderer's heading/list markup. Reading the entire region as `textContent` concatenated `Created graph shapes` and `Line...` without a word boundary. Confirmation now reads individual list items; coordinate and SVG checks remain active. Regression fixtures reproduce the actual heading and list structure observed through Chrome.

Version 1.4.2 adds a Learnosity graph parser and keyboard driver. Modern scored validation, legacy `valid_responses`, nested alternatives, and composition wrappers are supported. Anchor IDs are resolved to coordinates; sub-element points are not drawn again as standalone answers. `actions` and `undo` strings in supplied response JSON are never executed.

The graph driver calibrates coordinates from the rendered SVG's tick labels rather than assuming the canvas matches its unpadded bounds. It uses the page's selected tool and keyboard cursor, checks each cursor movement, then checks the renderer's recorded shape and actual SVG geometry. It handles repeated passes without duplicating shapes and uses reversible Undo to replace an existing graph. Unsupported tools, invalid references, off-grid/unreachable points, out-of-view anchors, and unresponsive renderers stop progression with a specific reason. This does not claim support for every graph tool or locale.

Chrome inspection confirmed that the shown line graph records a line through `(0, -8)` and `(4, 0)` using the native keyboard controls. That diagnostic input was undone and the original empty graph/cursor restored without submission. The generated userscript's new driver is covered by local renderer tests; its installed copy still requires a live end-to-end check after updating.

The recovered Edgenuity and Nova answer switches have no `graphplotting` branch. The separate Edmentum `GRAPH` branch uses `canvas.paperCanvas` and cannot directly drive Learnosity's SVG graph. This is a finding about the recovered snapshots, not proof of every live original version's behavior.

Version 1.4.1 waits for question mounting and control rendering, re-queries controls after DOM replacement, and waits for selection/placement acknowledgements. Classification supports numeric and numeric-string response indexes and maps authored math/HTML labels through the original response pool. Already-placed answers remain valid when the source pool is empty. A changed question cancels pending application.

The shared applier uses native input/change events, selects exactly the requested checkbox/radio set, matches shuffled matrix rows using their stems, and uses the page's existing drag controls. Drag placement and ordering must be confirmed before progression. The Nova frame reports unsuccessful application back to the parent, which stops automatic submission. Complex math widgets and real browser-extension integration still need live verification. No claim is made that every question renderer or platform variant works.

There are only two license platforms: `edgenuity` (including EdgeEx and Nova) and `edmentum`. Existing user locks and expiry are preserved during platform migration. Normal and service licenses remain the two user license types. Administrator, session, and service API credentials are separate authentication roles.

Edmentum and classic Edgenuity answer lookups containing only question IDs still require an answer database/provider. This backend does not possess Nexus's database or AI service; those routes return an explicit HTTP 501.

The validation shapes were checked against Learnosity's [question type reference](https://help.learnosity.com/hc/en-us/articles/16684586288925-question-types), [graphing schema](https://help.learnosity.com/hc/en-us/articles/16685295290397-Graphing-graphplotting), [choice matrix schema](https://help.learnosity.com/hc/en-us/articles/16685251694749-Choice-matrix-choicematrix), [order list schema](https://help.learnosity.com/hc/en-us/articles/16685246351645-Order-list-orderlist), and [response formats](https://help.learnosity.com/hc/en-us/articles/26076278679069-Template-submission-Endpoints-Data-API).

Tests cover the capture bridge, early response delivery, a real local backend round trip through the EdgeEx handler to a selected answer, parser formats, DOM application failures, and preservation of license user locks. These are local fixture tests, not a live school-session test.
