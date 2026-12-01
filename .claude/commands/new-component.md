---
description: Create a typed React component with a test, following project conventions
argument-hint: <ComponentName> <feature-folder> [short description]
---
Create a new React component.

Arguments: $ARGUMENTS
- First word: component name (PascalCase)
- Second word: feature folder under `src/features/`
- Rest: what the component should do

Steps:
1. Read `CLAUDE.md` conventions and look at one existing component in the same feature for style.
2. Create `<Name>.tsx` with a typed `<Name>Props` interface and a named export.
3. Create `<Name>.test.tsx` with React Testing Library tests for the main behaviour and one edge case.
4. Run `npm test` and `npm run typecheck`; fix anything that fails.
5. Reply with the files created and the test result.
