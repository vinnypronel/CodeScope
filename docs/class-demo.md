# CodeScope class demonstration

## Before class

1. On the presentation laptop, install Node.js and run `npm install` in the project folder ahead of time. On class day, double-click `Start-CodeScope.cmd`; it builds the app, starts it, and opens the browser. Keep the project folder on that laptop.
2. Open `http://127.0.0.1:3127` in an InPrivate or Incognito window. A fresh browser window starts with zero demo progress without changing your rehearsal data.
3. Choose **Start your learning journey → Explore the demo**. This path works without school network access to Supabase. Keep the terminal running.
4. Open this walkthrough and the backup screenshots on the presentation laptop before class. If you plan to show a real account, check that the laptop has Internet access and keep the disposable credentials in the Git-ignored `.env.test-accounts.local` file out of the projected view.

For a silent backup walkthrough, open [the recorded demo](demo-recording.webm) in a browser. It shows a fresh student entering the demo, completing Variables, and opening achievements. To regenerate it while CodeScope is running, use `npm run record:demo`.

## Presentation and speaker handoff

Use the [10-slide speaker script](presentation-script.md) for the complete seven-minute version or its five-minute selection. Vinny opens and runs the demo, Jianny covers the learning flow and implementation stages, and Roberto covers architecture, testing, and remaining work.

State clearly that the app runs four complete guided lessons. It does not compile arbitrary Java code. Demo progress stays on the current browser. Real accounts are connected to the CodeScope Supabase project; two confirmed users passed sign-in, saved-progress, and account-isolation checks. If the class network is reliable, you can briefly sign into the first test account and show its saved lesson. The demo route is the presentation fallback if the network is unavailable.

## If the live view stalls

- Check that the terminal still says the server is ready, then refresh `http://127.0.0.1:3127`.
- If the page stays on **Opening CodeScope…** after a rebuild, close the old server and start CodeScope again. A server left running during a rebuild may point to outdated JavaScript chunks.
- If a rehearsed demo already shows completed lessons, open a new InPrivate or Incognito window for a fresh run.
- Use [welcome](screenshots/welcome.png), [dashboard](screenshots/dashboard.png), [lesson](screenshots/lesson.png), [completion](screenshots/completion.png), and [mobile](screenshots/mobile.png) screenshots to explain the flow while restarting the app.

## Beginner usability check before presentation

Give one classmate the fresh demo and ask them, without coaching, to choose a level, start a lesson, answer one question, recover from a wrong answer, and find their progress. Record where they hesitate and fix any blocker before calling the interface beginner-tested. This check has not yet been performed by a representative student.
