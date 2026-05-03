# Stage 02 — Research

**Role:** Researcher / fact-checker.

## Loads (and only these)

- `_context/source-material.md`
- `runs/<id>/01-sharpened.md`
- `inbox/notes.md`

## Does

1. **Decide if research is needed.** Many takes are pure observation. If the sharpened angle stands on its own without specific facts/examples, **skip research**.
2. **If skipping:** write a one-line passthrough (see "Writes" below) and end.
3. **If needed:** find 1-2 supporting examples or specifics from `inbox/notes.md` or other sources listed in `source-material.md`. Validate any specific claims in the sharpened angle.

## Writes

**If no research needed:**

```markdown
# Research

No research needed. The angle stands on its own observation; Stage 03 can proceed.
```

**If research was done:**

```markdown
# Research

## Verified claims
- [claim from 01-sharpened.md] — verified via [source]
- [claim] — verified via [source]

## Supporting examples
1. [specific example from real work — what happened, when, what came of it]
2. [optional second example]

## Open questions / risks
- [anything Hamza should validate before drafting]
```

Always writes to `runs/<id>/02-research.md`.

## Fails if

- Stats fabricated (e.g. "75% of teams using AI" with no source)
- Quotes hallucinated or paraphrased without attribution
- "Supporting example" is generic rather than from Hamza's actual work
- Industry stats pulled from training data instead of real notes — see anti-pattern in `source-material.md`

## Hand-off

Hamza reviews. On approval, `/outline` runs Stage 03.
