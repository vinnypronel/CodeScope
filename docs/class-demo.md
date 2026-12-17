# CodeScope class demonstration

## Before class

1. On the presentation laptop, install Node.js and run `npm install` in the project folder ahead of time. On class day, double-click `Start-CodeScope.cmd`; it builds the app, starts it, and opens the browser. Keep the project folder on that laptop.
2. Open `http://127.0.0.1:3127` in an InPrivate or Incognito window. A fresh browser window starts with zero demo progress without changing your rehearsal data.
3. Choose **Start your learning journey → Explore the demo**. This path works without school network access to Supabase. Keep the terminal running.
4. Open this walkthrough and the backup screenshots on the presentation laptop before class. If you plan to show a real account, check that the laptop has Internet access and keep the disposable credentials in the Git-ignored `.env.test-accounts.local` file out of the projected view.

For a silent backup walkthrough, open [the recorded demo](demo-recording.webm) in a browser. It shows a fresh student entering the demo, completing Variables, and opening achievements. To regenerate it while CodeScope is running, use `npm run record:demo`.

## Six-minute presentation and speaker handoff

| Time | Speaker | Action | What the audience should see |
| --- | --- | --- | --- |
| 0:00–0:30 | Vinny | Introduce the team, course, and CodeScope on slide 1. | The audience knows what the software teaches. |
| 0:30–2:00 | Jianny | Present the learning problem and the guided event flow on slides 2–3. | A highlighted line, current values, and a question explain one Java event. |
| 2:00–3:30 | Roberto | Present the four lessons and verified results on slides 4–5. Hand off to Vinny. | 10 logic tests, 8 browser tests, and two isolated Supabase accounts. |
| 3:30–4:15 | Vinny | Open a private browser window, enter the demo, choose Beginner, and start Variables. | The local software responds live. |
| 4:15–5:00 | Vinny | Show the highlighted line and variable card. Enter `99` twice. | The first mistake gives a hint; the second reveals the answer. |
| 5:00–6:30 | Vinny | Finish the lesson or show saved progress, points, and the other topics. | Progress survives refresh and the lesson catalog remains open. |

State clearly that the app runs four complete guided lessons. It does not compile arbitrary Java code. Demo progress stays on the current browser. Real accounts are connected to the CodeScope Supabase project; two confirmed users passed sign-in, saved-progress, and account-isolation checks. If the class network is reliable, you can briefly sign into the first test account and show its saved lesson. The demo route is the presentation fallback if the network is unavailable.

## If the live view stalls

- Check that the terminal still says the server is ready, then refresh `http://127.0.0.1:3127`.
- If the page stays on **Opening CodeScope…** after a rebuild, close the old server and start CodeScope again. A server left running during a rebuild may point to outdated JavaScript chunks.
- If a rehearsed demo already shows completed lessons, open a new InPrivate or Incognito window for a fresh run.
- Use [welcome](screenshots/welcome.png), [dashboard](screenshots/dashboard.png), [lesson](screenshots/lesson.png), [completion](screenshots/completion.png), and [mobile](screenshots/mobile.png) screenshots to explain the flow while restarting the app.

## Beginner usability check before presentation

Give one classmate the fresh demo and ask them, without coaching, to choose a level, start a lesson, answer one question, recover from a wrong answer, and find their progress. Record where they hesitate and fix any blocker before calling the interface beginner-tested. This check has not yet been performed by a representative student.
