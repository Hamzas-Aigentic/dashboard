export type FileEntry = {
  path: string
  label: string
  hint?: string
}

export type FileGroup = {
  title: string
  description: string
  files: FileEntry[]
}

const WORKSPACE = "workspaces/linkedin-post"

export const FILE_GROUPS: FileGroup[] = [
  {
    title: "Voice & rules",
    description: "How drafts should sound. Edit these to shape Stage 04's output.",
    files: [
      { path: `${WORKSPACE}/_context/voice-and-angle.md`, label: "voice-and-angle.md", hint: "Identity + tone vectors + structural patterns" },
      { path: `${WORKSPACE}/_context/phrases-to-avoid.md`, label: "phrases-to-avoid.md", hint: "HOT — edit when you spot a Claude-ism" },
      { path: `${WORKSPACE}/_context/topical-pillars.md`, label: "topical-pillars.md", hint: "The 5 pillars; every post must map to one" },
      { path: `${WORKSPACE}/_context/audience.md`, label: "audience.md", hint: "Who you're writing for" },
      { path: `${WORKSPACE}/_context/good-examples.md`, label: "good-examples.md", hint: "Drop 1-2 real posts here to anchor cadence" },
      { path: `${WORKSPACE}/_context/bad-examples.md`, label: "bad-examples.md", hint: "Anti-patterns to never repeat" },
      { path: `${WORKSPACE}/_context/post-history.md`, label: "post-history.md", hint: "Log of shipped posts (Stage 01 reads this)" },
      { path: `${WORKSPACE}/_context/source-material.md`, label: "source-material.md", hint: "Where Stage 02 pulls research from" },
    ],
  },
  {
    title: "Pipeline stages",
    description: "Each stage's contract: what it loads, what it writes, when it fails.",
    files: [
      { path: `${WORKSPACE}/stages/01-idea-validation/CONTEXT.md`, label: "01 — Idea Validation" },
      { path: `${WORKSPACE}/stages/02-research/CONTEXT.md`, label: "02 — Research" },
      { path: `${WORKSPACE}/stages/03-outline/CONTEXT.md`, label: "03 — Outline" },
      { path: `${WORKSPACE}/stages/04-draft/CONTEXT.md`, label: "04 — Draft" },
    ],
  },
  {
    title: "Slash commands",
    description: "What runs when you type / in Claude Code.",
    files: [
      { path: ".claude/commands/new-run.md", label: "new-run.md" },
      { path: ".claude/commands/validate-idea.md", label: "validate-idea.md" },
      { path: ".claude/commands/research.md", label: "research.md" },
      { path: ".claude/commands/outline.md", label: "outline.md" },
      { path: ".claude/commands/draft.md", label: "draft.md" },
    ],
  },
  {
    title: "Routers",
    description: "L0 + L1 routers — high-level wiring of the system.",
    files: [
      { path: "CLAUDE.md", label: "L0 — Root router" },
      { path: `${WORKSPACE}/CLAUDE.md`, label: "L1 — LinkedIn workspace" },
    ],
  },
]

export function findEntry(path: string): FileEntry | undefined {
  for (const g of FILE_GROUPS) {
    const found = g.files.find((f) => f.path === path)
    if (found) return found
  }
  return undefined
}

export function isAllowedPath(path: string): boolean {
  return FILE_GROUPS.some((g) => g.files.some((f) => f.path === path))
}
