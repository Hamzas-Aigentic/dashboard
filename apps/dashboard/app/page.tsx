import { fetchTodaysIdeas, todayKey } from "@/lib/morning-ideas"
import { IdeaCard } from "@/components/idea-card"
import { CustomIdeaForm } from "@/components/custom-idea-form"
import { Separator } from "@/components/ui/separator"

export const dynamic = "force-dynamic"

function formatDate(key: string): string {
  return new Date(key + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })
}

export default async function HomePage() {
  const today = todayKey()
  const ideas = await fetchTodaysIdeas().catch(() => null)

  return (
    <div className="space-y-10">
      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Morning ideas</h1>
            <p className="text-sm text-muted-foreground">{formatDate(today)}</p>
          </div>
          {ideas?.news_pulled && (
            <p className="text-xs text-muted-foreground">
              ↳ grounded in {ideas.news_count} headlines
            </p>
          )}
        </div>

        {ideas && ideas.ideas.length > 0 ? (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {ideas.ideas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} onUsed={() => {}} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-border rounded-md p-6 text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">No ideas generated yet today.</p>
            <p>
              The morning generator routine writes to{" "}
              <span className="font-mono text-xs">
                workspaces/linkedin-post/morning-ideas/{today}.json
              </span>
              . Set it up in the Claude Routines UI (see Phase D in the plan), or just write your own idea below.
            </p>
          </div>
        )}
      </section>

      <Separator />

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Or write your own</h2>
          <p className="text-sm text-muted-foreground">
            Anything from a one-liner to a paragraph. Stage 01 will sharpen it.
          </p>
        </div>
        <CustomIdeaForm />
      </section>
    </div>
  )
}
