# Personal Dashboard

Hamza's personal command center, built on ICM (Interpretable Context Methodology).

Currently scoped to the **LinkedIn post pipeline** — a 4-stage flow that turns raw ideas into shippable LinkedIn posts in your voice, with you in the loop on every draft.

## Quick start

```
/new-run         # creates runs/<today>-<slug>/ from inbox/idea.md
/validate-idea   # Stage 01 — sharpens the idea, picks a pillar
/research        # Stage 02 — pulls supporting examples (skips if none needed)
/outline         # Stage 03 — picks structural pattern, drafts engagement Q
/draft           # Stage 04 — writes the 150-300 word post in your voice
```

Final draft lands in `workspaces/linkedin-post/outbox/` and the full run history stays in `runs/<id>/` for audit.

## Layout

- `workspaces/linkedin-post/` — the active workspace (start here)
- `_core/CONVENTIONS.md` — ICM conventions reference
- `.claude/commands/` — slash commands for each stage

## Philosophy

Iterate the **context files**, not the pipeline. Bad output = weak context, not bad logic.
