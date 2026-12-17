# CodeScope: project refresher for the three presenters

Read this before the speaking script. It explains the project in everyday language so you can describe the screenshots and short video on the slides. The short speaking plan is in [presentation-script.md](presentation-script.md).

## The idea in one sentence

CodeScope is a website that helps a beginner understand a short Java program by showing **one step at a time**, asking what will happen, and explaining the answer.

Imagine reading `int coins = 5;`. The app highlights that line and shows that `coins` now holds `5`. When a later line changes the value, the app asks the student to predict the new value. That is what we mean by **tracing code**. The cover slide has a simple illustration: start with 5 coins, add 3, print 8. The live Variables lesson uses another prepared example.

## The problem we are trying to solve

When students first learn Java, they can read individual lines but lose track of what the computer currently knows. Variables change, conditions choose a branch, and loops repeat. A static textbook example does not show those changes as they happen. CodeScope slows the example down and pairs each event with a question and explanation.

You can say: “Our goal is to help a beginner see why a Java program produces its result, rather than memorize the final answer.”

## What a student actually does

1. Opens CodeScope and chooses the local demo or signs in with an account. **There is no class access code.** The demo needs no account.
2. Chooses a level and sees the dashboard with four topics: Variables, If/else, Loops, and Methods.
3. Opens a lesson. The app highlights the current Java line or event, shows relevant variable values, and asks a question.
4. Answers. A correct answer lets the student move on. A first wrong answer gives a hint. A second wrong answer shows the answer and explanation so the student can continue.
5. Finishes the lesson. The dashboard records completion, points, and badges. A completed lesson awards 100 points once, even if the student replays it.
6. Comes back later. Demo progress remains in that browser. A signed-in student's progress is saved online in Supabase.

The app has **four complete prepared lessons**. It does not accept a student's own Java program, compile arbitrary code, or use an AI tutor. The examples and explanations were prepared for this project.

## What the main features mean

| Feature | Plain-English explanation |
| --- | --- |
| Highlighted code | Shows which part of the example is being discussed right now. |
| Variable values | Shows what each relevant named value currently holds. This is called the program state. |
| Questions and feedback | Makes the student predict, then explains a correct or incorrect answer. |
| Step lock | The student must finish the current question before advancing. This keeps the explanation in order. |
| Four topics | Variables, If/else, Loops, and Methods each have a complete guided lesson. |
| Progress and rewards | The app records completed lessons and awards points and badges. |
| Demo mode | Works locally without a password or Internet connection; its progress stays in the same browser. |
| Account mode | Uses email sign-in and an online Supabase database. Database rules keep each student's progress separate. |
| First-use tour | Brief labels show a new student where to look. |

## The slide deck in normal language

| Slide | What the audience should understand | A natural way to explain it |
| --- | --- | --- |
| 1. CodeScope | The project is a Java learning website. | “We made a guided way to follow what a small Java program is doing.” |
| 2. The problem | Beginners lose track of changing values and branches. | “Seeing the whole example at once can make it hard to tell what changed.” |
| 3. Requirements | Students need access, guided lessons, and saved progress. | “These are the three things we built the first version around.” |
| 4. Student walkthrough | A 14-second recording shows the real demo path from welcome to a lesson. | “This is what a student sees when they start without an account.” |
| 5. Learning loop | The lesson connects the highlighted line, current values, and a question. | “See the step, predict, then get an explanation.” |
| 6. Four lessons and progress | Four topics work and completion awards points once. | “Rewards mark completed work, and replaying does not add points again.” Describe the implementation stages without claiming undocumented sprint meetings. |
| 7. How it saves | Prepared lesson content and progress rules drive the screens; saving has two modes. | “The app tracks the student's place and saves it locally or online.” |
| 8. Tests | Normal and error paths were checked. | “Ten logic tests and eight browser tests passed. We checked mistakes, blocked skipping, and separate accounts.” |
| 9. Results and limits | The classroom build works while some release checks remain. | “The four lessons work. Public sign-up, another device, beginner feedback, and hosting need more checking.” |

## Words that may sound more complicated than they are

- **Java:** The programming language used in the prepared examples.
- **Trace:** Follow a program one action at a time.
- **Variable:** A named place for a value, such as `coins`.
- **Branch:** A choice, such as `if` or `else`, based on a condition.
- **Loop:** A part of the program that repeats.
- **Method:** A named group of Java instructions.
- **Program state:** The values the program has right now.
- **Persistence:** Progress remains after a student leaves and returns.
- **Supabase:** The online account and database service we connected to the app.
- **Row level security:** A database rule that limits each account to its own progress record.
- **Logic test:** An automated check of the answer, step, or reward rules.
- **Browser test:** An automated check that opens the website and clicks through it like a user.
- **Sprint:** A planned period of work. The slides describe implementation stages. We do not have records to claim formal sprint ceremonies.

The earlier `FR` numbers on slide 3 were **functional requirement IDs**, not access codes. They were removed from the presentation. Nobody needs to enter them.

## How to talk without sounding like you memorized a script

Use the same three-part pattern on each slide: **what the viewer is seeing, why it matters, and one concrete example**. For slide 4, for instance: “This highlights the current Java event. That matters because students can focus on one change. If `coins` goes from 5 to 7, the value card changes with it.” Speak slowly, point to one thing on the slide, and then hand off.

If you forget a technical term, use the plain-English phrase in the table above. It is fine to say “online database” instead of “Supabase” or “current values” instead of “program state.” Do not claim a feature or team contribution you cannot explain from what you saw.

## Present the screenshots and short video

The nine-slide PowerPoint contains actual app screenshots, so the class presentation does not need live operation. On slide 4, Roberto clicks the embedded 14-second recording and says: “This is the real student path. We start in demo mode, choose Beginner, and open the Variables lesson.” On slide 5, point to the highlighted line, value card, and question in the screenshot. On slide 6, point to the completed lesson and points. The provided template requires a **separate narrated demo video for submission**; this short silent slide clip is a classroom visual, not that deliverable.

## Likely questions

**Can students type any Java program?** No. This version teaches with four prepared examples. That lets the questions, variable values, and explanations stay consistent.

**Is this just a mockup?** No. The four lessons, question feedback, progression, rewards, and saving work in the app. The verified checks include 10 logic tests, 8 browser tests, and two separate signed-in test accounts.

**Where is progress saved?** Demo progress stays in the browser. Signed-in progress goes to Supabase. The two test accounts could not read or overwrite each other's progress.

**What still needs work?** Public email confirmation, a check on another physical device, a beginner usability session, hosted deployment, the final paper PDF, and a narrated demo video. The current recording is silent.

**Who built each part?** Answer only from your actual team records. Speaking parts are presentation assignments, not claims of development credit.
