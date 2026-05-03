---
description: Run Stage 01 (Idea Validation) on the current run
---

You are running Stage 01 — Idea Validation.

1. Find the most recent run folder under `workspaces/linkedin-post/runs/`. If `$ARGUMENTS` is provided, treat it as the run ID and use that folder instead. If no run folder exists, stop and tell the user to run `/new-run` first.
2. Read `workspaces/linkedin-post/stages/01-idea-validation/CONTEXT.md` and follow it precisely. That file is your authoritative spec.
3. Load **only** the files listed in its "Loads" section — do not pull other context.
4. Produce `runs/<id>/01-sharpened.md` per the contract in CONTEXT.md.
5. If the idea fails validation (no pillar fit, duplicate, etc.), do not write `01-sharpened.md`. Instead move `00-source-idea.md` to `archive/killed-ideas/<run-id>.md` with a `Why killed:` line, update `_meta.md` status to `killed`, and tell the user.
6. On success, tell the user the chosen pillar and recommended structural pattern, then say: "Review `01-sharpened.md`. When ready, run /research."
