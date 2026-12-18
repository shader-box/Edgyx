# EdgeEX class progress

Version 1.5.21 adds a tracker to the panel's About tab. The class selector shows saved courses for the currently authenticated Edgenuity account on any device running Edgyx. PostgreSQL is the only production database.

The tracker reads EdgeEX's rendered course map and progress overview. It uses `course-completion-score` / `current-progress-value`, `activities-completed-value`, `activities-remaining-value`, and individual activity card labels. The displayed percentage comes directly from EdgeEX and is not calculated from a potentially partial activity list.

Status handling distinguishes completed, bypassed/pretested out, teacher marked, current, remaining, locked, failed pretest, and unknown. A check icon alone is insufficient. Pretested-out cards also have that icon. The ancestor's explicit pretested-out label takes priority. Teacher-scored labels are recorded separately. Unknown statuses remain unknown.

Version 1.5.22 removes the background reader. Loading EdgeEX in an iframe registered another enrollment session and triggered its Duplicate Tab Prevented screen, even when Edgyx itself did not run inside that iframe. Collection now reads only the active page's DOM. It never creates an iframe, opens another tab, launches an activity, or fetches a separate EdgeEX page. DOM changes are collected after a one-second debounce, with a 15-second periodic check. Manual **Sync this page** and **Refresh** save the active page and reload saved records from the Edgyx API. The Course overview link opens in the same tab.

Visit the progress overview in the active tab to update authoritative course totals. Open lessons in the course map to collect their activity statuses. Partial updates retain previously saved totals and activities. Saved statuses may be stale until that lesson is viewed again. No automatic full-course scan runs while a student works in an activity. Existing saved records remain in PostgreSQL.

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
