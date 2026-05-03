---
description: Run Stage 02 (Research) on the current run
---

You are running Stage 02 — Research.

1. Find the most recent run folder under `workspaces/linkedin-post/runs/`. If `$ARGUMENTS` is provided, use that run ID instead. Confirm `01-sharpened.md` exists in it; if not, stop and tell the user to run `/validate-idea` first.
2. Read `workspaces/linkedin-post/stages/02-research/CONTEXT.md` and follow it precisely. That file is your authoritative spec.
3. Load **only** the files listed in its "Loads" section.
4. Decide first whether research is even needed (per the CONTEXT.md decision rule). If not, write the one-line passthrough version of `02-research.md` and stop.
5. If research is needed, produce `runs/<id>/02-research.md` per the contract — using only real specifics from `inbox/notes.md` and sources listed in `source-material.md`. Do not fabricate stats or quotes.
6. Tell the user a one-line summary of what was found (or "no research needed"), then say: "Review `02-research.md`. When ready, run /outline."
