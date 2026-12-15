# CodeScope class demonstration

## Before class

1. On the presentation laptop, install Node.js and run `npm install` in the project folder ahead of time. On class day, double-click `Start-CodeScope.cmd`; it builds the app, starts it, and opens the browser. Keep the project folder on that laptop.
2. Open `http://127.0.0.1:3127` in an InPrivate or Incognito window. A fresh browser window starts with zero demo progress without changing your rehearsal data.
3. Choose **Start your learning journey → Explore the demo**. This path works without a database or school network access to Supabase. Keep the terminal running.
4. Open this walkthrough and the backup screenshots on the presentation laptop before class.

For a silent backup walkthrough, open [the recorded demo](demo-recording.webm) in a browser. It shows a fresh student entering the demo, completing Variables, and opening achievements. To regenerate it while CodeScope is running, use `npm run record:demo`.

## Five-minute walkthrough

| Time | Action | What the audience should see |
| --- | --- | --- |
| 0:00–0:45 | Explain that CodeScope teaches Java by tracing prepared examples. Enter the demo and choose Beginner. | The dashboard recommends beginner lessons while keeping all topics open. |
| 0:45–1:45 | Open Variables and show the first highlighted line, variable card, explanation, and quick tour. | Code and state refer to the same execution event. |
| 1:45–2:30 | Enter `99` twice for the first prediction. | The first attempt gives a hint; the second reveals the answer. The next step stays locked until the question resolves. |
| 2:30–3:40 | Finish the remaining steps. Use the correct answer shown in each prepared question. | Completion shows 25%, 100 points, and earned badges. |
| 3:40–4:25 | Retry Variables, select starting value `3`, and confirm restart. | The Java line and prediction update to `int coins = 3;` and `3`. Earned points remain. |
| 4:25–5:00 | Refresh, continue the saved lesson, and open the catalog. | Browser-local progress survives refresh; If/else, Loops, and Methods are available. |

State clearly that the app runs four complete guided lessons. It does not compile arbitrary Java code. Demo progress stays on the current browser; real accounts and cross-device saving still require a configured and verified Supabase project.

## If the live view stalls

- Check that the terminal still says the server is ready, then refresh `http://127.0.0.1:3127`.
- If a rehearsed demo already shows completed lessons, open a new InPrivate or Incognito window for a fresh run.
- Use [welcome](screenshots/welcome.png), [dashboard](screenshots/dashboard.png), [lesson](screenshots/lesson.png), [completion](screenshots/completion.png), and [mobile](screenshots/mobile.png) screenshots to explain the flow while restarting the app.

## Beginner usability check before presentation

Give one classmate the fresh demo and ask them, without coaching, to choose a level, start a lesson, answer one question, recover from a wrong answer, and find their progress. Record where they hesitate and fix any blocker before calling the interface beginner-tested. This check has not yet been performed by a representative student.
