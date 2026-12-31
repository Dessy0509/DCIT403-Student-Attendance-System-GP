# SchoolAttend · Version 1

A teacher in Ghana needs to record attendance on a small Android phone and inform parents without copying a paper register into a second tool. The Headmaster oversees the school. Parents receive SMS without installing an app.

## Why this scope

[Stellar EMS](https://stellareducation.net/features/student-attendance-software-ghana.html) advertises mobile registers and absent or late alerts. [SR](https://lauriandc.com/sr/) combines automatic absence texts with fees and exams. Our focus is a short twice-daily workflow with a message for every mark, including present, and a visible correction history. These comparisons use vendor descriptions. They do not establish exclusivity.

## Journey and five essentials

1. The Headmaster creates classes, assigns each teacher exactly one class and enrolls pupils with verified parent contacts. The Headmaster can switch to any class and manage all records.
2. Staff sign in. The server scopes every read and write. A teacher opens only their class and chooses morning or after lunch.
3. Search for a pupil and tap Present, Absent or Late. Save immediately and request one Twilio SMS without approval. A changed mark creates a labeled correction.
4. Check unmarked pupils and SMS history. Show submission failures and uncertain results separately. Only the Headmaster can retry confirmed failures.
5. Review daily counts, weekly morning rates and absence streaks by class. Keep the existing green school dashboard, with one-column registers at 360 px.

## Safety rules that override other requirements

| Risk | Release rule |
|---|---|
| SMS charges | Budget two requests per pupil per full day plus corrections. Estimate segment charges and agree a school spending limit before live use. Rate-limit sends, deduplicate repeats and never replay uncertain submissions automatically. |
| Child data exposed | Verify guardian numbers and consent before activation. Restrict access on the server, hide contacts from teachers, minimize SMS content, expire sessions and keep personal data out of logs and public demos. |
| Wrong advice or reassurance | A mark records a staff observation. Never claim a child is safe or a text arrived based on submission. Check the register after connection loss before correcting a mark. |
| Unfair treatment | Unmarked stays unknown. Count late as attended. Show the rate denominator. Streaks prompt human follow-up only, with no automated penalties or unverified policy claims. |

## Release evidence

Test two classes, both roles, both sessions, corrections, repeat taps, invalid data, empty rosters, offline recovery and denied cross-class requests. Verify SMS in simulation before authorized live testing. Require passing lint, types, tests, build, desktop and 360 px browser journeys, manual screen review, WCAG 2.2 AA checks, zero serious or critical axe issues and mobile Lighthouse scores of at least 90 for accessibility and performance. Verify the deployed link on a phone.

Retain the existing repository. Before deployment, move persistent records off local SQLite to managed PostgreSQL. No payment or AI workflow is needed.
