# Tech Quiz Prototype: Reusable Prompts

Copy a prompt into a new chat and attach PROTOTYPE_STRUCTURE.md. Use the structure-only prompt first if you want to build gradually. These prompts consolidate the build, setup and deployment discussions; provisional rules remain demo assumptions.

## 1. Structure the project first

```text
Set up the structure for a frontend-only Tech Quiz prototype for a faculty presentation. Follow the attached PROTOTYPE_STRUCTURE.md.

First inspect the workspace and preserve existing work. Use Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui and Lucide React. Create only missing setup, placeholder pages and the necessary folder structure. Keep pages, reusable components, types, mock data, pure control logic, shared state and hooks separate.

Do not implement the complete screens yet. Do not add a backend, database, API keys or real authentication. Make the scaffold runnable and explain the folders, setup commands and next step. Avoid creating a second nested application if one already exists.
```

## 2. Complete prototype prompt

```text
Build a polished, responsive frontend-only Tech Quiz prototype for faculty using Next.js, TypeScript, Tailwind CSS, shadcn/ui and Lucide React. Inspect existing work first and follow PROTOTYPE_STRUCTURE.md. Use local mock data and shared browser state; no backend, database, external API keys, Supabase, Socket.IO or real authentication.

Create a welcome page, mock team login, waiting room, Round 1 MCQ quiz and results, Round 2 sequential puzzle quiz and leaderboard, admin dashboard, Round 3 participant buzzer and host screens, final leaderboard, and rules page.

Round 1: 30 MCQs; +4 correct, -1 wrong, 0 unanswered; timer, navigation, submission, tab-switch warning simulation and top-12 qualification. Reveal scores on results.
Round 2: 20 puzzles across Data Science, AI/ML, Cloud Computing, Cybersecurity, Blockchain, Quantum Computing, Animation & Gaming, and Computer Applications. Include text/anagram, grid, find-error, MCQ and matching examples. Award +10 per cleared question. Unlock the next question only after success. Demonstrate attempts, cooldown, feedback and first-six qualification, with the incomplete-team fallback ranking.
Round 3: simulate a buzzer queue, host-controlled questions/clues/answers, correct/incorrect decisions and score changes. Include sample cumulative scores on the final leaderboard.

Keep durations, two-attempt behavior, exhaustion consequences, penalties, cooldown, final score formula and buzzer rules configurable and clearly marked as provisional demo settings. Do not treat prior suggestions as approved rules.

Provide realistic and internally consistent mock teams, scores and statuses. Use shared state so navigation preserves progress; add reset and scenario shortcuts. Clearly label simulated live data. No real multi-device synchronization is expected.

Verify the main flow, scoring, attempt limits, sequential access, timer behavior and buzzer deduplication. Run the build. Explain files and startup commands and provide GitHub/Vercel deployment instructions. Do not publish without my request.
```

## 3. Types, data and control logic

```text
Implement the types, local mock data, configurable demo rules and pure control logic described in PROTOTYPE_STRUCTURE.md. Keep React rendering separate from scoring, grading, ranking, progression, timer calculations and buzzer queue operations. Add shared demo state with a provider and reducer. Derive displayed scores and rankings from that state. Provide meaningful checks for wrong-answer penalties, duplicate awards, locked questions, exhausted attempts and duplicate buzzer entries. Keep all undecided rules explicit as demo assumptions.
```

## 4. Participant screens

```text
Build the participant flow using the existing project structure and shared demo state: welcome, mock team login, waiting room, Round 1, Round 1 results, sequential Round 2, Round 2 leaderboard, Round 3 buzzer and final leaderboard. Include useful feedback, disabled states, timers, progress and qualification status. Support keyboard navigation and responsive laptop/tablet/mobile layouts. Use local sample content and a visible demo reset control.
```

## 5. Admin and host screens

```text
Build the admin dashboard and Round 3 host interface using the existing shared simulation. Include team stats, current round, start/pause/extend controls, leaderboard and CSV export of mock results. Add host slide navigation, question/clue/answer reveal, buzzer open/close/reset, simulated team presses and correct/incorrect scoring. Prevent duplicate queue entries and duplicate points. Make controls visibly update the demonstration state and label the live activity as simulated.
```

## 6. Review and presentation readiness

```text
Review the prototype for a faculty demonstration. Verify all routes, responsive layout, readable projector-sized text, keyboard access, scoring, timer pause/expiry, sequential question access, question attempts, qualification and buzzer controls. Check that fixtures and final totals agree. Add shortcuts to demonstrate success, failure, timeout and qualification without playing every question. Ensure reset restores a consistent demo. Run available checks and the production build, fix issues and report remaining simulation limitations.
```

## 7. Deployment preparation

```text
Prepare this frontend-only Next.js prototype for GitHub and Vercel. Inspect the existing repository before changing setup. Verify the production build and document local startup and deployment steps. No API keys or database should be required. Explain how to import the repository into Vercel and test the public link in a signed-out browser before sharing with faculty. Do not create remote repositories, push code or publish until I request those actions.
```

## 8. Short all-in-one prompt

```text
Build my faculty-facing Tech Quiz prototype with Next.js, TypeScript, Tailwind, shadcn/ui and Lucide React. Follow PROTOTYPE_STRUCTURE.md, preserve existing files, and separate pages, components, types, mock data and control logic. Include team login, waiting room, MCQ round, sequential puzzle round, admin controls, simulated buzzer/host views and leaderboards. Use local data and shared demo state only. Mark undecided rules as configurable demo assumptions. Add reset controls, verify the complete flow and build, and give local-run and Vercel deployment instructions.
```
