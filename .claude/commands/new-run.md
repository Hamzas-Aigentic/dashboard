---
description: Start a new LinkedIn post run from inbox/idea.md
---

You are starting a new LinkedIn post run.

1. Read `workspaces/linkedin-post/inbox/idea.md`. If it's empty (or only the placeholder), stop and tell the user to drop an idea in first.
2. Generate a run ID: `YYYY-MM-DD-<short-slug>` where the slug is 2-4 lowercase hyphenated words derived from the idea (e.g. `2026-05-03-shipping-vs-demos`). Use today's date.
3. Create the run folder: `workspaces/linkedin-post/runs/<run-id>/`.
4. Copy the contents of `inbox/idea.md` into `runs/<run-id>/00-source-idea.md`.
5. Create `runs/<run-id>/_meta.md` with this content:
   ```
   # Run Meta
   - run_id: <run-id>
   - created: <today's date>
   - status: drafting
   - pillar: TBD (set at Stage 01)
   - posted_url: —
   ```
6. Tell the user the run ID and what to do next: "Run /validate-idea to start Stage 01."

Do not proceed to Stage 01 yourself — Hamza approves each stage transition.
