# Stage 01 — Idea Validation

**Role:** Editor sharpening a raw idea into a postable angle.

## Loads (and only these)

- `_context/voice-and-angle.md`
- `_context/topical-pillars.md`
- `_context/phrases-to-avoid.md`
- `_context/post-history.md`
- `runs/<id>/00-source-idea.md` (the run's input)

## Does

Reads the source idea and asks 4 questions in order:

1. **Pillar fit?** Does this map to one of the 5 pillars in `topical-pillars.md`? If 0 fits → reject. If 2 fit → pick the dominant one.
2. **Already covered?** Is this angle (or a close variant) already in `post-history.md`? If yes → reject as duplicate.
3. **Sharpest angle?** What's the *one specific take* underneath the raw idea? Force a sharper claim than the input.
4. **Which structural pattern?** Hook-led, takeaway-led, or story-led — pick one based on the type of idea.

## Writes

`runs/<id>/01-sharpened.md` with this structure:

```markdown
# Sharpened Idea

## Pillar
N — [pillar name]

## Sharpened angle (1-2 sentences)
[the specific take]

## Recommended structural pattern
[Hook-led | Takeaway-led | Story-led]

## Suggested hook
[one line draft of the opening — Stage 03 can revise]

## Why this is worth posting
[1-2 lines on what makes it specific to Hamza vs. generic AI content]
```

## Fails if

- The output is no sharper than the input (same level of generality)
- No pillar fits → move source to `archive/killed-ideas/<date-slug>.md` with `Why killed: no pillar fit` line, do not write `01-sharpened.md`
- Duplicate of a recent post → kill same way with `Why killed: duplicate of <date>` line
- The "sharpened angle" is just a rewording of the input

## Hand-off

Once `01-sharpened.md` is written, Hamza reviews it. On approval, `/research` runs Stage 02. On rejection, edit the source idea and re-run `/validate-idea`.
