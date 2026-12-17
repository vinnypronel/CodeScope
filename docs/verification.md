# Verification and requirements traceability

Executed December 9, 2026 on Windows, Node 22.20.0, Next.js 16.5.1. Browser tests ran in Microsoft Edge, desktop 1280×720 and mobile viewport 390×844 (desktop browser emulation, not a physical phone). Rechecked December 14, 2026: typecheck, 10 logic tests, production build, and 6 original browser tests passed. The 6 browser tests also passed with mock Supabase URL and publishable key settings to verify that the local demo remains accessible when account settings are present. Mock settings do not verify real authentication or database writes. The later quality pass added two accessibility and keyboard tests, corrected low-contrast text, and passed all 8 browser tests in Edge, Chrome, and Firefox. Firefox's first combined run hit the accessibility audit's 30-second timeout; the audit and complete suite passed with a 90-second limit.

Rechecked December 17 with the live CodeScope Supabase project configured locally: typecheck, 10 logic tests, production build, and all 8 Edge browser tests passed. Two confirmed test users signed in through Supabase Auth, saved and reloaded distinct progress, and were denied reads and writes to each other's rows. A browser test signed into both accounts through the CodeScope UI, saved a lesson in the first, verified the second had no such lesson, and resumed the first account's lesson after sign-in and reload. The live project had no security advisor warnings at setup. A stale production server briefly caused all browser tests to fail because its JavaScript chunk was replaced during a rebuild; restarting the server restored the 8/8 result.

## Executed results

| Command | Result | Evidence |
| --- | --- | --- |
| `npm run typecheck` | Passed | TypeScript exited 0 |
| `npm test` | 10 passed, 0 failed | `tests/progress.test.ts` |
| `npm run build` | Passed | Optimized static route build completed |
| `npm run test:e2e` | 8 passed, 0 failed in Edge, Chrome, and Firefox | `tests/browser/app.spec.ts`, `tests/browser/reliability.spec.ts`, `tests/browser/accessibility.spec.ts`; local Playwright HTML report |

Screenshots: `screenshots/welcome.png`, `dashboard.png`, `lesson.png`, `completion.png`, and `mobile.png`. Desktop dashboard and mobile screenshots were visually inspected.

## Test records

All demo browser tests start with a fresh browser context and a running app. They passed with the live Supabase project configured, though they use demo mode and do not create accounts. Expected and observed behavior are listed together where they matched.

| Test | Requirements | Input / steps | Expected and actual | Status |
| --- | --- | --- | --- | --- |
| TC-01 | FR-01 | Create valid real account | Two users created in Supabase and auto-confirmed; public self-registration and email confirmation not exercised | Partial |
| TC-02 | FR-03 | Invalid email / missing password | Native required/email/minimum length validation implemented; provider error response observed for an incorrect test password | Partial |
| TC-03 | FR-02, FR-04 | Provider sign-in / sign-out | Both users signed in and out through Auth; UI sign-in and sign-out exercised | Passed |
| TC-04 | FR-05–07 | Choose Beginner and Advanced; open catalog | Level saved; matching recommendation first; all lessons accessible | Passed |
| TC-05 | FR-08, FR-20 | Answer every event in all four lessons | All four reach completion | Passed |
| TC-06 | FR-09–12 | Start variables, advance, inspect source | Line 1 contains coins=5; next event and explanation shown; resume at step 2 | Passed |
| TC-07 | FR-16–17 | Correct predictions and all option types | Positive feedback and next action available | Passed |
| TC-08 | FR-18 | Enter 99 for initial coins=5 | First error displays hint, next remains blocked | Passed |
| TC-09 | FR-19 | Enter 99 again | Correct answer 5 revealed; step resolved | Passed |
| TC-10 | FR-13–14 | Attempt next / previous while unresolved | Buttons disabled; pure state transition also refuses advance | Passed |
| TC-11 | FR-15 | Restart with controlled edit; create fresh run | Answers reset, previous permanent award preserved | Passed |
| TC-12 | FR-24 | Complete one, then all lessons | 25%, then 100% | Passed |
| TC-13 | FR-25–26 | Complete variables then all topics | 100 points and two badges; final 400 points and five badges | Passed |
| TC-14 | FR-27 | Refresh at step 2; demo sign-out/re-entry; account sign-out/re-entry | Step persisted locally and in a live account after sign-in and reload | Passed |
| TC-15 | FR-21–23 | Select 3; call trace generator with 99 | Code, answers and values update; invalid value rejected | Passed |

## Requirement mapping

| User story | Requirements | Implementation | Evidence / state |
| --- | --- | --- | --- |
| As a student, I can use an account | FR-01–04 | Account screens, Supabase Auth | Two confirmed users signed in and out; public registration and email confirmation pending |
| I can choose a starting level and explore freely | FR-05–07 | Level selector, dashboard, catalog | TC-04 |
| I can follow a meaningful Java trace | FR-08–15 | Typed lesson definitions, guarded runner, state cards | TC-05/06/10/11 |
| I get feedback and room to retry | FR-16–20 | Four question types, attempt reducer | TC-07/08/09 |
| I can change a safe value | FR-21–23 | Validated variables factory and reset confirmation | TC-15 |
| I can celebrate progress | FR-24–26 | Unique lesson awards and derived stats | TC-12/13 |
| I can return to my progress | FR-27 | Browser demo or queued Supabase writes | TC-14; live account lesson resumed after sign-out and reload |
| I can use a clear interface | NFR-01–03,07,09 | Responsive layout, explicit labels and feedback | Edge, Chrome, and Firefox desktop/mobile browser tests; automated WCAG A/AA and keyboard checks passed; representative beginner pending |
| My data is isolated | NFR-04–06 | Auth provider; row-level policies; user-scoped records | Live authenticated reads and writes blocked across both user IDs; separate dashboard states observed |
| Lessons can be extended | NFR-08 | Typed data separate from view and progress logic | Lesson validation unit test |

## Defects and retests

| ID | Severity | Finding | Correction | Retest |
| --- | --- | --- | --- | --- |
| D-01 | Build blocker | Extra closing parenthesis in wide-screen CSS | Corrected declaration | Production build passed |
| D-02 | Test setup | Port 3000 belonged to another app | Isolated test server on 3127 | Both browser tests passed |
| D-03 | Usability | Mobile hid the sidebar sign-out control | Added mobile topbar sign-out | Included in final mobile regression |
| D-04 | Reliability | Malformed stored trace could crash rendering or reference nonexistent steps | Validate and normalize persisted records before use; recover from invalid JSON | Unit and browser recovery tests passed |
| D-05 | Data loss | Signing out after a failed save could discard the current run | Retain the session, expose Retry save, and warn before leaving with unsaved work | Simulated local storage failure, retry, and sign-out browser test passed |
| D-06 | Usability | Continue action selected the first catalog lesson rather than the last active one | Order incomplete runs by updated timestamp | Browser test passed |
| D-07 | Accessibility | Muted text and feedback had insufficient contrast on light panels | Darkened text colors while keeping the visual palette | Automated WCAG A/AA scans passed across the main student screens in Edge, Chrome, and Firefox |
| D-08 | Demo launch | A production server kept running while a newer build replaced its JavaScript chunks | Launcher now restarts its own production server when it detects a newer build | Tested both current-server reuse and newer-build restart; browser suite passed after restart |

Additional executed regression cases cover malformed JSON, invalid stored trace values, preservation of valid progress, latest-lesson selection, and local storage quota failures. Cloud failure handling shares the sign-out guard, but has not been tested during an actual network outage. The live-account checks used disposable accounts; no production learner data was involved.

## Implementation stages

These are implementation summaries mapped to the suggested sprints, not claims that three calendar sprints occurred.

1. Foundation: initialized Next.js, typed content, welcome/account/level/dashboard flow, and visual design.
2. Interaction: completed four lesson traces, questions, hints, guarded advancement, state views, review/restart, controlled edits, and guided tour.
3. Quality: persistence adapters, rewards, Supabase schema, executed tests, responsive screenshots, setup and traceability documentation.

## Short demonstration script

1. Open the welcome page and enter the local demo. Explain that real accounts are connected to Supabase, while demo mode works without a network connection.
2. Select Beginner. Show recommendations, topic navigation, points, and completion percentage.
3. Start Variables. Follow the tour, highlight, and variable state. Give a wrong answer twice to show hint/reveal behavior.
4. Finish the lesson and show 25% completion, 100 points, and earned badges.
5. Retry with coins=3. Show recalculated code/state and confirm that earned rewards remain.
6. Refresh and continue the saved lesson. Browse the other three topics and switch to a mobile-width window.

## Remaining verification

Run public self-registration and email confirmation, session expiry, live network-failure recovery, and cross-device restore. Conduct a representative beginner session before describing the product as release-accepted. Automated accessibility checks cannot replace a manual assistive-technology review. Simultaneous devices currently use last-write-wins state and should not edit one account at the same time.
