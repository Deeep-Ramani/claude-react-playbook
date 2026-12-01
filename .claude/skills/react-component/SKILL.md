---
name: react-component
description: Project conventions for building React components in this repo (props typing, folder layout, money handling, accessibility and tests). Use whenever creating or refactoring a component.
---
# Building a component in this repo

1. Location: `src/features/<feature>/<Name>.tsx`; shared presentational pieces go in `src/components/`.
2. Shape:
   ```tsx
   export interface NameProps { /* typed props */ }
   export function Name({ ... }: NameProps) { ... }
   ```
3. Keep rules in `<feature>.logic.ts` as pure functions; the component only wires state and UI.
4. Money: integer cents in state; display with `formatMoney(cents)`.
5. Accessibility: every input has a `<label>`; errors use `role="alert"`; actions are `<button>`s.
6. Tests next to the file (`<Name>.test.tsx`) using RTL role/label queries and `userEvent`.
7. Run `npm test` and `npm run typecheck` before finishing.
