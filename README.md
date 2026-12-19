# TechQuiz

## Product requirements document

TechQuiz is a three-round team competition. Teams start with a basic multiple-choice quiz, advance to a timed technical puzzle semifinal, and finish with a live buzzer round.

| Round | Format | Advancement |
| --- | --- | --- |
| [Round 1](#round-1--multiple-choice-quiz) | 30 basic multiple-choice questions | Top 12 teams advance to the semifinal |
| [Round 2](#round-2--technical-puzzle-semifinal) | 20 sequential, auto-graded puzzles across eight technical domains | Six teams advance under the semifinal qualification rules |
| [Round 3](#round-3--live-buzzer-final) | Live buzzer quiz with verbal answers | The final leaderboard tracks scores from all three rounds |

## Round 1 — Multiple-choice quiz

### Team access and timing

- Teams register with a team name and use it to access the quiz.
- The quiz interface must prevent teams from switching tabs during the round.
- The quiz must include a timer. Completion speed is used only to break score ties.

### Scoring and qualification

| Response | Points |
| --- | ---: |
| Correct | +4 |
| Incorrect | −1 |
| Unanswered | 0 |

Rank teams by score, then by completion speed for tied scores. Use a sudden-death question set for any remaining ties. The top 12 teams advance to Round 2.

## Round 2 — Technical puzzle semifinal

Teams work through 20 mixed puzzles in strict sequential order. The eight technical domains are Data Science, AI/ML, Cloud Computing, Cybersecurity, Blockchain, Quantum Computing, Animation & Gaming, and Computer Applications.

The first six teams to clear all 20 puzzles with 100% accuracy advance to the final. If fewer than six finish before time expires, use the fallback ranking below.

### Authentication and access

- Teams sign in with a unique, pre-generated team code, without email or password registration.
- Each code should allow only one active session, or sync seamlessly on refresh, so teams cannot manipulate the timer across multiple tabs.
- Admins can preload or generate team codes and team names through CSV or the admin panel.

### Sequential progression

- Teams start at Q1. They cannot view, jump to, or skip forward to the next question until they clear the current one.
- Clearing a question locks in 10 points and immediately advances the team. The flow requires no backtracking.
- Show a progress bar and current score, such as **Question 7 of 20** and **60 / 200**.

### Auto-graded puzzle types

Every question must be graded automatically on submission.

| Puzzle type | Requirements |
| --- | --- |
| Text or anagram input | Provide a single-line input. Grade case-insensitively, trim leading and trailing spaces, normalize extra internal spaces, and support multiple accepted answer aliases per question. Allow optional format hints such as `_ _ _ _ _` or letter counts. |
| Interactive crossword or word grid | Let teams enter letters directly into grid cells and check their entries automatically against a solution matrix. |
| Find the error | Support clickable flawed lines or code blocks with single or multiple selection, or use multiple-choice questions or dropdowns. All options must support automatic grading. |
| Standard multiple-choice or match-the-pair | Support rapid logic questions and visual clues, with optional images or code snippets in the prompt. |

### Timer, scoring, and qualification

- Enforce the countdown on the server so a refresh or client clock change cannot reset it. Automatically lock submissions when time expires.
- Award 10 points per cleared question, up to 200 points.
- Record exact server timestamps for the round start, each question cleared, and final completion when Q20 is cleared.
- Automatically qualify the first six teams to reach 20/20, ordered by earliest Q20 completion timestamp.
- If fewer than six teams finish in time, fill the remaining slots by ranking unfinished teams by total score in descending order, then by the earliest timestamp of their last cleared question.

### Admin controls and progress recovery

- Show organizers a live leaderboard with team name, team code, current question (X/20), score, status (**In Progress**, **Completed**, or **Timed Out**), and completion timestamps.
- Provide a **Start Round** control so all teams can start together or gain access at the scheduled time. Provide a **Pause / Extend Time** override and CSV export of final results.
- Save each cleared question to the database immediately. After a refresh or network drop, return the team to the exact question it was on.

### Open requirement — Attempts per question

Confirm whether a wrong answer should allow unlimited retries with a brief 2–3 second cooldown to prevent brute-forcing and let teams reach 100% accuracy, or whether each question should allow only two attempts.

## Round 3 — Live buzzer final

- Teams answer verbally in a live meeting or call.
- The buzzer must show a queue ordered by who buzzed first.
- The host controls the participants’ presented view, including slides with questions, answers, and any clues.
- The final leaderboard tracks all teams’ scores starting from Round 1.
