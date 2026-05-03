import { NextRequest } from "next/server"
import { readFile, writeFile, listCommitsForFile } from "@/lib/github"
import { isAllowedPath } from "@/lib/files"

export const runtime = "nodejs"

type Ctx = { params: Promise<{ path: string[] }> }

function joinPath(parts: string[]): string {
  return parts.map(decodeURIComponent).join("/")
}

export async function GET(_req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  const filePath = joinPath(path)

  if (!isAllowedPath(filePath)) {
    return Response.json({ error: "Path not in allowlist" }, { status: 403 })
  }

  try {
    const [file, commits] = await Promise.all([
      readFile(filePath),
      listCommitsForFile(filePath, 5).catch(() => []),
    ])
    return Response.json({ ...file, commits })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Read failed"
    return Response.json({ error: message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  const filePath = joinPath(path)

  if (!isAllowedPath(filePath)) {
    return Response.json({ error: "Path not in allowlist" }, { status: 403 })
  }

  const body = (await req.json().catch(() => null)) as
    | { content?: string; message?: string; sha?: string }
    | null

  if (!body || typeof body.content !== "string") {
    return Response.json({ error: "Body must be { content, message?, sha? }" }, { status: 400 })
  }

  try {
    const result = await writeFile({
      path: filePath,
      content: body.content,
      message: body.message?.trim() || `Update ${filePath.split("/").pop()}`,
      sha: body.sha,
    })
    return Response.json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : "Write failed"
    return Response.json({ error: message }, { status: 500 })
  }
}
