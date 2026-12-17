# Custom licensing and answer backend

Version 1.5.0 adds Puter cloud AI fallback for Learnosity and classic Edgenuity choices. See [AI setup, behavior and limitations](AI.md). Run `node backend/connect-ai.mjs` to connect a Puter account before generation, then restart the backend. Activity validation extraction still works without a provider token.

Version 1.5.2 also implements the original `/api/write` and `/api/write/notes` contracts. Writing prompts and supplied context now reach Puter and return `{text}` for the existing editors. Writing errors show their actual status/message and clear the busy state so the request can be retried.

Version 1.5.3 also fixes manually scored `longtextV2` activities: visible topics above the editor are included in per-question AI context, blank validation can fall back to generated writing, and the matching native editor is updated and checked. An unresolved generated answer now reports its AI outcome instead of only the missing-validation reason.

Version 1.5.5 restores random selection for outline/work self-checklists with an explicitly empty validation answer list. It clicks one real option, or the authored minimum, without AI or the input-required popup. Repeated requests keep the same selection for five minutes. Other empty-response questions retain the AI fallback added in version 1.5.4. See `backend/AI.md` for details.

Start from the project root:

```powershell
node backend/server.mjs
```

- Install/update userscript: <http://127.0.0.1:4181/nexus.user.js>
- Reader and activation: <http://127.0.0.1:4181>
- Key administration: <http://127.0.0.1:4181/admin>
- Administrator credential: `backend/data/bootstrap.json`, field `adminKey`

Open the admin panel, enter the administrator key, and issue a license. Copy the new license immediately: its full value is returned only on creation. On the reader page, activate it with a platform and user ID, then submit an activity response.

## Key types

The recovered client distinguishes normal licenses from `isService` licenses and exposes `/api/auth/remove-service`. The embedded AES key is message-transport configuration, not a license. The custom backend implements these as:

| Credential | Purpose |
| --- | --- |
| `Edgyx-…` | Normal user license. Timed or lifetime. |
| `Edgyx-…` | Service user license. Timed or lifetime; supports removing service sessions. |
| `ses_…` | Session issued after license redemption; expires after at most 24 hours. |
| `api_…` | Service API credential with explicit permissions such as `answers:extract`. |
| `adm_…` | Local administrator credential for key issuance and management. |

New licenses use Edgyx- followed by 22 case-sensitive characters from 16 random bytes. The database stores the license type. Existing keys remain valid. API keys use 32 random bytes. SQLite stores their SHA-256 hashes and short display hints. Sessions are also stored as hashes. Administrator credentials are kept in the separate local bootstrap file, or supplied through `CUSTOM_BACKEND_ADMIN_KEY`. The admin page keeps entered credentials in memory, and reader sessions use session storage. Neither page stores license keys after activation.

## User locking

A license binds to one **platform/user-ID pair** at its first successful redemption. An administrator can prebind it when issuing it. Another user or platform cannot redeem it. The backend checks license status and expiry whenever a session is used; changing a user ID in a login request does not change session ownership.

Service-access removal invalidates that license's sessions and preserves the user binding, as requested. Only the administrator's **Reset user binding** action permits reassignment; that action invalidates all previous sessions first. Revocation also invalidates sessions immediately. Timed licenses can be extended; lifetime licenses are not shortened by the extension action.

The account ID comes from the caller. The session proves possession of a redeemed license, but this version does not independently authenticate ownership of an external platform account. A trusted platform identity integration is required to attest external account ownership.

## API

All request bodies are plain JSON. Protected routes require `Authorization: Bearer <credential>`.

| Method and route | Authentication | Purpose |
| --- | --- | --- |
| `GET /health` | Public | Local health check. |
| `POST /api/auth/redeem` | License key in body | Bind and activate `{key,userId,platform}`; returns a session token. |
| `POST /api/auth/login` | Session | Validate the session against `{userId,platform}`. A user ID alone grants no access. |
| `GET /api/auth/session` | Session | Read the current license/session status. |
| `POST /api/auth/logout` | Session | Revoke the current session. Body `{}`. |
| `POST /api/auth/remove-service` | Service-license session | Remove service sessions for `{userId,platform}` while retaining the binding. |
| `POST /api/answers/learnosity` | Session feature or API scope `answers:extract` | Extract activity validation, then generate eligible missing answers through configured Puter AI. |
| `POST /api/answers/quick` | Session feature or API scope `answers:extract` | Generate classic choice/dropdown answers from question content. |
| `POST /api/write` | Session feature or API scope `answers:extract` | Generate writing text from `{question,context?,method?}`. |
| `POST /api/write/notes` | Session feature or API scope `answers:extract` | Generate study notes from `{transcript}`. |
| `GET /api/admin/licenses` | Administrator | List licenses without exposing their secrets. |
| `POST /api/admin/licenses` | Administrator | Create a license. |
| `POST /api/admin/licenses/:id/revoke` | Administrator | Revoke a license. Body `{}`. |
| `POST /api/admin/licenses/:id/reset-binding` | Administrator | Clear the user binding and all sessions. Body `{}`. |
| `POST /api/admin/licenses/:id/renew` | Administrator | Extend a timed license using `{durationDays:30}`. |
| `GET /api/admin/api-keys` | Administrator | List service API-key metadata. |
| `POST /api/admin/api-keys` | Administrator | Issue a scoped service API key. |
| `POST /api/admin/api-keys/:id/revoke` | Administrator | Revoke an API key. Body `{}`. |

License creation accepts `keyType` (`normal` or `service`), `label`, `durationDays`, and `features`. To prebind a license, include both `userId` and `platform`. The duration defaults to 30 days from issuance; `0` means lifetime. Supported platform labels are `edgenuity` (including EdgeEx and Nova) and `edmentum`. Legacy `edgeex` and `nova` inputs remain accepted as aliases of `edgenuity`; stored bindings and sessions are migrated automatically.

API-key creation accepts `label`, `durationDays`, and `scopes`. Defaults are 30 days and `['answers:extract']`. Additional feature/scope names can be stored; the answer and writing routes above use `answers:extract`.

## Local operation

The backend uses Node's built-in SQLite module; it was checked on Node.js 26.15.0. Data persists in `backend/data/backend.sqlite`. The data directory is ignored by Git. Startup prints the credential-file path, not the administrator secret. Requests and activity contents are not logged or stored. Issuance, binding, renewal, reset, and revocation events are recorded in the database audit table using internal record IDs.

This listener binds to `127.0.0.1`, checks local Host/Origin headers, limits JSON body sizes, and limits API request rates. Public hosting, HTTPS termination, billing, and external identity authentication are not included. The local reader uses the custom licensing API and protected answer route. The reconstructed userscript version 1.5.5 uses this backend by default, including its existing activation box. Install `dist/nexus-readable.user.js` and enter a normal or service license from our administrator panel. There is no extra connection menu. Its bundled UI assets and readable modules no longer depend on the Nexus API. Activation and session checks use our JSON API; compatibility translation for older internal encrypted calls happens inside the client. The shared client transport value grants no server access. The server returns matching client version 1.5.5 and a separate API version 0.2.0.

Answer extraction works without AI when supplied Learnosity validation includes accepted responses. Configured Puter AI generates eligible missing answers, classic choices, writing responses and notes from supplied content. Nexus's database and Edmentum/classic ID-only lookups remain unavailable with an authenticated HTTP 501. The separate `answer-service/server.mjs` remains a standalone validation reader without AI.

Configuration:

| Environment variable | Default |
| --- | --- |
| `CUSTOM_BACKEND_PORT` | `4181` |
| `CUSTOM_BACKEND_DATA_DIR` | `backend/data` |
| `CUSTOM_BACKEND_ADMIN_KEY` | Read/generated in `backend/data/bootstrap.json` |
| `PUTER_AUTH_TOKEN` | Read from `backend/data/ai.json`, if present |
| `AI_MODELS` | `openai/gpt-4o-mini,openai/gpt-4.1-mini` |

Check the implementation:

```powershell
node --test backend/license-store.test.mjs backend/server.test.mjs backend/persistence.test.mjs
```
