# Dashboard

Local dev tool for the `Linkedin_generator` ICM pipeline. Two surfaces:

- **`/`** — Idea Board. Today's auto-generated ideas + custom-input form. Submitting writes to `inbox/idea.md`, commits, and (optionally) fires the pipeline routine.
- **`/admin`** — Context Hub. Edit any `_context/*.md`, stage `CONTEXT.md`, slash command, or router file. Each save = one commit to `main`.

Stack: Next.js 16 (App Router) + Tailwind v4 + shadcn/ui + @octokit/rest. Local-only — no auth, no deploy.

---

## Setup (one time)

### 1. Install dependencies

```bash
cd apps/dashboard
npm install
```

### 2. Create a fine-grained GitHub PAT

- Go to https://github.com/settings/personal-access-tokens/new
- Repository access → Only select repositories → `Hamzas-Aigentic/Linkedin_generator`
- Permissions:
  - **Contents: Read and write**
  - **Metadata: Read-only** (auto-included)
- Set expiration to whatever feels right (90 days is reasonable)
- Copy the token

### 3. Create `.env.local`

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in:

| Variable | What | Required? |
|---|---|---|
| `GITHUB_TOKEN` | Fine-grained PAT from step 2 | Yes — admin won't work without it |
| `GITHUB_OWNER` | `Hamzas-Aigentic` | Yes (default in example) |
| `GITHUB_REPO` | `Linkedin_generator` | Yes (default in example) |
| `GITHUB_BRANCH` | `main` | Yes (default in example) |
| `ROUTINE_PIPELINE_URL` | LinkedIn pipeline routine's API endpoint URL | Optional — without it, idea submissions still commit but won't auto-fire the pipeline |
| `ROUTINE_PIPELINE_TOKEN` | LinkedIn pipeline routine's bearer token | Required if `ROUTINE_PIPELINE_URL` is set |
| `GIT_AUTHOR_NAME` | Display name for dashboard commits | Default: `Dashboard (Hamza)` |
| `GIT_AUTHOR_EMAIL` | Email for dashboard commits | Default: GitHub noreply for `Hamzas-Aigentic` |

### 4. Run

```bash
npm run dev
```

Open http://localhost:3000.

---

## How to use

### Edit context files (`/admin`)

1. Pick a file in the left sidebar
2. Edit in the editor. Toggle to "Preview" to see rendered Markdown
3. Set a commit message (defaults to `Update <filename>`)
4. Click "Save & commit"
5. The toast shows the commit SHA and links to it on GitHub

The next time the LinkedIn pipeline routine runs, it'll pull your changes automatically.

### Capture an idea (`/`)

**Option A — pick a generated idea.** Click "Send to pipeline" on any morning-ideas card.

**Option B — write your own.** Type into the textarea and hit "Send to pipeline →".

Either way:
- Your idea is written to `workspaces/linkedin-post/inbox/idea.md`
- A commit lands on `main`
- If `ROUTINE_PIPELINE_URL` is set, the pipeline routine fires automatically

---

## Phase D — set up the Morning Idea Generator routine

The Idea Board's "5 cards" are populated by a separate Claude Routine that runs daily and writes to `workspaces/linkedin-post/morning-ideas/<today>.json`. Here's how to set it up.

### In the Claude Routines UI

| Field | Value |
|---|---|
| **Name** | `Morning ideas — daily 7am` |
| **Repository** | `Hamzas-Aigentic/Linkedin_generator` |
| **Model** | `Claude Sonnet 4.6` (cheaper than Opus; ideation doesn't need the bigger model) |
| **Trigger** | `Schedule` — daily at 7:00 AM your timezone |
| **Connectors** | None |
| **Permissions** | Repo write enabled |

### Environment variables (set in the routine UI, NOT in instructions)

- `NEWS_API_KEY` — your fresh NewsAPI key from https://newsapi.org/account

### Instructions (paste this block)

```
You are generating 5 LinkedIn post ideas for today.

Step 1 — pull recent AI/Anthropic news (NewsAPI):
  Run: curl -s "https://newsapi.org/v2/everything?q=Anthropic%20OR%20%22Claude%20AI%22%20OR%20%22AI%20agents%22&from=$(date -u -v-2d +%Y-%m-%d)&sortBy=publishedAt&pageSize=15&language=en&apiKey=$NEWS_API_KEY"
  Extract the 5-10 most relevant article titles + sources.
  If the call fails or returns no results, continue without news (set news_pulled=false in the output).

Step 2 — read ICM context (these files only):
  - workspaces/linkedin-post/_context/topical-pillars.md
  - workspaces/linkedin-post/_context/voice-and-angle.md
  - workspaces/linkedin-post/_context/post-history.md  (avoid repeating recent topics/hooks)
  - workspaces/linkedin-post/inbox/notes.md           (recent observations)

Step 3 — generate exactly 5 distinct ideas:
  - Aim for one per pillar where possible (max 2 per pillar)
  - Each idea connects either Hamza's observations OR a news headline to a pillar
  - Skip any idea whose hook is already in post-history.md
  - Each idea has: hook (1 line), summary (2 sentences), suggested_pillar (1-5), news_anchor (article title or null)

Step 4 — write to workspaces/linkedin-post/morning-ideas/YYYY-MM-DD.json:
{
  "generated_at": "<ISO-8601 timestamp>",
  "news_pulled": true|false,
  "news_count": <int>,
  "ideas": [
    {"id": 1, "hook": "...", "summary": "...", "suggested_pillar": 2, "news_anchor": "..." | null},
    {"id": 2, ...},
    {"id": 3, ...},
    {"id": 4, ...},
    {"id": 5, ...}
  ]
}

Step 5 — commit + push with message "Morning ideas YYYY-MM-DD".

Hard constraints:
- Never load files outside the list in Step 2
- Never invent news headlines — if NewsAPI fails, set news_pulled=false and continue
- Output exactly 5 ideas, no more, no less
```

### After it runs

- Open the dashboard at http://localhost:3000
- 5 cards should be there
- If you see the empty-state message, the morning routine hasn't run yet (or its commit didn't reach `main` — check the routine's UI for errors)

---

## Project layout

```
apps/dashboard/
├── app/
│   ├── page.tsx                # Idea Board
│   ├── admin/page.tsx          # Context Hub
│   ├── api/
│   │   ├── files/[...path]/route.ts   # GET/PUT for context files
│   │   ├── ideas/route.ts             # POST: queue idea + optional pipeline trigger
│   │   └── trigger/route.ts           # POST: fire pipeline (manual)
│   └── layout.tsx
├── components/
│   ├── site-header.tsx
│   ├── context-sidebar.tsx     # /admin sidebar
│   ├── markdown-editor.tsx     # /admin editor + preview
│   ├── idea-card.tsx           # Idea Board card
│   ├── custom-idea-form.tsx    # Idea Board custom input
│   └── ui/                     # shadcn primitives
└── lib/
    ├── github.ts               # Octokit wrapper
    ├── files.ts                # Allowlist + sidebar grouping
    ├── routine.ts              # Pipeline trigger
    └── morning-ideas.ts        # Reads today's morning-ideas JSON
```

## Troubleshooting

- **"Missing env var: GITHUB_TOKEN"** → fill in `.env.local` and restart `npm run dev`
- **403 on a path you expected to work** → file isn't in `lib/files.ts` allowlist; add it there
- **Idea submitted but pipeline didn't fire** → `ROUTINE_PIPELINE_URL` not set, or routine endpoint rejected. Check the toast description.
- **Admin shows "Failed to load file"** → token doesn't have Contents read permission, or wrong owner/repo, or wrong branch
