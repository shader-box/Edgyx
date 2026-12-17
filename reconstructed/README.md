# Nexus source review

## Using our local backend

Run `node backend/server.mjs`, rebuild using `node tools/build-userscript.mjs`, and replace the installed script with `dist/nexus-readable.user.js`. Version **1.4.4** uses `http://127.0.0.1:4181` by default. Enter a normal or service license from our admin panel in the existing activation box. No separate connection menu is required. The only license platforms are `edgenuity` (including EdgeEx and Nova) and `edmentum`. Existing EdgeEx/Nova bindings and sessions migrate automatically, keeping user IDs and key expiry unchanged.

Version 1.4.0 installs an early XHR/fetch capture in the Learnosity frame and on matched platform pages. It observes only the existing `activity?...a=get` request, then sends its response to the platform module. It does not modify signed request bodies or request different permissions. An inbox retains early responses until activation/UI initialization, and stale responses from older requests do not replace a newer question. The Learnosity frame uses the parent's Edgenuity license rather than introducing a platform/key type.

Install the current build from <http://127.0.0.1:4181/nexus.user.js>. Its header lists local backend permissions, the Learnosity frame match, and `document-start`. Nexus API domains are absent from `@connect`. See [activity parser and application coverage](ACTIVITY-SUPPORT.md) for the 25 handled formats and remaining application limitations.

Activation, login, removal of service access, and answer requests use our backend. Sessions are bound to the detected platform/user and checked by the server on startup; old vendor authentication caches are not accepted. Only session tokens are cached, and sessions are excluded from configuration exports. The original shared encryption value is retained only for compatibility with older internal callers; it does not authorize backend access.

Styles, menu HTML, and the logo are bundled. Modules are built from the readable local sources. The build ID appears in the header description, startup log, and `dist/build-info.json`. Old Nexus API destinations are blocked by the transport adapter. Google fonts and icon styles may still use their public CDNs.

The local answer endpoint extracts accepted answers present in supplied Learnosity activity validation. It does not recreate Nexus's answer database or AI service. Other answer lookup routes explicitly return HTTP 501. Missing validation stays unresolved. Edmentum and classic Edgenuity ID-only answer lookups therefore require a future backend implementation.

HTTP failures retain status, response headers, and JSON messages. Error modals escape remote text and do not invent error IDs.

Checks: `node --test reconstructed/*.test.mjs backend/*.test.mjs answer-service/*.test.mjs main.clean.test.mjs offline-audit.test.mjs local-server.test.mjs`. `node tools/smoke-userscript.cjs` runs the generated script in JSDOM against an isolated real local backend, activates a fixture service license through the original UI, and verifies the default request destination. This does not test the browser extension or a live school session. `backend-client.js` and its tests remain as a legacy optional-connection utility; the generated script does not include or register it.

Repeat-pass fixes: native radio and checkbox answers now use a shared selection helper that avoids clicking an already-selected choice, reports disabled or cancelled selections as failures, and works for inputs owned by iframe documents. Classic assignment application stops progression when a returned answer fails to apply, and malformed assignment answer lists are rejected. Loading text now says answers are being looked up without claiming AI is always involved. These are client reliability improvements over the original behavior.

Answer application now shares `answer-fields.js`: native field setters and input/change events let the page register edits in classic Edgenuity and Edmentum. Numeric zero is preserved, unmatched dropdown values restore the previous selection, nested Learnosity text responses are unwrapped, and multiple text blanks are filled individually. Classic dropdown answers also locate their select through an option group. The userscript build embeds this helper with each reconstructed module.

Latest answer-path fixes: classic Edgenuity caches stored-answer lookups by the full current question set, shares concurrent requests, reuses empty results, and retries failed lookups. Switching assessments replaces the cache, and late responses from a previous question set cannot replace the current answer array. Edmentum deduplicates lookup IDs, accepts both string and numeric question IDs, matches whole IDs, and rejects malformed backend answer lists before applying them. These are reliability improvements over the corresponding original client paths.

Run `node --test reconstructed/answer-fields.test.mjs reconstructed/assignment-progress.test.mjs reconstructed/platform-answers.test.mjs reconstructed/answer-routing.test.mjs reconstructed/restoration.test.mjs reconstructed/review.test.mjs main.clean.test.mjs offline-audit.test.mjs local-server.test.mjs` for all 58 checks. Answer-routing tests use local fixtures; live backend and classroom integration remain unverified.

Classic assessment routing now stops answer retrieval after either a direct stored-answer ID match or a successful adjusted-ID match. The original also fell through to the AI fallback after the second match; the readable build fixes that behavior. If neither matches, disabled guessing still stops the question, while enabled guessing permits the existing fallback. The generated local build routes EdgeEx answer requests through our backend; the legacy transport remains only for fixture hosts without the local adapter.

Run `node --test reconstructed/answer-routing.test.mjs` for the four local routing checks. These cover direct matches, adjusted matches, disabled guessing, and unresolved questions with guessing enabled.

Current restoration status: the readable reconstruction has been edited directly. The account adapters, cookie and student-name helpers, browser hooks, service configuration, module import, and original launch-page branch have been recovered. The exclusions below describe the earlier review snapshot and are no longer a complete description of the current files. Debugger placement, obfuscator bookkeeping, and full timing/closure equivalence remain unrestored or unverified. The launch-page branch is the original button handling and addon message, not the separate addon itself.

Build the installable userscript with `node tools/build-userscript.mjs`. Output: `dist/nexus-readable.user.js`. Edit the readable files here and rebuild. This build embeds the reconstructed modules instead of downloading their obfuscated replacements. It preserves the original platform matches and userscript grants; automatic update URLs are omitted so an update cannot replace the readable build.

Validation: `node --test reconstructed/restoration.test.mjs reconstructed/review.test.mjs main.clean.test.mjs offline-audit.test.mjs local-server.test.mjs` passes 32 checks. All three readable modules also pass a mocked browser import smoke check. Tests use local fixtures; live platform integration has not been tested. The loader supports fixture overrides. Both menu blur callbacks now retain and remove the registered listener correctly. Follow-up fixes restore URL-safe token decoding, session-scoped instance/review storage, mutable bindings used by generated setters, and the original platform-specific window selection. The localhost integration check fetches the generated userscript and its dependencies and parses the result.

`node tools/smoke-userscript.cjs` additionally checks activation against an isolated local backend and blocks platform fetches. The smoke tool uses the existing local JSDOM installation; set `NEXUS_DECODE_DEPS` to another dependency directory when needed.

[Loader](loader.js) · [Edgenuity](module.js) · [Nova](novamodule.js) · [Edmentum](module-edmentum.js) · [Function index](INDEX.md)

This is a static reconstruction of the supplied Nexus 1.2.0 loader and the three JavaScript files returned by its module URLs. The URLs have no version pin. These snapshots cannot establish which builds were served when the loader was originally distributed.

## How to read the files

Start at `startNexus` in the loader. Its `initialize` function checks the version, authenticates and selects a module. Each module exports `nexusOnTop`. The [index](INDEX.md) links named functions and classes to their line numbers. Comments such as `VV70gql → tcn540` identify the implementation and wrapper in the input. Descriptive names are inferred. Numbered helpers indicate that a more specific name was uncertain.

The rewrite decodes the LZ dictionary, Base91 strings and constant lookups. It resolves browser globals, expands the dispatch tables and combines forwarding functions with their implementations. Some indirect calls, generated locals and bundled QR code helpers remain. The general REA analysis timed out and recorded partial evidence `ev_5adddf9ec6afd59f6e4e2ad8594c361dcf261bbd9c604e3f437d59ff15d870e4`. A separate Babel pass parsed all four sources locally.

## Differences that affect behavior

- The loader exposes `createNexusReview(host)` instead of starting on import. The generated userscript supplies browser and userscript APIs and starts it automatically.
- The readable build embeds local reconstructed modules and uses our local backend by default. Fixture adapters remain available for local tests.
- The loader's flattened control flow, callbacks and UI text were reconstructed by hand in places. Debugger statements and obfuscator bookkeeping, including some function length overrides, remain removed. Timing, function identity, property names, closure behavior and error handling can differ. Full runtime equivalence is unverified.
- Styles, menu fragments and the logo are embedded in the generated script. The readable module source also retains legacy fetch paths for test hosts without our backend adapter.

## Verification

Run the test command above. The suite includes 32 passing checks across the reconstructed loader, restored adapters, prior offline behavior, and the localhost server. Hook tests use mocked browser APIs; downloaded original scripts and live account sessions are not executed. Full runtime equivalence remains unverified.

## Input hashes

SHA-256 values cover the original file and the received JavaScript after HTTP decompression. All three module responses were HTTP 200 from `api-rs.nexusbot.net`.

| Input | Bytes | SHA-256 |
|---|---:|---|
| `main scrtip.js` | 431,575 | `b9406a7a54bf6ec2ca3c25470201349ed69fef9191503a562b86539a50c0adde` |
| `/static/module.js` | 1,476,607 | `7afe21ca96212f365b859570a6425dfcda9a22cdee09fec05a43fa6723caab24` |
| `/static/novamodule.js` | 179,502 | `697f7855107e973d33da95611aa3a9c881ab2224bca010fb8dd85dc14a35b957` |
| `/static/module-edmentum.js` | 731,513 | `1e1558ebb1a1a51d43352198e3c69c7f4f4ab527141bc6fb97bafded43881a4b` |
