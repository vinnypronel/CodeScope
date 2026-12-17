# CodeScope class presentation script

This is a speaking plan for the 10-slide deck. First read [project-refresher.md](project-refresher.md) for a plain-English explanation of the whole project. The assignments below are presentation sections, not development credit. Tell the instructor honestly which project tasks each person completed if asked.

## Read this first: what the software actually does

CodeScope teaches a beginner to trace a **prepared Java example**. Tracing means following the program one event at a time and checking how values change. The student sees a highlighted line, predicts a value or outcome, checks the answer, and moves to the next event. The app does **not** compile Java that a student types. It has four complete lessons: Variables, If/else, Loops, and Methods.

There is **no access code to enter**. The old `FR` labels on the requirements slide meant *functional requirement numbers*, not passwords or class codes. That slide now says **Account access**, **Guided lessons**, and **Saved progress**. Account access means a student can sign in, choose a level, and see the four topics. For the class demo, select **Explore the demo** and skip accounts entirely.

Words you may need to explain:

| Term on a slide | Say this in class |
| --- | --- |
| Program state | The current values of the variables, such as `coins = 5`. |
| Event | One action in the example, such as assigning a value or checking a condition. |
| Persistence | Progress is still there after leaving and returning. |
| Supabase | The online service that holds student accounts and saved progress. |
| Row level security | A database rule that lets each signed-in student access only their own progress. |
| Sprint | A planned stage of work. Our slide describes implementation stages; do not claim meetings or formal sprint records we do not have. |
| Logic test | A programmatic check of the learning and progress rules. |
| Browser test | A check that clicks through the app like a student would. |

The cover's `coins` code is a short illustration of tracing. Start with 5, add 3, print 8. The live Variables lesson uses a different prepared example. You do not need to write or explain Java syntax beyond this.

## Full version: about 7 minutes including the demo

| Time | Speaker | Slides | What to say |
| --- | --- | --- | --- |
| 0:00–0:25 | Vinny | 1 | “This is CodeScope, a browser app that helps beginners follow short Java programs one execution event at a time. We’ll show the working software after a quick overview.” |
| 0:25–0:55 | Vinny | 2 | “The problem is keeping track of current values and branches while reading static code. A full debugger can show more detail than a beginner needs.” |
| 0:55–1:25 | Vinny | 3 | “Our requirements cover access, guided lessons, and saved progress. One testable rule is that students cannot move forward until they resolve the current question.” Hand off to Jianny. |
| 1:25–1:55 | Jianny | 4 | “Each step highlights the current Java event, shows the resulting state, and asks for a prediction. A mistake gives a hint, then the answer and explanation after a second try.” |
| 1:55–2:20 | Jianny | 5 | “The four complete topics are Variables, If/else, Loops, and Methods. Completing a lesson awards 100 points once.” |
| 2:20–2:45 | Jianny | 6 | “The work followed the proposed sequence: foundation, interaction, then persistence and quality. These are implementation stages mapped to the sprint plan.” Hand off to Roberto. |
| 2:45–3:15 | Roberto | 7 | “Prepared lesson data feeds the React runner. Its progress rules update the current step and awards. Demo mode stores progress in the browser; signed-in accounts use Supabase with row level security.” |
| 3:15–3:45 | Roberto | 8 | “We ran 10 logic tests and 8 browser tests. Wrong answers, blocked steps, and account isolation were among the negative cases. Two real accounts saved separate progress, and cross-account reads and writes were blocked.” |
| 3:45–4:05 | Roberto | 9 | “The classroom build works. Public email confirmation, a second physical device, a beginner usability session, deployment, and the narrated submission video still need work.” Hand off to Vinny. |
| 4:05–4:20 | Vinny | 10 | “These are the verified results: 10 logic tests, 8 browser tests, and 2 Supabase accounts. Now here is the app.” |
| 4:20–6:50 | Vinny | Live app | Open `http://127.0.0.1:3127` in a private window. Select **Start your learning journey → Explore the demo → Beginner → Let’s start learning**. Close the tour. Show the highlighted line and current value. Enter `99` twice to show the hint and answer reveal. Advance one step. If time remains, complete Variables and show points and achievements. |

## If the instructor gives only 5 minutes

Show slides **1, 2, 3, 4, 7, 8, and 10**, then spend about 90 seconds in the app. Vinny presents 1–3 and the demo, Jianny presents 4, and Roberto presents 7–8. Skip slides 5, 6, and 9 while presenting; keep them in the submitted deck.

## Before speaking

1. Double-click `Start-CodeScope.cmd` and confirm the welcome page appears.
2. Open the slides and app before projection. Keep the silent `docs/demo-recording.webm` and screenshots ready if the live app stalls.
3. Do not project `.env.test-accounts.local` or type account passwords where the class can see them. The local demo needs no account or network connection.
4. Speak to the verified results. The assignment's rubric grades the paper separately, and the template says a narrated video, slides, and paper must also be submitted.

## Two-minute practice for anyone who has not used the app

1. In a private browser window, open `http://127.0.0.1:3127`. Select **Start your learning journey**, then **Explore the demo**. This uses browser storage and needs no password.
2. Select **Beginner**. The dashboard appears. Select **Let’s start learning** to open Variables. If the tour appears, select **Close tour**.
3. Point to the highlighted Java line and the value card. The first question asks for the value of `coins`; the correct answer is `5`. For the presentation, type `99` and select **Check answer**. Read the hint, then select **Check answer** again to show the explanation. Select **Next step**.
4. Use **Sign out** to return to the welcome screen. Demo progress stays in that browser. Open a *new private window* when you want a clean start.

If a click looks different, follow the label visible on screen. Do not improvise a feature that is not shown.

## Likely questions and direct answers

| Question | Answer |
| --- | --- |
| Does it compile or run arbitrary Java? | No. It guides students through prepared Java examples and their execution events. |
| How many lessons work? | Four complete guided lessons: Variables, If/else, Loops, and Methods. |
| Where does progress go? | Demo progress stays in browser storage. Signed-in student progress goes to Supabase. |
| Can one student see another's progress? | The database uses row level security. Two confirmed test accounts passed cross-account read and write checks. |
| What tests actually ran? | Ten logic tests and eight browser tests passed; the browser suite includes accessibility checks. See `docs/verification.md` for the exact cases. |
| What is still incomplete? | Public email confirmation, a second-device check, a representative beginner usability session, hosted deployment, the final paper, and a narrated video. |
| Who built which part? | Answer from your own work records. The speaker assignments in this guide are only for presenting. |

## If the demo fails

Refresh once. If the page stays on **Opening CodeScope…**, run `Start-CodeScope.cmd` again. If that does not recover promptly, play `docs/demo-recording.webm` or use the screenshots in `docs/screenshots`; describe the recording as a silent backup. Continue the talk instead of troubleshooting at the podium.
