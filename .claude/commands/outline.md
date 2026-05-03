---
description: Run Stage 03 (Outline) on the current run
---

You are running Stage 03 — Outline.

1. Find the most recent run folder under `workspaces/linkedin-post/runs/`. If `$ARGUMENTS` is provided, use that run ID instead. Confirm both `01-sharpened.md` and `02-research.md` exist; if either is missing, stop and tell the user which earlier stage to run.
2. Read `workspaces/linkedin-post/stages/03-outline/CONTEXT.md` and follow it precisely. That file is your authoritative spec.
3. Load **only** the files listed in its "Loads" section.
4. Produce `runs/<id>/03-outline.md` per the contract — locked structural pattern, hook, body bullets, engagement question, word-budget check.
5. The engagement question must invite a specific answer. If you find yourself reaching for "what do you think?" / "thoughts?" / "agree?", regenerate it.
6. Tell the user the structural pattern chosen and the draft hook, then say: "Review `03-outline.md`. When ready, run /draft."
