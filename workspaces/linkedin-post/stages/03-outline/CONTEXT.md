# Stage 03 — Outline

**Role:** Structural editor.

## Loads (and only these)

- `_context/voice-and-angle.md`
- `runs/<id>/01-sharpened.md`
- `runs/<id>/02-research.md`

## Does

1. **Lock the structural pattern** picked at Stage 01 (or override with a brief justification if a better one emerged after research).
2. **Lay out the post in bullets** following that pattern. Each bullet ≈ 1-2 sentences in the final draft.
3. **Draft the engagement question** for the end. Must invite a *specific* answer — not "what do you think?" / "agree?" / "thoughts?" (see `phrases-to-avoid.md`).
4. **Sanity-check word budget.** Bullets should clearly support 150-300 words — not 80, not 500.

## Writes

`runs/<id>/03-outline.md` with this structure:

```markdown
# Outline

## Pattern
[Hook-led | Takeaway-led | Story-led]

## Hook (line 1)
[the actual opening line — Stage 04 can polish, but the move should be clear]

## Body (bullets)
- [beat 1 — context or first turn]
- [beat 2 — pivot / specific / insight]
- [beat 3 — payoff / takeaway]
(more beats only if structure needs them)

## Engagement question
[one specific question that invites a real answer, not a cliché]

## Word budget check
Estimated draft length: ~XXX words. Within 150-300 ✅
```

## Fails if

- Hook is generic or could open any LinkedIn post
- Engagement question is "what do you think?" / "thoughts?" / "agree?" or any close variant
- Outline is too thin to hit 150 words, or too dense to land under 300
- Bullets restate the sharpened angle instead of advancing it

## Hand-off

Hamza reviews. On approval, `/draft` runs Stage 04.
