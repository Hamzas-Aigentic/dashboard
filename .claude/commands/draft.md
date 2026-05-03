---
description: Run Stage 04 (Draft) on the current run
---

You are running Stage 04 — Draft.

1. Find the most recent run folder under `workspaces/linkedin-post/runs/`. If `$ARGUMENTS` is provided, use that run ID instead. Confirm `03-outline.md` exists; if not, stop and tell the user to run `/outline` first.
2. Read `workspaces/linkedin-post/stages/04-draft/CONTEXT.md` and follow it precisely. That file is your authoritative spec.
3. Load **only** the files listed in its "Loads" section.
4. Write the full 150-300 word post in Hamza's voice, following the outline's structural pattern beat-for-beat.
5. **Lint pass** before finalizing:
   - Scan against `phrases-to-avoid.md` — any hit = automatic rewrite
   - Pattern-match against `bad-examples.md` — any cadence hit = automatic rewrite
   - Word count: 150-300 strict
   - Engagement question must be specific (not "what do you think?")
6. Produce `runs/<id>/04-draft.md` with the post + the self-check section per the contract.
7. **Also write a copy** to `outbox/<run-id>.md` (same content, no self-check section — just the postable text).
8. Tell the user the draft is ready, paste the post text into your reply for quick review, and say: "Review `04-draft.md`. When ready to ship, paste to LinkedIn — then I can update `post-history.md` and move the run to `archive/shipped/`."
