# Personal Dashboard — Root Router (L0)

This repo is an ICM (Interpretable Context Methodology) workspace for Hamza's personal command center. Right now it contains one active workspace: **LinkedIn post pipeline**.

## Active workspaces

| Workspace | Path | Purpose |
|---|---|---|
| LinkedIn post pipeline | `workspaces/linkedin-post/` | 4-stage pipeline (idea → research → outline → draft) for personal LinkedIn posts |
| Dashboard UI | `apps/dashboard/` | Next.js app for editing context files + capturing ideas. Local-only (`npm run dev`). |

## How to use this repo

1. **Always start at the workspace router**, not here. Open `workspaces/linkedin-post/CLAUDE.md` and follow its load table.
2. **Slash commands** in `.claude/commands/` invoke each pipeline stage. Run `/new-run` to start an idea, then `/validate-idea` → `/research` → `/outline` → `/draft`.
3. **One idea = one folder** under `workspaces/linkedin-post/runs/<date-slug>/`. All 4 stage outputs live together there.
4. **Conventions** live in `_core/CONVENTIONS.md` — read once, then trust the structure.

## What this is NOT

- Not a place to dump notes — those go in `workspaces/linkedin-post/inbox/notes.md`
- Not a code project — there's no app to run. The "runtime" is Claude Code following the routers.
