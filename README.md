# TechQuiz

## Product requirements document

tech quiz 3 rounds
round 1:-
mcq basic quiz of 30 questions

interface:-team name is used to access the quiz once they register with a team name, it should not let them switch tabs and have a timer so that if there are score ties based on time is how they will be evaluated
Scoring: +4 for a correct answer, −1 for a wrong MCQ answer, 0 for no answer. Speed is used as a tie-break only.
Remaining ties go to a sudden-death set.
Top [12] teams move to the next round


round 2:-
for our Round 2 Semi-Final. Teams progress through 20 mixed puzzles in strict sequential order across 8 tech domains (Data Science, AI/ML, Cloud Computing, Cybersecurity, Blockchain, Quantum Computing, Animation & Gaming, Computer Applications). The first 6 teams to finish all 20 questions with 100% accuracy advance to the finals.

1. Authentication & Access

Team Code Login: Teams log in using a unique, pre-generated Team Code (no email/password sign-up friction).

Each team code should allow only one active session (or sync seamlessly if refreshed) so teams can't game the timer across multiple tabs.

Admin can pre-load/generate team codes and team names via CSV or the admin panel.

2. Sequential Flow ("In Order Only")

Strict Linear Progression: Teams start at Q1 and cannot view, jump to, or skip ahead to Q2 until Q1 is answered 

No Backtracking Needed: Once a question is cleared (+10 points locked in), the platform immediately advances to the next question.

(Note for dev: confirm if we want unlimited retries on a wrong attempt—with a brief 2–3 second cooldown to prevent brute-forcing—so teams can actually hit 100% accuracy to unlock the next question.)

Progress Indicator: Show a simple progress bar (e.g., Question 7 of 20) and current score (60 / 200).

3. Auto-Graded Puzzle Types
Every question must be 100% auto-graded on submission. Support these question components:

Text / Anagram Input: Single-line text box. Grading must be case-insensitive, trim leading/trailing spaces, normalize extra internal spaces, and support an array of accepted answer aliases per question. Include optional format hints (e.g., _ _ _ _ _ or letter counts).

Interactive Crossword / Word Grid: A grid widget where teams type letters directly into cells; auto-checks against the solution matrix.

Find-the-Error (Auto-Graded): Either clickable flawed line/code blocks (single/multi-select) or MCQ/dropdowns so there is zero manual text grading.

Standard MCQ / Match-the-Pair: For rapid logic or visual clues (supporting optional images/code snippets in the prompt).

4. Timer, Scoring & Ranking Logic

Server-Side Timer: Enforce the round countdown on the backend (not just the browser) so refreshing or tampering with the client clock cannot reset time. Auto-lock all submissions when time expires.

Scoring: +10 points per cleared question (max 200 points).

Timestamp Tracking: Record exact server timestamps for round start, each question cleared, and final completion (Q20 cleared).

Automatic Leaderboard / Qualification Logic:

Flag the first 6 teams to reach 20/20 (200 points) sorted by earliest Q20 completion timestamp.

Fallback if fewer than 6 teams finish before time runs out: rank remaining teams by total score (descending), then by earliest timestamp of their last cleared question (ascending).

5. Admin Dashboard & Resilience

Live Leaderboard View: Real-time view for organizers showing team name, team code, current question (X/20), score, status (In Progress / Completed / Timed Out), and completion timestamps.

Global Controls: A "Start Round" trigger (so all teams start together or unlock at the scheduled time), a "Pause / Extend Time" override if needed, and a CSV export of final results.

Persistence: Save every cleared question to the database immediately so a network drop or page refresh drops the team right back onto the exact question they were on.

since the round is in order only and 100% auto-graded - can we have it allow them only 2 attempts at each question?

round 3:-
buzzer quiz where they have to verbally answer in a meeting/call which has a buzzer feature with order queue of who pressed the buzzer first. Host should be able to control the presented view for the participants(slides containing the question/answer/clues, if any) , and a final leader board that keeps track of all team scores right from the first round.
