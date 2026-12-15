# CodeScope Product Requirements Document

**Version:** 1.0
**Status:** Initial project specification
**Product:** CodeScope
**Audience:** Beginning and intermediate Java students
**Project type:** Student team software project

## 1. Product summary

CodeScope is a beginner-friendly interactive Java learning application. It helps students become more comfortable studying programming by letting them explore short, prepared Java examples, follow the important events in program execution, answer questions, receive hints, and see simple visual representations of program state.

CodeScope is not an AI tutor, compiler, or general-purpose coding platform. It will not use Gemini, another AI API, user-submitted program execution, or multiple programming languages. Explanations and questions will be written and reviewed by the project team.

## 2. Problem statement

Beginning programmers often understand individual Java statements but have difficulty predicting what happens when statements execute together. They may lose track of variable values, conditions, loops, method calls, arrays, and references. Traditional code examples can feel static and intimidating, while a full developer debugger can expose too much information at once.

CodeScope addresses this problem with short guided examples, one meaningful execution event at a time, plain-language explanations, focused visual feedback, and low-pressure practice questions.

## 3. Goals

### Primary goals

1. Help beginners understand what Java code is doing as it runs.
2. Make programming practice feel approachable and easy to explore.
3. Show changes in program state without overwhelming students.
4. Reinforce learning through questions, hints, explanations, points, and badges.
5. Provide a working educational product that can be demonstrated and tested within a short class-project schedule.

### Success criteria

CodeScope is successful when a beginner can:

- Select a suitable learning level.
- Choose and start a lesson without assistance.
- Follow a prepared Java example from beginning to end.
- Explain the important variable or control-flow changes in the example.
- Answer lesson questions and understand feedback after mistakes.
- See lesson completion progress and earned rewards.

## 4. Target users

### Primary users

Students who are learning Java or reviewing introductory programming concepts. Users may have different levels of experience, so CodeScope will provide Beginner, Intermediate, and Advanced selections.

### Representative user

A student who understands basic Java syntax but is uncomfortable tracing code manually. The student prefers short examples, clear instructions, visual feedback, and the ability to retry questions.

### Secondary users

Classmates, instructors, or project reviewers who need to evaluate whether the application is understandable and functional. No separate teacher dashboard is required for the first release.

## 5. Product scope

### First-release topics

The initial release will focus on four topics:

1. Variables and assignment
2. If/else statements
3. Loops
4. Methods

Each topic should contain enough short lessons to demonstrate the product. Arrays, stacks, and linked lists are planned future topics and may be represented by a small prototype only if time permits.

### In scope

- Student account registration and login
- Beginner, Intermediate, and Advanced level selection
- Topic and lesson selection
- Recommended lessons based on selected level
- Prepared Java snippets
- Meaningful-event step-through execution
- Current-code highlighting
- Simple variable and program-state panels
- Limited, controlled code edits within lessons
- Multiple-choice questions
- True/false questions
- Predict-the-next-value questions
- Find-the-mistake questions
- Hints after incorrect answers
- Answer reveal after two incorrect attempts
- Completion percentage
- Points and badges
- Browser-friendly responsive interface
- Saved student progress
- A short first-use guided tour

### Out of scope for the first release

- Gemini or any other AI API
- AI-generated explanations or questions
- Running arbitrary student-written Java code
- General-purpose compiler or debugger behavior
- Multiple programming languages
- Teacher dashboard
- Social features or leaderboards
- Complex profiles or social login
- Payments or paid services
- Offline support
- Advanced code analysis
- Full course authoring tools
- Real-time collaboration

## 6. User experience principles

CodeScope must feel like simple classroom software, not a professional debugger.

1. Show one main learning action at a time.
2. Use short sentences and plain language.
3. Keep examples short and focused on one concept.
4. Hide advanced details until the student requests them.
5. Highlight only the most important current line or event.
6. Use large, clear buttons with descriptive labels.
7. Avoid unexplained technical terms.
8. Give encouraging feedback after both correct and incorrect answers.
9. Let students retry without embarrassment or punishment.
10. Keep the screen visually calm with consistent spacing and colors.
11. Always show the student’s location, such as “Step 3 of 6.”
12. Make restarting a lesson easy.

## 7. Core user flow

### First visit

1. Student opens CodeScope.
2. Student sees a welcoming introduction.
3. Student creates an account or signs in.
4. Student selects Beginner, Intermediate, or Advanced.
5. CodeScope presents recommended lessons and allows free exploration.
6. A short guided tour explains the code, explanation, progress, and next-step areas.

### Starting a lesson

1. Student selects a topic.
2. Student selects a lesson card.
3. The lesson screen shows the goal in one sentence.
4. CodeScope displays a short Java snippet.
5. The first important execution event is ready.

### Completing a step

1. The current event or line is highlighted.
2. CodeScope explains what happened in plain language.
3. The relevant variable or state change is shown.
4. The student answers a question.
5. If incorrect, CodeScope gives a small hint and permits another attempt.
6. After two incorrect attempts, CodeScope reveals the answer and explanation.
7. The student completes the current step.
8. The Next Step button becomes available.
9. The student continues until the lesson is complete.

Students cannot go backward during an incomplete step. After completing the current step, they may review that step or restart the lesson. The product should not allow a student to skip a required question without an explicit design decision documented during implementation.

### Completing a lesson

1. CodeScope displays a completion message.
2. The student sees points earned and any badge earned.
3. Lesson completion is saved.
4. Overall completion percentage is updated.
5. The student may retry the lesson, choose another lesson, or return to the dashboard.

## 8. Main screens

### 8.1 Welcome screen

Purpose: Introduce CodeScope and provide a clear starting point.

Required elements:

- Product name and short description
- Start or sign-in action
- Simple explanation that no programming experience beyond the selected level is assumed
- Clean, friendly visual design

### 8.2 Account screens

Required first-release functions:

- Create account with email and password
- Sign in
- Sign out
- Basic validation for missing or invalid fields
- Clear error messages

The first release does not need password reset, social login, profile pictures, or complex account settings unless required by the selected authentication provider.

### 8.3 Level selection screen

Students choose one level:

- Beginner: variables, simple decisions, basic loops
- Intermediate: nested logic, methods, arrays, and more detailed tracing
- Advanced: challenging combinations and deeper program-state questions

The level controls recommendations. Students may still explore other available lessons.

### 8.4 Student dashboard

Required elements:

- Welcome message
- Overall completion percentage
- Recommended lessons
- Topic list
- Earned points
- Earned badges
- Continue lesson action

The dashboard should not display excessive statistics. Its primary purpose is to help the student decide what to do next.

### 8.5 Lesson selection screen

Each lesson card should include:

- Lesson title
- Topic
- Difficulty level
- One-sentence learning goal
- Estimated number of steps
- Completion state
- Start, continue, or review action

### 8.6 Lesson screen

The lesson screen is the primary product experience. It should contain:

- Lesson title and topic
- Step indicator and progress bar
- Short Java code snippet
- Highlighted current line or event
- Plain-language explanation panel
- Simple state panel showing only relevant variables or objects
- Question panel
- Hint and answer feedback
- Next Step button
- Restart lesson option

Advanced state information should be hidden behind an optional “Show more” control.

### 8.7 Completion screen

Required elements:

- Lesson completed message
- Completion percentage update
- Points earned
- Badge earned, if applicable
- Brief summary of the concept
- Retry lesson action
- Next recommended lesson action
- Return to dashboard action

## 9. Lesson design

Each first-release lesson should contain approximately 4–8 meaningful execution events. A lesson must focus on one learning objective.

### Lesson fields

Each lesson should define:

- Unique lesson ID
- Title
- Topic
- Difficulty
- Learning objective
- Short introduction
- Code snippet
- Ordered execution events
- Explanation for each event
- Relevant state changes
- One question per important event or step
- Hint for each question
- Correct answer and explanation
- Completion points
- Optional badge rule

### Lesson quality rules

- Avoid unnecessary code.
- Use meaningful variable names.
- Avoid introducing multiple new concepts in one lesson.
- Keep the initial lessons short.
- Use realistic but simple examples.
- Confirm that every displayed state change matches the code.
- Review all questions for ambiguity.

## 10. Controlled code editing

Students will not write arbitrary programs or execute untrusted code. Editing must be limited to changes that are designed into a specific lesson.

Possible controlled edits include:

- Changing a numeric value.
- Changing a comparison operator through a controlled selector.
- Choosing between predefined values.
- Changing a loop limit within a safe range.
- Selecting a method argument from provided options.

Every editable lesson must define:

- Which values can change
- Which values are valid
- How the changed value affects the expected trace
- What feedback the student receives
- How the lesson resets

If dynamic trace recalculation is too complex for the first release, controlled edits may change a predefined lesson state rather than execute new Java code.

## 11. Questions and feedback

### Supported question types

- Multiple choice
- True/false
- Predict the next value
- Find the mistake

### Attempt behavior

1. Student submits an answer.
2. If correct, show positive feedback and an explanation.
3. If incorrect on the first attempt, show a small hint and allow retry.
4. If incorrect on the second attempt, show the correct answer and explanation.
5. Mark the step complete according to the lesson rules.

Feedback should avoid language such as “You failed.” Preferred wording includes “Not quite,” “Try looking at the highlighted line,” and “Here is what happens.”

## 12. Points, badges, and progress

### Completion percentage

The dashboard should calculate completion based on completed first-release lessons. The formula must be documented and consistent.

Example:

```text
completed lessons / total available lessons * 100
```

### Points

Points may be awarded for:

- Completing a lesson
- Answering a question correctly on the first or second attempt
- Completing a topic

The first release should use a simple, transparent scoring rule rather than a complicated reward system.

### Badges

Initial badges may include:

- First Lesson: completed one lesson
- Variables Started: completed the variables topic
- Control Flow: completed if/else or loop lessons
- Method Explorer: completed the methods topic
- Consistent Learner: completed several lessons

Badges must support learning and should not punish students for mistakes.

## 13. Data and account requirements

The application will use a free-tier backend suitable for a class project, such as Supabase, if the team confirms that service during implementation.

Minimum data entities:

### Student profile

- Student ID
- Email or provider identifier
- Selected level
- Created date

### Lesson progress

- Student ID
- Lesson ID
- Status: not started, in progress, or completed
- Current step, if resume behavior is supported
- Attempts or score summary
- Last updated date

### Rewards

- Student ID
- Badge ID
- Awarded date
- Points total or point events

No sensitive educational research data is required. No teacher dashboard or student-to-student data sharing is included.

## 14. Functional requirements

### Accounts

- **FR-01:** The system shall allow a student to create an account with valid credentials.
- **FR-02:** The system shall allow a registered student to sign in.
- **FR-03:** The system shall reject invalid or incomplete account credentials with a clear message.
- **FR-04:** The system shall allow a signed-in student to sign out.

### Levels and recommendations

- **FR-05:** The system shall allow a student to choose Beginner, Intermediate, or Advanced.
- **FR-06:** The system shall display lesson recommendations based on the selected level.
- **FR-07:** The system shall allow students to browse available lessons outside their recommendations.

### Lessons

- **FR-08:** The system shall display prepared Java lesson snippets.
- **FR-09:** The system shall display the current meaningful execution event.
- **FR-10:** The system shall highlight the code related to the current event.
- **FR-11:** The system shall display a plain-language explanation for the current event.
- **FR-12:** The system shall display only the relevant program state by default.
- **FR-13:** The system shall allow a student to advance after completing the current step.
- **FR-14:** The system shall prevent incomplete steps from being skipped.
- **FR-15:** The system shall allow a student to restart a lesson.

### Questions

- **FR-16:** The system shall display questions during lessons.
- **FR-17:** The system shall support multiple-choice, true/false, prediction, and mistake-identification questions.
- **FR-18:** The system shall provide a hint after an incorrect first attempt.
- **FR-19:** The system shall reveal the answer and explanation after two incorrect attempts.
- **FR-20:** The system shall record the student’s lesson result.

### Editing

- **FR-21:** The system shall support only lesson-defined controlled edits.
- **FR-22:** The system shall validate controlled edit values.
- **FR-23:** The system shall provide a reset action for edited lesson values.

### Progress and rewards

- **FR-24:** The system shall calculate and display lesson completion percentage.
- **FR-25:** The system shall award points using a documented rule.
- **FR-26:** The system shall award badges when their documented conditions are met.
- **FR-27:** The system shall save progress for the signed-in student.

## 15. Nonfunctional requirements

- **NFR-01 Usability:** A beginner should understand how to start a lesson without outside instructions.
- **NFR-02 Clarity:** Student-facing instructions should use plain language and avoid unnecessary jargon.
- **NFR-03 Performance:** Main screens should load quickly on a normal student laptop and school network.
- **NFR-04 Reliability:** A completed lesson should not disappear after normal navigation or refresh.
- **NFR-05 Security:** Passwords and authentication tokens must be handled by the selected authentication provider; secrets must not be committed to the repository.
- **NFR-06 Privacy:** The system should store only the account and progress data needed for the product.
- **NFR-07 Accessibility:** Controls should have readable labels, sufficient contrast, keyboard access where practical, and feedback that is not communicated by color alone.
- **NFR-08 Maintainability:** Lessons should be stored in structured data so new lessons can be added without rewriting the lesson screen.
- **NFR-09 Compatibility:** The application should work in current Chrome, Edge, and Firefox versions on typical student laptops.

## 16. Acceptance criteria

The first release is acceptable when:

1. A new student can create an account and sign in.
2. A student can select a learning level.
3. The dashboard shows recommended lessons.
4. At least one working lesson exists for each first-release topic.
5. A student can step through each lesson’s 4–8 events.
6. The current code line or event is visually clear.
7. The explanation matches the current program event.
8. At least two question types work correctly.
9. Incorrect answers produce a hint.
10. The answer is revealed after two incorrect attempts.
11. Students cannot skip an incomplete step.
12. Students can restart a lesson.
13. Progress is saved for a signed-in student.
14. Completion percentage updates after a completed lesson.
15. Points and at least two badges can be earned.
16. The interface is understandable to a representative beginner tester.
17. The application contains no Gemini or other AI API dependency.
18. The application does not execute arbitrary user-written Java.

## 17. Proposed architecture

### Frontend

- Next.js and React
- TypeScript
- Tailwind CSS
- Reusable lesson, question, progress, and visualization components

### Application modules

- Authentication module
- Student dashboard module
- Lesson catalog module
- Lesson runner module
- Question and feedback module
- Visualization module
- Progress and reward module
- Backend persistence module

### Lesson data flow

```text
Lesson definition
        |
        v
Lesson runner -> current event -> code highlight
        |                         |
        v                         v
Question system              State visualization
        |
        v
Feedback, completion, points, and saved progress
```

### Reuse from the existing repository

The original code visualizer can provide a starting point for:

- Execution-step data types
- Code highlighting
- Variable and memory displays
- Stack and heap visualization concepts
- Prepared Java examples
- Walkthrough navigation
- Lesson visual assets

The following research-specific parts should not be copied into CodeScope’s first release:

- Gemini routes and prompts
- Participant consent and assignment
- Pre-test and post-test flow
- Supabase research-session logging
- Turnstile participant protection
- Researcher dashboard
- Study-specific database migrations

## 18. Testing strategy

Testing must include actual executed tests and must not invent results.

### Minimum test cases

- **TC-01:** Create an account with valid information.
- **TC-02:** Reject invalid or incomplete account information.
- **TC-03:** Sign in with valid credentials.
- **TC-04:** Select a level and receive recommendations.
- **TC-05:** Start and complete a variables lesson.
- **TC-06:** Advance through a lesson event and verify the code highlight and explanation.
- **TC-07:** Answer a question correctly.
- **TC-08:** Answer incorrectly once and verify that a hint appears.
- **TC-09:** Answer incorrectly twice and verify that the answer is revealed.
- **TC-10:** Attempt to skip an incomplete step.
- **TC-11:** Restart a lesson.
- **TC-12:** Verify completion percentage after completing a lesson.
- **TC-13:** Verify that points and badges are awarded.
- **TC-14:** Refresh or sign back in and verify saved progress.
- **TC-15:** Test a controlled code edit with a valid and invalid value.

Each final test record should include:

- Test ID
- Requirement IDs
- Preconditions
- Steps or input
- Expected result
- Actual result
- Pass, fail, blocked, or not run
- Screenshot, log, or repository evidence

### Defect tracking

For each significant defect, record:

- Defect ID
- Related test and requirement
- Description
- Severity
- Corrective action
- Retest result
- Open risk, if unresolved

## 19. Requirements traceability

The final project report should connect requirements to user stories, implementation work, and tests.

Example:

| Requirement | User story | Implementation area | Test cases | Status |
|---|---|---|---|---|
| FR-09 Current event | As a student, I want to see what happens next | Lesson runner | TC-06 | To verify |
| FR-18 Hint | As a student, I want help after a mistake | Question system | TC-08 | To verify |
| FR-24 Completion | As a student, I want to know my progress | Dashboard | TC-12 | To verify |

## 20. Suggested sprint plan

### Sprint 1: Foundation and student flow

- Confirm requirements and lesson format.
- Set up the new project.
- Build welcome, account, level selection, and dashboard screens.
- Create the lesson data structure.
- Build one basic variables lesson.
- Establish visual style and navigation.
- Test the first student flow.

### Sprint 2: Lesson interaction and learning features

- Build the lesson runner.
- Add event progression and code highlighting.
- Add variable cards and simplified state visuals.
- Add questions, hints, retries, and answer reveal.
- Add variables, if/else, loops, and methods content.
- Add controlled lesson edits if time permits.
- Record defects and retest fixes.

### Sprint 3: Progress, rewards, quality, and delivery

- Add saved progress.
- Add completion percentage.
- Add points and badges.
- Improve recommendations.
- Complete the guided tour.
- Conduct usability testing with representative students.
- Execute the final test suite.
- Fix critical defects.
- Prepare README, screenshots, architecture diagram, test evidence, slides, and demo script.

## 21. Risks and mitigations

### Risk: Accounts and database take too long

Mitigation: Use the simplest supported email/password flow and only save level, lesson completion, points, and badges.

### Risk: Dynamic Java execution becomes complex

Mitigation: Use prepared traces and controlled lesson edits. Do not execute arbitrary code.

### Risk: The interface becomes crowded

Mitigation: Show only the current event and relevant state by default. Hide advanced information.

### Risk: Too many lesson topics are attempted

Mitigation: Finish variables, if/else, loops, and methods before starting arrays, stacks, or linked lists.

### Risk: Questions are ambiguous

Mitigation: Have another team member review every question and test it with a beginner.

### Risk: Progress data is lost

Mitigation: Test saving after lesson completion, refresh, sign-out, and sign-in.

## 22. Future enhancements

- Arrays, stacks, and linked-list lessons
- More controlled code editing
- Additional question types
- Personalized recommendations based on completed lessons
- Teacher-created lesson content
- Teacher progress dashboard
- More detailed accessibility support
- Additional languages such as Python
- More advanced debugging scenarios
- Exportable progress reports

## 23. Final project deliverables

The CodeScope project should include:

- Working source repository
- README with setup instructions
- Environment-variable documentation without exposing secrets
- Functional application build
- At least five executed tests, preferably the full test set above
- Defect log and retest evidence
- Requirements traceability matrix
- Architecture diagram
- Screenshots of major screens
- Three sprint summaries
- Final paper
- Presentation slides
- Recorded demonstration video

## 24. Project definition

CodeScope is a simple, friendly, beginner-oriented Java learning application. It does not attempt to replace an IDE or provide unrestricted code execution. Its purpose is to make program execution easier to understand through short prepared examples, meaningful step-through interactions, visual state changes, questions, hints, progress, points, and badges.

The first release should prioritize clarity, reliability, and a complete student learning flow over a large number of topics or advanced technical features.
