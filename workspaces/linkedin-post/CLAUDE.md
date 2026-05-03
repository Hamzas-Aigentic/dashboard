# LinkedIn Post Pipeline — Workspace Router (L1)

Turns one idea in `inbox/idea.md` into one shippable post in `outbox/`, via 4 stages. Each idea is one folder under `runs/`.

## How a run works

```
1. /new-run          → creates runs/YYYY-MM-DD-<slug>/00-source-idea.md
2. /validate-idea    → Stage 01 → runs/<id>/01-sharpened.md
3. /research         → Stage 02 → runs/<id>/02-research.md
4. /outline          → Stage 03 → runs/<id>/03-outline.md
5. /draft            → Stage 04 → runs/<id>/04-draft.md  (also copied to outbox/)
```

You approve at every step. Bad output = weak context, edit `_context/*.md`.

## Load table

Which context files each stage pulls in. **Stages must follow this — don't load files not on their row.**

| Stage | Loads from `_context/` | Loads from current run | Loads from inbox |
|---|---|---|---|
| 01 Idea Validation | `voice-and-angle.md`, `topical-pillars.md`, `phrases-to-avoid.md`, `post-history.md` | `00-source-idea.md` | — |
| 02 Research | `source-material.md` | `01-sharpened.md` | `notes.md` |
| 03 Outline | `voice-and-angle.md` | `01-sharpened.md`, `02-research.md` | — |
| 04 Draft | `voice-and-angle.md`, `phrases-to-avoid.md`, `good-examples.md`, `bad-examples.md` | `03-outline.md` | — |

Each stage has its own `CONTEXT.md` in `stages/0N-*/` that restates its row plus its contract and failure conditions.

## Folder map

```
linkedin-post/
├── CLAUDE.md                      # this file
├── _context/                      # shared knowledge
│   ├── voice-and-angle.md
│   ├── phrases-to-avoid.md        # edit this constantly
│   ├── topical-pillars.md
│   ├── audience.md
│   ├── good-examples.md           # placeholder — fill with real posts
│   ├── bad-examples.md            # placeholder — fill with AI slop
│   ├── post-history.md            # log of shipped posts (Stage 01 reads)
│   └── source-material.md
├── stages/
│   ├── 01-idea-validation/CONTEXT.md
│   ├── 02-research/CONTEXT.md
│   ├── 03-outline/CONTEXT.md
│   └── 04-draft/CONTEXT.md
├── runs/                          # one folder per idea
├── inbox/
│   ├── idea.md                    # drop new ideas here
│   └── notes.md                   # running fresh-context notes
├── outbox/                        # final drafts
└── archive/
    ├── killed-ideas/              # rejected at Stage 01
    └── shipped/                   # run folders moved here after posting
```

## Operating rules

1. **One idea per run folder.** Never run two ideas in the same folder.
2. **Stages read, runs hold.** Stage `CONTEXT.md` files describe what to do. Output artifacts live in `runs/<id>/`, never in `stages/`.
3. **Human in the loop.** Hamza approves every stage output before moving on.
4. **Killed ≠ deleted.** If Stage 01 rejects an idea, move `00-source-idea.md` to `archive/killed-ideas/` with a `Why killed:` line. Don't just delete.
5. **Shipped runs migrate.** Once a post is live on LinkedIn, append a one-liner to `_context/post-history.md` and move `runs/<id>/` → `archive/shipped/<id>/`.
