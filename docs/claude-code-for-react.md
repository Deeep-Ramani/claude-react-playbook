# Mastering Claude for React: core tool capabilities and implementation

This repo is a working reference for using Claude Code on a React project. Every capability below is configured in the repo and can be tried directly.

## 1. Project memory: `CLAUDE.md`
Loaded automatically at the start of every session. It holds what Claude cannot infer quickly: commands, folder layout, conventions (money in integer cents, RTL queries by role) and the working agreement (plan first, run tests, use the reviewer).
- Keep it short and specific; update it when a convention changes.
- `/memory` opens it; `#` at the start of a message adds a note to memory.

## 2. Settings and permissions: `.claude/settings.json`
- `allow`: test, typecheck, build and Prettier run without asking each time.
- `deny`: `.env` files cannot be read.
- Shared in git so the whole team gets the same guard-rails; personal overrides go in `.claude/settings.local.json` (git-ignored).

## 3. Hooks: deterministic automation
| Hook | Script | What it does |
|---|---|---|
| `PreToolUse` on Edit/Write | `.claude/hooks/protect-files.sh` | Blocks edits to `.env*` and `package-lock.json` (exit code 2 sends the reason back to Claude) |
| `PostToolUse` on Edit/Write | `.claude/hooks/format-file.sh` | Runs Prettier on the file Claude just changed |

Hooks run every time, unlike instructions in a prompt, so they are the right place for rules that must never be skipped.

## 4. Custom slash commands: `.claude/commands/`
| Command | Use |
|---|---|
| `/new-component BudgetBar expenses shows spend vs budget` | Creates a typed component + test following the conventions, then runs tests |
| `/review` | Collects the diff and asks the `react-reviewer` subagent for findings |
| `/test-it src/features/expenses/ExpenseForm.tsx` | Writes missing tests with the `test-writer` subagent |

## 5. Subagents: `.claude/agents/`
- `react-reviewer` – read-only tools; checks hooks usage, typing, accessibility and tests.
- `test-writer` – can edit files but never production code; writes RTL/Vitest tests.

Subagents run in their own context window, so a long review does not fill the main conversation.

## 6. Skills: `.claude/skills/react-component/SKILL.md`
A skill is loaded only when relevant (based on its description), so detailed conventions don't cost context on every request. This one describes how components are structured, typed, tested and made accessible here.

## 7. MCP servers: `.mcp.json`
- `playwright` – lets Claude open the running app and check UI changes in a real browser.
- `react-dev` – my own MCP server ([react-dev-mcp-server](https://github.com/Deeep-Ramani/react-dev-mcp-server)): list components, scaffold components, read guidelines.

## 8. Everyday techniques for React work
- **Plan mode** (Shift+Tab) for multi-file features: review the plan before any edit.
- **Context management**: `/clear` between unrelated tasks, `/compact` on long sessions, reference files with `@path` instead of pasting code.
- **Test-first loop**: ask for failing tests from the requirement, then the implementation, then run `npm test`.
- **Screenshots/design**: paste a design screenshot and ask for the component; verify with the Playwright MCP.
- **Review before PR**: `/review`, fix findings, rerun tests.

## Example: how the expense tracker is structured
- `expenses.logic.ts` – pure functions: `parseAmount` (string → cents), `validateDraft`, `totalsByCategory`, `formatMoney`
- `ExpenseForm`, `CategoryTotals`, `ExpenseTracker` – UI only
- 20 tests: 16 unit tests on the logic, 4 RTL behaviour tests on the tracker (2 test files)

## References
Training sessions in *React + Full Stack / Training Session*: "Getting Started with Claude Code" (Bhumi Lodhari), "Micro-session: Claude Code" (Team Jay), "Let's Build Claude Code Plugin", "Claude Code Context Management & Effective Usage" (Khushal Batham).
