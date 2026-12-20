# Tech Quiz Prototype: Project Structure

This is a proposed structure for the faculty demonstration, not a description of existing implementation.

## Scope and tools

Use Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui and Lucide React. Use local mock data and browser state. No external API keys, database, real authentication or backend services are required. GitHub stores the code and Vercel can host the demonstration.

## Folder structure

```text
tech-quiz-prototype/
├── public/images/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── team-login/page.tsx
│   │   ├── waiting-room/page.tsx
│   │   ├── round-1/page.tsx
│   │   ├── round-1/results/page.tsx
│   │   ├── round-2/page.tsx
│   │   ├── round-2/leaderboard/page.tsx
│   │   ├── round-3/page.tsx
│   │   ├── round-3/host/page.tsx
│   │   ├── admin/page.tsx
│   │   ├── leaderboard/page.tsx
│   │   └── rules/page.tsx
│   ├── components/
│   │   ├── layout/       # Navbar, Footer, PageContainer
│   │   ├── quiz/         # QuestionCard, AnswerOptions, Timer, ProgressBar
│   │   ├── puzzles/      # TextPuzzle, WordGrid, FindError, MatchPairs
│   │   ├── admin/        # AdminStats, TeamTable, RoundControls
│   │   ├── buzzer/       # BuzzerButton, BuzzerQueue, HostControls
│   │   ├── leaderboard/  # LeaderboardTable, QualificationBadge
│   │   ├── demo/         # DemoControls, ResetDemoButton
│   │   └── ui/           # shadcn/ui components
│   ├── types/
│   │   ├── team.ts
│   │   ├── question.ts
│   │   ├── round.ts
│   │   ├── leaderboard.ts
│   │   └── demo.ts
│   ├── data/
│   │   ├── teams.ts
│   │   ├── round1Questions.ts
│   │   ├── round2Questions.ts
│   │   ├── round3Questions.ts
│   │   └── scenarios.ts
│   ├── config/demoRules.ts
│   ├── logic/
│   │   ├── grading.ts
│   │   ├── scoring.ts
│   │   ├── ranking.ts
│   │   ├── progression.ts
│   │   ├── timer.ts
│   │   └── buzzer.ts
│   ├── state/
│   │   ├── DemoProvider.tsx
│   │   └── demoReducer.ts
│   ├── hooks/
│   │   ├── useDemo.ts
│   │   ├── useTimer.ts
│   │   └── useQuiz.ts
│   └── lib/
│       ├── storage.ts
│       └── utils.ts
├── package.json
├── tsconfig.json
├── next.config.ts
├── components.json
└── README.md
```

## Separation of responsibilities

| Layer | Responsibility |
|---|---|
| Pages | Assemble screens and navigation; delegate rules to logic and hooks |
| Components | Render reusable controls from props and emit user actions |
| Types | Define shared data contracts without sample values |
| Data | Supply mock teams, questions and demonstration scenarios |
| Configuration | Hold durations, attempt limits and provisional rule choices |
| Logic | Pure calculations for grading, scoring, ranking and progression |
| State | Maintain one shared simulation across participant and host screens |
| Hooks | Connect React components to state and timer lifecycle |
| Storage | Optionally restore browser progress and clear it on demo reset |

Flow: user action -> shared state/reducer -> rule functions -> updated state -> screen.

## Data types

- Team: ID, name, demo code, status.
- Question: ID, round, prompt, type, domain, optional image/code, points. Use a discriminated union for MCQ, text, word-grid, find-error and matching payloads.
- AnswerAttempt: team ID, question ID, submitted value, correctness, attempt number, demo timestamp.
- RoundState: idle/running/paused/completed status, remaining time and team progress.
- TeamProgress: selected answers, cleared question IDs, attempts, score and completion time.
- BuzzerEntry: team ID, queue order and demo timestamp.
- LeaderboardRow: team ID, per-round scores, total, rank and qualification status; derive from state rather than maintaining conflicting score copies.
- DemoState: selected team, active round, team progress, buzzer queue, current slide and active scenario.

## Pages and behavior

| Route | Purpose |
|---|---|
| / | Welcome, three-round overview and demo role selection |
| /team-login | Mock code entry and validation |
| /waiting-room | Team identity, instructions and start status |
| /round-1 | 30 MCQs, navigation, timer and submission |
| /round-1/results | Score breakdown, time, rank and top-12 qualification |
| /round-2 | 20 sequential puzzles, attempts, feedback and progress |
| /round-2/leaderboard | Mock progress, completion order and six qualifying slots |
| /round-3 | Question/clue display and simulated buzzer |
| /round-3/host | Slides, queue, answer decisions and scoring |
| /admin | Teams, round controls, leaderboard and mock CSV export |
| /leaderboard | Per-round scores, cumulative demo total and final ranking |
| /rules | Competition rules and clearly marked provisional choices |

## Control logic

- Round 1: +4 correct, -1 wrong, 0 unanswered; speed breaks score ties. Show results after submission. Tab-switch behavior is a warning simulation, not enforced browser security.
- Round 2: +10 per cleared question, maximum 200. Unlock only the next question after a correct answer. Normalize text case and spacing and accept configured aliases.
- Qualification: first six completed teams; if fewer finish, fill remaining slots by score then earliest last-clear time. Keep eligibility after failed attempts configurable until agreed.
- Timer: use a stored deadline and pause accounting to avoid accumulating interval drift. This remains a browser simulation.
- Buzzer: open/close/reset queue, prevent duplicate entries, simulate other teams, and let the host judge answers. Do not claim real multi-device synchronization.
- Scores: prevent duplicate awards. Derive leaderboards from the same score state used by quiz screens.
- Add demo shortcuts for correct answer, wrong answer, timeout, qualification and reset so faculty can see the flow quickly.

## Pending decisions

Round duration, two-attempt limit, consequences of two failures, wrong-attempt penalties, cooldown, final score formula and buzzer scoring are not approved competition rules. Keep illustrative settings in demoRules.ts and label them as demo assumptions. Cumulative scoring can be demonstrated while its final formula remains pending.

## Implementation order

1. Inspect the existing workspace and preserve its files.
2. Scaffold only missing project setup and placeholder routes.
3. Define types, mock data and configurable demo rules.
4. Build pure control logic, shared state and reusable components.
5. Implement participant screens, admin controls and host screens.
6. Add responsive styles, keyboard access and demo reset controls.
7. Verify scoring, sequential unlocks, timer pause/expiry and duplicate buzzer prevention.
8. Run the production build and document local startup.
9. Prepare GitHub/Vercel deployment instructions and verify the shareable page after deployment.

The frontend prototype exposes its mock answers and cannot enforce a real competition. A later backend must own authoritative grading, time, access and shared live state.
