# CodeScope

A working Java learning application built from `CodeScope-PRD.md`. Next.js App Router, React, TypeScript, authored CSS, Lucide icons, and optional Supabase authentication/persistence. No AI API, compiler, or arbitrary code execution.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm install
npm run dev -- --port 3127
```

Open http://127.0.0.1:3127. Choose **Start your learning journey → Explore the demo**. Demo progress is stored in this browser, including after sign-out. It is not an account and does not sync across devices. No passwords are collected in demo mode.

```sh
npm run build
npm start -- --port 3127
```

Port 3127 avoids another local application using port 3000.

On Windows, after `npm install`, double-click `Start-CodeScope.cmd` to build, start, and open the class demo. The launcher reuses a CodeScope server already running on port 3127.

## Enable student accounts

1. Create a Supabase project and enable email/password authentication.
2. Run `supabase/schema.sql` once in its SQL editor. Row-level security restricts reads and writes to the authenticated student’s row.
3. Copy `.env.example` to `.env.local` and set your project URL and publishable key from the project's Connect dialog. Never put a secret or service-role key in a `NEXT_PUBLIC_` variable. Existing `NEXT_PUBLIC_SUPABASE_ANON_KEY` settings still work.
4. In Supabase Authentication URL Configuration, set the site URL and allowed redirects for your local or deployed origin. Keep email verification enabled; students confirm their email before signing in.
5. Restart the development server, or rebuild for production. Account forms appear when both environment variables are set; the local demo remains available for classroom fallback.

After configuring the project, verify with two test accounts: register and confirm email, sign in, choose a level, finish a lesson, refresh, sign out and back in, and confirm the progress returns. Sign in as the second account and confirm it cannot see the first account's progress. Run these checks against the configured project before describing cloud saving as complete.

Passwords and sessions are handled by Supabase Auth. Progress writes are queued, errors remain visible, and failed saves can be retried. The database row holds level, tour completion, current traces, attempts, lesson awards, and timestamps. Points and badges are derived from completion records. This classroom app does not claim tamper-proof scoring or simultaneous multi-device conflict resolution.

No Supabase project credentials were available during implementation. Registration, email confirmation, real sign-in, database policies, and cross-device persistence require verification against your configured project before release. The local demo is fully usable meanwhile.

## What is implemented

- Welcome, email/password account UI, level selection, recommendations, dashboard, topic filters, lesson runner, completion screen, achievements, and first-use tour.
- Four lessons with 5, 5, 7, and 6 prepared events: variables, if/else, loops, and methods.
- Line highlighting, relevant variable state, console output, optional trace context.
- Multiple choice, true/false, numeric prediction, and mistake identification.
- First incorrect answer gives a hint; second reveals and explains the answer. Both a correct answer and a second incorrect answer resolve a step. Unresolved steps cannot be skipped or navigated backward from.
- Review resolved steps, restart, refresh/resume, and controlled values 3/5/8 in the variables lesson. Editing restarts that run and recalculates code, state, answers, and output.
- Exactly 100 points per lesson, once per student; mistakes do not reduce points. Replays never duplicate awards. Completion = completed unique lessons / 4 × 100.
- Five badges: first lesson, variables topic, either control-flow topic, methods topic, and three lessons completed.
- Responsive desktop/mobile layouts, labeled form controls, native radio inputs, keyboard focus indicators and modal focus containment.
- Recovery from malformed saved data, most-recent-lesson resume, a keyboard skip link, and visible retry controls when saving fails. Sign-out is blocked until unsaved progress is saved; leaving the page with pending or failed saves requests the browser's standard confirmation.

## Tests

```sh
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Browser tests use installed Microsoft Edge by default and start a local server on 3127. Set `CODESCOPE_TEST_BROWSER` to `chrome` or `firefox` to run the same suite there. Chrome must be installed for the Chrome run; install Playwright Firefox with `npx playwright install firefox` for the Firefox run. The suite includes automated WCAG A/AA checks on the student screens and keyboard focus checks. Run demo tests with Supabase environment values unset. Do not use a production database for automated test accounts.

See `docs/verification.md` for executed results, requirement mapping, defects, and external verification still needed. Use `docs/class-demo.md` for the five-minute presentation walkthrough and fallback plan. Screenshots are in `docs/screenshots`.

## Code map

| Path | Responsibility |
| --- | --- |
| `src/lib/lessons.ts` | Typed lesson content and safe variable trace generation |
| `src/lib/progress.ts` | Answer state, progression, completion, points and badges |
| `src/lib/supabase.ts` | Optional provider client |
| `src/app/page.tsx` | Student screens, lesson interaction, account and storage orchestration |
| `src/app/globals.css` | Responsive visual system |
| `supabase/schema.sql` | Student-owned progress storage and access policies |
| `tests` | Logic and full-browser regression coverage |

## Architecture

```mermaid
flowchart TD
  A[Auth or explicit local demo] --> B[Level and dashboard]
  L[Structured lesson definitions] --> C[Lesson runner]
  B --> C
  C --> D[Code highlight and variable state]
  C --> E[Question and feedback]
  E --> F[Guarded progress transitions]
  F --> C
  F --> G[Completion awards]
  F --> H[Persistence adapter]
  G --> B
  H --> I[Demo: localStorage]
  H --> J[Account: Supabase with row-level security]
```

## Scope and remaining release work

The local learning flow is implemented and tested. Browser tests pass in Edge, Chrome, and Firefox. The class slide deck is saved separately in Spaces, and `docs/demo-recording.webm` provides a silent backup walkthrough. To meet all first-release acceptance criteria, the remaining work is to provision Supabase, test real accounts and signed-in progress with two students, and run a representative beginner usability session. Cloud deployment and the final academic paper also remain. This implementation uses plain CSS instead of the PRD’s proposed Tailwind layer; the proposed Next.js/React/TypeScript architecture is retained. Arrays and other future topics are intentionally absent.
