# EdgeEX class progress

Version 1.5.21 adds a tracker to the panel's About tab. The class selector shows saved courses for the currently authenticated Edgenuity account on any device running Edgyx. PostgreSQL is the only production database.

The tracker reads EdgeEX's rendered course map and progress overview. It uses `course-completion-score` / `current-progress-value`, `activities-completed-value`, `activities-remaining-value`, and individual activity card labels. The displayed percentage comes directly from EdgeEX and is not calculated from a potentially partial activity list.

Status handling distinguishes completed, bypassed/pretested out, teacher marked, current, remaining, locked, failed pretest, and unknown. A check icon alone is insufficient. Pretested-out cards also have that icon. The ancestor's explicit pretested-out label takes priority. Teacher-scored labels are recorded separately. Unknown statuses remain unknown.

On an EdgeEX enrollment page, a same-origin background reader loads the overview and course map, expands lesson disclosures, and reads statuses. It never launches an activity. The userscript exits immediately inside its named reader frame, preventing a second Edgyx automation instance there. The reader is removed after scanning. Sync runs on first visit, periodically while the tab is visible, and through **Sync EdgeEX**. Ordinary visible page changes are sampled every 15 seconds. If a reader is blocked or a lesson fails to load, partial observations remain saved and the panel reports the error. Opening the course map and overview also lets the normal collector read them directly.

`GET /api/progress` and `POST /api/progress` require an active license session. Server-side session identity scopes records by platform + user ID + enrollment. Payload user IDs are ignored. Accounts sharing a service key have separate records. Revoked or expired sessions cannot read progress. Updates merge partial activity observations, retain previously collected totals, and avoid overwriting newer observations with older snapshots. The server limits payload size, counts, text lengths, timestamps, statuses, and number of tracked courses.

Progress is a last-synchronized snapshot. EdgeEX must be open and signed in on a device to collect new data. Viewing another device's About tab retrieves the saved snapshot. This is not an independently authenticated public tracking link. It stores course titles, activity titles/statuses, enrollment IDs, counts, and sync times. It does not store questions, answers, grades, or platform login credentials. Values are client observations rather than an authoritative school record. Classic Edgenuity and Edmentum progress extraction are not implemented.

Run locally with the existing backend setup and `DATABASE_URL`, then build with `node tools/build-production.mjs`. Schema initialization creates `course_progress` idempotently on backend startup. Update the installed userscript to the new version and refresh the course page.

Checks:

```
node --test backend/course-progress.test.mjs tools/test-course-progress.cjs
node tools/smoke-userscript.cjs
# Set TEST_DATABASE_URL to a dedicated test database, then:
node --test backend/postgres-store.test.mjs
```

The PostgreSQL integration test checks cross-session persistence, isolation between accounts on one service key, merged partial updates, and revoked-session access. DOM fixtures cover explicit bypass labels, teacher-marked work, ordinary completion, current activity, unknown icons, and overview totals.
