"use client"

import { useState } from "react"
import { toast } from "sonner"
import type { MorningIdea } from "@/lib/morning-ideas"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const PILLAR_NAMES: Record<number, string> = {
  1: "Production AI vs. demos",
  2: "AI hype skepticism",
  3: "FieldPulse lessons",
  4: "AI builder career",
  5: "AI-native work",
}

type Props = {
  idea: MorningIdea
  onUsed: () => void
}

export function IdeaCard({ idea, onUsed }: Props) {
  const [submitting, setSubmitting] = useState(false)

  async function handleUse() {
    if (!confirm(`Send to pipeline?\n\n"${idea.hook}"`)) return
    setSubmitting(true)
    try {
      const fullIdea = `${idea.hook}\n\n${idea.summary}${
        idea.news_anchor ? `\n\n(news anchor: ${idea.news_anchor})` : ""
      }`
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: fullIdea, source: "morning" }),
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
      onUsed()
    } catch (err) {
      toast.error("Submit failed", {
        description: err instanceof Error ? err.message : "Unknown error",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="text-xs text-muted-foreground font-mono">
          Pillar {idea.suggested_pillar} — {PILLAR_NAMES[idea.suggested_pillar] ?? "?"}
        </div>
        <CardTitle className="text-base leading-snug font-medium">{idea.hook}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 text-sm text-muted-foreground leading-relaxed">
        {idea.summary}
        {idea.news_anchor && (
          <div className="mt-3 text-xs italic text-muted-foreground/80">
            ↳ news anchor: {idea.news_anchor}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleUse} disabled={submitting} variant="outline" className="w-full">
          {submitting ? "Sending…" : "Send to pipeline"}
        </Button>
      </CardFooter>
    </Card>
  )
}
