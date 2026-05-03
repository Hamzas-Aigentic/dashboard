"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function CustomIdeaForm() {
  const [idea, setIdea] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!idea.trim()) return
    setSubmitting(true)
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, source: "custom" }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`)

      const pipelineMsg = json.pipeline?.message ?? "(no pipeline trigger configured)"
      toast.success("Queued idea", {
        description: `${json.commitSha?.slice(0, 7)} — ${pipelineMsg}`,
        action: json.commitUrl
          ? { label: "View commit", onClick: () => window.open(json.commitUrl, "_blank") }
          : undefined,
      })
      setIdea("")
    } catch (err) {
      toast.error("Submit failed", {
        description: err instanceof Error ? err.message : "Unknown error",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Drop your raw idea here. The pipeline will sharpen it."
        className="min-h-[140px] resize-y"
      />
      <div className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">
          Will write to <span className="font-mono">inbox/idea.md</span> and (if configured) trigger the pipeline routine.
        </p>
        <Button type="submit" disabled={!idea.trim() || submitting}>
          {submitting ? "Sending…" : "Send to pipeline →"}
        </Button>
      </div>
    </form>
  )
}
