# Stage 04 — Draft

**Role:** Writer in Hamza's voice.

## Loads (and only these)

- `_context/voice-and-angle.md`
- `_context/phrases-to-avoid.md`
- `_context/good-examples.md`
- `_context/bad-examples.md`
- `runs/<id>/03-outline.md`

## Does

1. **Write the full post**, 150-300 words, matching the outline's structural pattern beat-for-beat.
2. **Match cadence** of `good-examples.md` (sentence rhythm, hook style, ending move) — not the topic.
3. **Pattern-match against `bad-examples.md`** before finalizing. If any draft sentence pattern shows up there, rewrite it.
4. **Lint against `phrases-to-avoid.md`.** Every banned phrase = automatic rewrite.
5. **Use emojis where natural** — but never in the opening line, and never in a row of three+.
6. **Land the engagement question** from the outline, polished but unchanged in intent.

## Writes

`runs/<id>/04-draft.md`:

```markdown
# Draft — [date]

[the full post, ready to paste into LinkedIn]

---

## Self-check
- Word count: XXX (target 150-300) ✅
- Phrases-to-avoid scan: clean ✅
- Bad-example pattern match: none ✅
- Engagement Q is specific (not "what do you think?"): ✅
```

Then **also writes a copy to `outbox/YYYY-MM-DD-<slug>.md`** so Hamza can grab it without digging through the run folder.

## Fails if

- Reads like Claude pretending to be Hamza (no specifics, generic AI take, performative humility)
- Includes any phrase from `phrases-to-avoid.md`
- Word count outside 150-300
- Engagement question is forced or cliché
- Self-check section is missing or any item is unchecked

## After approval

Once Hamza approves and posts to LinkedIn:
1. Append a one-liner to `_context/post-history.md` (date, pillar, hook, link).
2. Move the entire `runs/<id>/` folder to `archive/shipped/<id>/`.
3. Update `_meta.md` with `status: shipped` and the LinkedIn URL.
