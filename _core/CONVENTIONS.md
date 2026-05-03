# ICM Conventions Reference

Short reference for how this repo is organized. Read once, then trust it.

## Layer model

- **L0 — Root router** (`/CLAUDE.md`): names the workspaces. Doesn't do work.
- **L1 — Workspace router** (`workspaces/*/CLAUDE.md`): owns a domain (e.g. LinkedIn posts). Has a **load table** that says which `_context/` files apply when.
- **L2 — Stage router** (`workspaces/*/stages/*/CONTEXT.md`): owns one step in a pipeline. Lists the exact context files it loads, the contract (input → output), and failure conditions.

A request flows: L0 → L1 → L2 → produce artifact.

## Folder roles

| Folder | Role |
|---|---|
| `_context/` | Shared knowledge for the workspace (voice, pillars, examples). Read by stages. |
| `stages/` | Pipeline logic. Each stage has a `CONTEXT.md` sub-router. **Stages don't own outputs.** |
| `runs/<date-slug>/` | One folder per idea. All stage outputs for that idea live here together. |
| `inbox/` | Where raw input lands (`idea.md`, `notes.md`). |
| `outbox/` | Final shippable drafts (mirror of `runs/<id>/04-draft.md`). |
| `archive/killed-ideas/` | Ideas rejected at Stage 01. Audit trail for what fails. |
| `archive/shipped/` | Run folders moved here once posted. |

## Naming

- Run folders: `YYYY-MM-DD-<short-slug>` — e.g. `2026-05-03-shipping-vs-demos`
- Stage outputs inside a run: `0N-<stage-name>.md` — e.g. `01-sharpened.md`, `02-research.md`
- Context files: lowercase-kebab — e.g. `voice-and-angle.md`

## Two rules that matter

1. **Iterate context, not pipeline.** If output sucks, fix `_context/*.md` — don't rewrite stage logic.
2. **Stages read; runs hold.** A stage `CONTEXT.md` says what to read and what to produce. The artifact lives in `runs/<id>/`, never inside `stages/`.
