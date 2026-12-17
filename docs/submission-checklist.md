# CodeScope submission status and next actions

This list follows the supplied `11 Final Project Rubric_Rev_112526.docx` and `11 Final_Project_Template_Rev_112526.docx`. The rubric explicitly scores the **paper**. The template also requires slides, a narrated video, and an in-class presentation; it says the instructor will confirm their weights and timing.

## Ready for the class presentation

- The 9-slide PowerPoint in `docs/CodeScope-class-presentation.pptx` covers the problem, requirements, implementation stages, architecture, tests, and final system with screenshots and an embedded silent 14-second student walkthrough. It assigns three slides each to Jianny, Roberto, and Vinny.
- `docs/presentation-script.md` assigns speaking parts and gives full and short versions. Presenter assignments do not establish individual development contributions.
- `Start-CodeScope.cmd` launches the local app at `http://127.0.0.1:3127`. Demo mode works without a Supabase connection. Keep `docs/demo-recording.webm` and `docs/screenshots` as backups.
- Source, README, tests, requirements traceability, architecture summary, screenshots, and defect notes are in the repository.

## Evidence already recorded

- Ten logic tests and eight browser tests passed. The browser suite passed in Edge, Chrome, and Firefox; the December 17 run with Supabase configured passed in Edge.
- Two confirmed Supabase users signed in, saved separate progress, and could not read or overwrite each other's database row. The app UI also resumed a saved lesson after sign-out and reload.
- `docs/verification.md` identifies the actual cases and past defects. It does not claim a representative beginner session or cross-device verification.

## Still needed for the complete assignment

1. **Final paper PDF.** Use the supplied template. Include actual requirements and traceability, the three implementation stages with honest limitations on formal sprint evidence, the architecture diagram, at least five executed cases with expected and actual results, defect/retest records, sustainability and impact, reflection, and references. Do not describe planned stages as formal meetings that did not occur.
2. **Narrated demo video.** The existing `docs/demo-recording.webm` is silent. Record a voiceover that introduces the problem, shows major features, one successful case and one wrong-answer or blocked-step case, and states a limitation.
3. **Submission files.** Submit the paper as PDF, slides as PPTX or PDF, and the narrated video. Include the GitHub repository link and ensure Dr. Li can access it. Confirm the deadline and video/presentation length with Dr. Li.
4. **Remaining release checks.** Public signup/email confirmation, a second physical device, a representative beginner usability session, and hosted deployment have not been completed. These are not necessary to run the local class demo.

Do not upload `.env.local` or `.env.test-accounts.local`; both are Git-ignored and the latter contains test passwords.
