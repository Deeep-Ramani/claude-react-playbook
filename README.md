# Claude React Playbook

A small React 19 + TypeScript expense tracker set up as a **reference for using Claude Code on React projects**.

Built for the 2026 goal **"Mastering Claude for React: Core Tool Capabilities & Implementation"**.

| Capability | Where |
|---|---|
| Project memory | [`CLAUDE.md`](CLAUDE.md) |
| Permissions + hooks (protect secrets, auto-format) | [`.claude/settings.json`](.claude/settings.json), [`.claude/hooks/`](.claude/hooks) |
| Custom slash commands | [`.claude/commands/`](.claude/commands) – `/new-component`, `/review`, `/test-it` |
| Subagents | [`.claude/agents/`](.claude/agents) – `react-reviewer`, `test-writer` |
| Skill | [`.claude/skills/react-component/`](.claude/skills/react-component/SKILL.md) |
| MCP servers | [`.mcp.json`](.mcp.json) – Playwright + [react-dev-mcp-server](https://github.com/Deeep-Ramani/react-dev-mcp-server) |

Full guide: [docs/claude-code-for-react.md](docs/claude-code-for-react.md)

## Run
```bash
npm install
npm run dev
npm test          # 20 tests
npm run typecheck
```
