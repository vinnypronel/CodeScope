# CodeScope class presentation: nine slides, three speakers

This is a slides-only presentation plan. The provided assignment template requires a **separate recorded demonstration video**, but does not explicitly say the software must be operated live in class. It says the class presentation may use selected slides or video. Ask Dr. Li if a different instruction was given in class. The embedded 14-second clip on slide 4 shows a real visit to the local demo and the first lesson; it is silent and does not replace the separate narrated submission video.

Read [project-refresher.md](project-refresher.md) first if you need the plain-English explanation of the project. The PowerPoint has full sentences so each speaker can read their slides in a pinch. Speaking roles do not claim who built each feature.

## Tell your partners these slide assignments now

| Speaker | Slides | Topic | Handoff |
| --- | --- | --- | --- |
| Jianny Caraballo | 1, 2, 3 | What CodeScope is, the beginner's problem, and the first-version requirements | “Roberto will show how a student uses it.” |
| Roberto Tirado | 4, 5, 6 | Short student video, lesson feedback, four topics, rewards, and implementation stages | “Vinny will explain how progress is saved and what we tested.” |
| Vinny Pronel | 7, 8, 9 | Architecture and saving, executed tests, working result, and remaining work | Close and invite questions. |

Vinny has the more technical slides, as requested. Each person has exactly three slides.

## What each person should say

**Jianny, slide 1:** “This is CodeScope, a website that teaches beginning Java students to follow a short program one step at a time. The screenshot is the actual welcome screen.” Introduce the three names.

**Jianny, slide 2:** “A student may understand each line but still lose track of the current value. Assignments change values, conditions choose a path, and loops repeat work. The app highlights the current line and shows the values as they change.” Point to the lesson screenshot.

**Jianny, slide 3:** “The first version needed access, guided lessons, and saved progress. A student can choose the demo or sign in, open a lesson, answer questions, and return later. These are feature groups, not access codes.” Point to the dashboard screenshot, then hand off.

**Roberto, slide 4:** “This short recording shows the student experience from the welcome screen to the first lesson. We chose the demo path so no password is shown.” Click the embedded video once in PowerPoint. If playback fails, read the path on the slide and move on.

**Roberto, slide 5:** “The lesson shows one Java event at a time. The student sees the current line and values, then makes a prediction. A first wrong answer gives a hint; a second shows the answer and explanation. The question has to be resolved before moving on.” Point to the three regions in the screenshot.

**Roberto, slide 6:** “There are four complete lessons: Variables, If/else, Loops, and Methods. Completing one gives 100 points once. The completion screenshot shows progress and rewards. We built the app in stages: core screens, lesson interaction, then saving and testing.” Call them stages, not formal sprint meetings unless the team has records. Hand off.

**Vinny, slide 7:** “Prepared lesson data supplies the Java events and questions. Progress rules control answers, steps, and rewards. Demo progress stays in the browser. Signed-in progress uses Supabase, and database rules keep each student’s record separate.” This is the architecture in plain English. The app does not compile arbitrary Java.

**Vinny, slide 8:** “Ten logic tests and eight browser tests passed. We checked wrong-answer feedback, blocked skipping, completion and rewards, accessibility, and account isolation. Two signed-in test accounts saved separate progress; attempts to access the other account’s row were denied.” These are executed checks, not a claim of complete coverage.

**Vinny, slide 9:** “The classroom build has four working lessons, feedback, rewards, and progress saving. We still need public sign-up verification, a second physical device, beginner feedback, and hosted deployment. The assignment also needs the final paper and a separate narrated demo video.” Thank the class.

## Timing

Aim for 30 to 40 seconds per slide. Let the slide 4 video play for 14 seconds while Roberto speaks briefly before and after it. Nine slides should take about 5 to 6 minutes, leaving room for questions. If Dr. Li gives a shorter limit, each person can read only the bold or first sentence on their three slides.

## Before class

1. Download and open `docs/CodeScope-class-presentation.pptx` in PowerPoint. The video is embedded in slide 4, so use this new file rather than the older Spaces deck.
2. Test slide 4 playback once on the presentation computer. Keep `docs/class-demo-15s.mp4` beside the PowerPoint as a fallback.
3. Tell Jianny and Roberto their three-slide sections above. Each can read the visible slide text if they forget the script.
4. Nobody needs to log in or operate the software live for this plan. Keep `Start-CodeScope.cmd` as a backup only if Dr. Li specifically asks to see the running app.
5. Do not show account passwords, the `.env` files, or claim unverified features or individual contributions.

## If asked questions

| Question | Answer |
| --- | --- |
| Can a student write and run any Java code? | No. This version guides students through four prepared examples so its questions and explanations match each step. |
| Is the software real? | Yes. The local lesson flow, rewards, and progress saving work. The deck uses screenshots and a recording of the real app. |
| What is an “event”? | One action in the example, such as assigning a value or checking a condition. |
| Where does progress go? | Demo progress stays in the browser. Signed-in progress goes to Supabase. |
| Did you test it? | Ten logic tests and eight browser tests passed. Two separate accounts passed storage and isolation checks. |
| Is it ready for public release? | Not yet. Public sign-up, another physical device, beginner usability, and hosting still need verification. |
| Why no live app demo? | The supplied template asks for a separate recorded demo video and says the class presentation may use selected slides or video. It does not explicitly require live operation. |
