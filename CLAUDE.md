# CLAUDE.md

- Storefront: `src/`, Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS 4, runs locally with `npm run dev` (port 3000). Not deployed.
- Backend: none yet. Catalogue reads go through `src/lib/catalog` (mock data in `src/data/mock`), writes through `src/services`, switchable with `NEXT_PUBLIC_DATA_SOURCE` / `NEXT_PUBLIC_API_URL`.
- Docs: plan and phases in `../PLAN.md`, design rules in `DESIGN.md`, Next.js 16 API notes in `AGENTS.md`. No deploy doc yet.

## Frontend work: mandatory
Before creating, changing or refactoring any UI, read and follow DESIGN.md. Search the design system first, reuse, then add a variant, then extend props, and create a new reusable component only when justified (document why). Keep one-off UI local. Use tokens; never bypass the system without a stated reason. If a requirement conflicts with the system, explain the conflict and propose the smallest change before building.

## Working rules
- Commit directly on the main branch (named `master` in this repo); no feature branches unless I ask.
- Never deploy to production unless I say so. I test locally first.
- Verify with code: `npm run lint && npm run typecheck && npm run build`, and report the results. There is no test runner yet. I judge the look myself.
- When I give a visual reference, copy its geometry exactly, add nothing I didn't ask for, and compare before saying it matches.
- Audits go first: fix every finding in code before starting new UI work.
- Counts and stats in UI copy come from the API (today: the `src/lib/catalog` getters), never hardcoded.
