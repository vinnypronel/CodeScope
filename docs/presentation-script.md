# CodeScope class presentation script

This is a speaking plan for the 10-slide deck. It assigns presentation sections, not development credit. Tell the instructor honestly which project tasks each person completed if asked.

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
