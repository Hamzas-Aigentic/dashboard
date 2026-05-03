import { NextRequest } from "next/server"
import { writeFile } from "@/lib/github"
import { triggerPipeline } from "@/lib/routine"

export const runtime = "nodejs"

const INBOX_PATH = "workspaces/linkedin-post/inbox/idea.md"

function buildIdeaFile(idea: string, source: "morning" | "custom"): string {
  return `# Current Idea\n\n${idea.trim()}\n\n<!-- source: ${source} | submitted: ${new Date().toISOString()} -->\n`
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as
    | { idea?: string; source?: "morning" | "custom"; trigger?: boolean }
    | null

  if (!body?.idea || typeof body.idea !== "string" || !body.idea.trim()) {
    return Response.json({ error: "Body must include non-empty `idea`" }, { status: 400 })
  }

  const source = body.source === "morning" ? "morning" : "custom"
  const content = buildIdeaFile(body.idea, source)
  const message = `Queue idea (${source}): ${body.idea.slice(0, 60).replace(/\s+/g, " ")}`

  try {
    const commit = await writeFile({ path: INBOX_PATH, content, message })
    const trigger = body.trigger === false ? null : await triggerPipeline()
    return Response.json({
      committed: true,
      commitSha: commit.commitSha,
      commitUrl: commit.commitUrl,
      pipeline: trigger,
    })
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "Submit failed"
    return Response.json({ error: errMsg }, { status: 500 })
  }
}
