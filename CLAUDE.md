# Expense Tracker – project memory for Claude Code

## Stack
React 19, TypeScript (strict), Vite, Vitest + React Testing Library, Prettier.

## Commands
- `npm run dev` – dev server
- `npm test` – run all tests (must pass before you say a task is done)
- `npm run typecheck` – TypeScript check
- `npm run build` – production build

## Project structure
- `src/features/<feature>/` – one folder per feature: components, hooks, pure logic, tests side by side
- `src/features/expenses/expenses.logic.ts` – pure functions (no React); unit-test these first
- `src/components/` – shared, presentational components only

## Conventions
- Function components with named exports; props typed as `<Name>Props`.
- Business rules live in pure functions, not inside components.
- Money is stored as integer **cents**; format only at the edge with `formatMoney`.
- Tests use React Testing Library queries by role/label, never by class name.
- Accessible by default: labelled inputs, buttons for actions, `role="alert"` for errors.

## Working agreement
- For anything larger than a small fix: propose a short plan first, then implement.
- After editing code, run `npm test` and `npm run typecheck` and report the result.
- Never edit `.env*` files or `package-lock.json` by hand (a hook blocks this).
- Use the `react-reviewer` subagent before saying a feature is complete.
