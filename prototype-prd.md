# Tech Quiz - Prototype PRD

Status: Faculty demonstration draft. The seven decisions in the final section remain open. This document defines prototype behavior, not final competition policy.

## Purpose and audience

Demonstrate a three-round team technology quiz to faculty. A presenter should be able to click through the team journey and organizer controls with realistic sample data. The prototype is a single frontend website; all logins, timers, scores, synchronization, and exports are simulations. Label the interface "Prototype / simulated data" so no one mistakes a demonstration for a live competition system.

## Competition overview

Round 1 is a 30-question MCQ qualifier. The top 12 teams advance. Round 2 is a 20-question sequential puzzle semifinal across Data Science, AI/ML, Cloud Computing, Cybersecurity, Blockchain, Quantum Computing, Animation & Gaming, and Computer Applications. The first six teams to clear all 20 questions advance; the original fallback ranking applies if fewer than six finish. Round 3 is a host-led verbal buzzer final with presented questions, answers, and clues. A final leaderboard displays each round separately and an overall result once the cumulative scoring decision is made.

## Routes and demonstration flow

- `/`: welcome, round summary, rules, team and faculty entry points.
- `/team-login`: enter a sample team name/code; invalid-code and successful-entry states.
- `/waiting-room`: team identity, instructions, and waiting/start states.
- `/round-1`: MCQ interface, navigation, answer selection, timer, and tab-switch warning example.
- `/round-1/results`: score breakdown, time, rank, and top-12 qualification.
- `/round-2`: sequential puzzle examples, attempts indicator, progress, and grading feedback.
- `/round-2/results`: completion/timeout/elimination examples and top-six qualification.
- `/team/buzzer`: participant question/clue view and buzzer states.
- `/admin`: team list, live-looking leaderboard, start/pause/extend controls, and results export preview.
- `/host`: slide navigation, buzzer queue, answer decision, and score adjustment examples.
- `/leaderboard`: round scores, rank, and final result presentation.

Provide a presenter-friendly demo navigation or reset control to jump between prepared states without replaying 30 MCQs or 20 puzzles.

## Round 1

Show 30 sample MCQ slots; a short curated subset can be populated for the live walkthrough. Teams may move backward and forward until submission or expiry. Their latest selections are retained in browser state. Correct answers earn +4, wrong answers -1, and unanswered questions 0; maximum 120. Score ranks teams first; completion time breaks ties. A remaining tie is marked "sudden death required" because its format is not specified in the source PRD. Top 12 qualify. Show a tab-switch incident warning and an organizer-visible incident count as a demonstration; browser-only detection cannot enforce actual exam integrity.

## Round 2

Use sample puzzles from all eight domains. Demonstrate text/anagram, MCQ, matching, find-the-error, and a word-grid/crossword interaction. Text answers ignore case and leading/trailing or repeated internal spaces and can accept aliases; code-error selection and grids have deterministic sample solutions. Prompts may include images, code snippets, and format hints.

Teams start at Q1, cannot skip or inspect future questions, and advance when the current puzzle is cleared. Each cleared question locks in +10, up to 200. Display current question, domain, score, progress, attempts, and timer. A correct answer advances; an incorrect answer shows feedback. The attempt limit, consequence after the limit, and wrong-answer penalty are unresolved; the prototype must present these as configurable demonstration states rather than claim a final rule. The original brief mentions a possible 2-3 second cooldown; keep its behavior pending.

Show the first six teams completing Q20 ranked by their displayed completion timestamps. If fewer than six complete, rank other teams by score descending and timestamp of last cleared question ascending. Include statuses In Progress, Completed, Timed Out, and Qualified. A refreshed browser may restore mock progress using local storage for demonstration only.

## Round 3

Show a host-controlled presentation with question, clue, and answer reveal states. Participants have a buzzer button and see open, queued, and closed states. The host sees an ordered sample queue and can mark a verbal response correct or wrong, move slides, and update demonstration scores. Exact buzzer order, response time, penalties, and reassignment rules remain open; the interaction should be described as a simulated example. Show a meeting/call label as an optional presentation context until the website-versus-call decision is made.

## Organizer view and data

The admin dashboard shows team name/code, current question, score, status, completion time, and qualification. Start, pause, and extend change the simulated state. Team CSV import and results CSV export may be demonstrated with local sample files; do not imply they update a shared server. Use mock team/question/result data stored in the project and optional browser local storage for presenter continuity. Include a one-click reset to restore the demo.

## Prototype boundaries and acceptance

Build with Next.js, TypeScript, and Tailwind CSS; UI components and icons are optional. Deploy the frontend to Vercel for a faculty-accessible URL. No external API key, backend, database, actual multi-team session, secure timer, live synchronized leaderboard, or real buzzer arbitration is required in this phase.

The prototype is ready when the presenter can: enter as a team; answer an MCQ and view a Round 1 result; clear and fail sample Round 2 questions and see locked progression; inspect an admin leaderboard; demonstrate the host and participant buzzer views; and show the final leaderboard. Navigation works on desktop and phone. Every displayed score and status is internally consistent with the selected demo scenario.

## Pending teammate decisions - do not present as settled rules

1. How long should each quiz round last?
2. Should Round 2 allow only two attempts per question?
3. If yes, what happens after two incorrect answers to the same Round 2 question?
4. Should Round 2 wrong attempts carry a score penalty?
5. How should the final score be calculated across all three rounds?
6. What are the exact Round 3 buzzer rules?
7. Should participants use the quiz website, a video call, or both?

The earlier shared question sheet asked about cooldown in item 4; the numbered reference in the user's latest request points to original unresolved item 8, wrong-attempt penalty. Both cooldown and penalty remain open in this PRD.
