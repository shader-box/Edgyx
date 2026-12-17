# Local activity answer reader

From the project root:

```powershell
node answer-service/server.mjs
```

Open <http://127.0.0.1:4180>. Paste the JSON response from the Learnosity `activity?...a=get` request and click **Read included answers**.

This service reads `validation.valid_response` or positively scored alternative responses already included in the supplied JSON. It handles 25 multiple-choice, text, math, image-label, matching, matrix, classification, token-highlight and ordering formats when accepted responses are exposed. Omitted response scores use the documented default of 1; explicit zero-score responses are excluded. See `../reconstructed/ACTIVITY-SUPPORT.md` for coverage. Unsupported types, missing validation, missing references, and conflicting copies are reported under `unresolved`. It makes no AI or external service calls and does not store submitted responses.

## API

Send plain JSON to `POST /api/answers/learnosity`. The endpoint accepts the full activity response, an `{ "activityRes": ... }` wrapper, or a `{ "responseText": "..." }` wrapper. Results use the reconstructed client's `questionId`, `type`, and `answerValues` shape.

```powershell
Invoke-RestMethod -Uri 'http://127.0.0.1:4180/api/answers/learnosity' -Method Post -ContentType 'application/json' -InFile '.\activity.json'
```

Health check: `GET /health`. Default request limit: 8 MiB. The server binds to `127.0.0.1`; to choose a different local port, set `ANSWER_SERVER_PORT` before starting it.

This is a standalone JSON answer service. It has no license, account, or authentication endpoints. The reconstructed userscript uses the licensed custom backend on port 4181 by default, including its activation screen; see `../backend/README.md`.

## Checks

```powershell
node --test answer-service/activity-answers.test.mjs answer-service/server.test.mjs
```
