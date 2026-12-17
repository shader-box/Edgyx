# Nexus 1.2.0 source reconstruction

## Installable local-backend script

[dist/nexus-readable.user.js](dist/nexus-readable.user.js) version 1.4.4 points to `http://127.0.0.1:4181` by default. Start the backend below, replace the installed userscript, and enter our normal/service license in its existing activation box. No extra connection menu is required. Rebuild changes with `node tools/build-userscript.mjs`. The backend extracts answers supplied in Learnosity activity validation; original database and AI lookup services are not recreated.

## Custom licensing backend

Run `node backend/server.mjs` for the custom user-bound normal/service license system, administrator panel, scoped service API keys, and protected activity-response reader. Open <http://127.0.0.1:4181/admin> to manage keys. The administrator credential is generated in `backend/data/bootstrap.json`. See [backend documentation](backend/README.md) for the key types, user-binding rules, API, and configuration.

## Local activity response server

Run `node answer-service/server.mjs` and open <http://127.0.0.1:4180>. Paste an activity response to read the accepted answers explicitly included in its validation data. The JSON endpoint is `POST /api/answers/learnosity`. See [the service instructions](answer-service/README.md) for supported shapes and API usage.

The server is a standalone local response reader. The reconstructed userscript's existing activation and encrypted requests still target the original service.

## Research scope

I use this project exclusively for authorized cybersecurity research and security auditing. I keep the repository private on my personal device and conduct all work locally. I will not publish or share source code, proprietary information, or research materials.

My review covers how Nexus handles browser requests, local storage, account sessions and AES-GCM service keys. The service key is distinct from a purchased license key.

I will not access systems without authorization, misuse account data or interact with third-party systems as part of this review. Proctorio is explicitly excluded because I do not have authorization to assess it.

## Project overview

The [expanded source review](reconstructed/README.md) includes a new loader reconstruction and all three downloaded JavaScript modules. The notes below cover the earlier loader-only version.

Start in [main.clean.js](main.clean.js) with `createLoader` and its `start` function. These are ES modules for reading and offline tests. Importing them does not start a userscript.

Run the tests with Node.js 26 using `node --test main.clean.test.mjs`. They use only Node's built-in modules.

## What the supplied file contains

The original uses an LZ-compressed dictionary, rotated constants, multiple Base91 alphabets, a function dispatcher and generator-based control flow. I decoded the strings and traced the local code statically. The names and structured control flow in the rewrite are my reconstruction. I did not run the original or retrieve the server modules.

| Original symbol | Readable equivalent |
| --- | --- |
| `_UzbbnG`, `MUYzEnj` | Page classification, navigation decisions and small helpers |
| `VV70gql`, `Vshl1l` | Startup and version checks |
| `HwXbRC`, `b9XBte`, `wAcCoYE` | Sign-in, cache lookup and identity selection |
| `OYfpkgZ`, `L8D1rwi` | Retry and shared profile lookup |
| `sp22Ye`, `ak0PdJK`, `TaN3CMj` | License redemption and [overlay events](overlay.js) |
| `ySdqO2`, `IFLD8ml` | [Message encoding and decoding](messages.js) |
| `_KsUWvy`, `Bhbz2p_`, `dyStn3c` | Module selection, download and import, represented by a request description |

## Where the behavior differs

- The original looks up an account using Edgenuity session data or Edmentum page state. The rewrite accepts `identify` and `profile` functions. The license request can include an ID, full name, username and email when present. The ordinary login request has a different set of fields.
- The original targets the Nexus API. The rewrite takes a caller-provided transport and cryptographic key. The tests use fictional data and an ephemeral key. No embedded service key is copied.
- The original modifies page storage behavior, including suppressing writes to two page ID keys. The rewrite models this as a predicate. It returns navigation decisions and uses a local Map by default. It also rejects unrelated domains directly.
- The [recovered markup and CSS](overlay-assets.js) omit external fonts and the logo. Navigation, help and reload actions use callbacks. Icons and status rendering are simplified.
- On a successful login the original downloads a platform-specific module, imports it and calls `nexusOnTop` with userscript privileges. The rewrite stops at the module description. The contents and behavior of these downloads are unknown.

## Source record

Input SHA-256 is `b9406a7a54bf6ec2ca3c25470201349ed69fef9191503a562b86539a50c0adde`.

REA inventory evidence is `ev_2e3206459c96393e9cd3f1600852f478e30ef1749d32c527dc80caab4e0d2ea4`. It covered the single input file. The symbol mapping and behavior above come from the subsequent static decoding. The tests exercise the rewrite only.
