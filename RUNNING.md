# TechQuiz prototype

Overall and Round 2 standings (`/leaderboard` and `/round-2/leaderboard`) also require organizer login. Participant result screens show only the selected team's row. The demo auth provider lives in the shared layout so login and logout use the same session state across navigation.

Organizer demo login is at `/admin/login` or `/host/login`. Use username `admin` or `host` and password `techquiz-demo`. Both fake accounts share organizer privileges. The demo gate covers `/admin`, `/admin/*`, `/host`, `/host/*`, and `/round-3/host`. Login pages remain accessible. Presenter shortcuts and demo reset require the organizer session. Logout clears the session in this tab. This client-side session is a demonstration and does not provide production authentication.

Run `npm install`, then `npm run dev`. Open http://localhost:3000. Use code **TQ01** for Byte Force or TQ02–TQ16 for another sample team.

`npm run build` creates the production build. `npm start` serves it. `npm run check` checks TypeScript.

The homepage links to team entry, rules, standings, organizer dashboard and host view. Presenter shortcuts on internal screens demonstrate qualification, successful/failed puzzles, completion and timeout. Reset demo restores the original fixtures. Progress persists in browser local storage.

The application uses Next.js App Router, TypeScript, Tailwind CSS, a shadcn-style Radix/CVA Button component, and Lucide icons. Shared state is in `src/state`, quiz content in `src/data`, scoring in `src/logic`, and provisional settings in `src/config/demoRules.ts`. Route rendering lives in `src/components/Experience.tsx`, served by the App Router catch-all page, including aliases for both route conventions in the supplied documents.

This is a local frontend simulation. Timers, entry codes, scores and buzzer ordering are browser state. Demo assumptions are 15-minute rounds, two attempts per puzzle, a three-second cooldown, no puzzle penalty, +10/−5 buzzer scoring and cumulative final totals. These are configurable prototype choices pending competition approval.

To deploy when ready, push this project to your GitHub repository, import it into Vercel with the Next.js preset, and use the default build command. No environment variables are required. Verify the public link on desktop and mobile before sharing. Deployment has not been performed.
