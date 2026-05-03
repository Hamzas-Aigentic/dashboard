"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import ReactMarkdown from "react-markdown"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type FileData = {
  path: string
  content: string
  sha: string
  htmlUrl: string
  commits: Array<{
    sha: string
    shortSha: string
    message: string
    date: string
    htmlUrl: string
  }>
}

type Props = {
  path: string
}

export function MarkdownEditor({ path }: Props) {
  const [data, setData] = useState<FileData | null>(null)
  const [content, setContent] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [view, setView] = useState<"edit" | "preview">("edit")

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setData(null)
    fetch(`/api/files/${path}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((json) => {
        if (cancelled) return
        if (json.error) throw new Error(json.error)
        setData(json)
        setContent(json.content)
        const fileName = path.split("/").pop()
        setMessage(`Update ${fileName}`)
      })
      .catch((err) => {
        if (!cancelled) toast.error(`Couldn't load ${path}`, { description: err.message })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [path])

  const dirty = data ? content !== data.content : false

  async function handleSave() {
    if (!data) return
    setSaving(true)
    try {
      const res = await fetch(`/api/files/${path}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, message: message.trim() || `Update ${path.split("/").pop()}`, sha: data.sha }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`)
      toast.success("Committed", {
        description: `${json.commitSha?.slice(0, 7)} — ${message}`,
        action: json.commitUrl
          ? { label: "View", onClick: () => window.open(json.commitUrl, "_blank") }
          : undefined,
      })
      const refreshed = await fetch(`/api/files/${path}`).then((r) => r.json())
      setData(refreshed)
      setContent(refreshed.content)
    } catch (err) {
      toast.error("Save failed", {
        description: err instanceof Error ? err.message : "Unknown error",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-sm text-muted-foreground p-4">Loading {path}…</div>
  }

  if (!data) {
    return <div className="text-sm text-destructive p-4">Failed to load file.</div>
  }

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] gap-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-mono">{path}</h2>
          <p className="text-xs text-muted-foreground">
            sha {data.sha.slice(0, 7)}
            {dirty && <span className="ml-2 text-amber-600">• unsaved</span>}
          </p>
        </div>
        <div className="flex gap-1 text-xs">
          <button
            type="button"
            className={cn(
              "px-2 py-1 rounded-md border border-border",
              view === "edit" ? "bg-accent" : "bg-background hover:bg-accent/50"
            )}
            onClick={() => setView("edit")}
          >
            Edit
          </button>
          <button
            type="button"
            className={cn(
              "px-2 py-1 rounded-md border border-border",
              view === "preview" ? "bg-accent" : "bg-background hover:bg-accent/50"
            )}
            onClick={() => setView("preview")}
          >
            Preview
          </button>
        </div>
      </div>

      {view === "edit" ? (
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 font-mono text-xs resize-none min-h-0"
          spellCheck={false}
        />
      ) : (
        <div className="flex-1 overflow-auto border border-border rounded-md p-4 prose prose-sm max-w-none prose-neutral dark:prose-invert">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      )}

      <div className="flex items-end gap-2 pt-2 border-t border-border">
        <div className="flex-1 space-y-1">
          <Label htmlFor="commit-msg" className="text-xs text-muted-foreground">
            Commit message
          </Label>
          <Input
            id="commit-msg"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Update ${path.split("/").pop()}`}
            className="h-9"
          />
        </div>
        <Button onClick={handleSave} disabled={!dirty || saving} className="h-9">
          {saving ? "Saving…" : "Save & commit"}
        </Button>
      </div>

      {data.commits.length > 0 && (
        <div className="text-xs text-muted-foreground space-y-1 pt-2">
          <div className="font-medium">Recent commits</div>
          <ul className="space-y-0.5">
            {data.commits.map((c) => (
              <li key={c.sha} className="flex gap-2">
                <a href={c.htmlUrl} target="_blank" rel="noopener noreferrer" className="font-mono hover:underline">
                  {c.shortSha}
                </a>
                <span className="truncate">{c.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
