import { readFile } from "@/lib/github"

export type MorningIdea = {
  id: number
  hook: string
  summary: string
  suggested_pillar: number
  news_anchor?: string | null
}

export type MorningIdeasFile = {
  generated_at: string
  news_pulled?: boolean
  news_count?: number
  ideas: MorningIdea[]
}

export function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10)
}

export function morningIdeasPath(dateKey = todayKey()): string {
  return `workspaces/linkedin-post/morning-ideas/${dateKey}.json`
}

export async function fetchTodaysIdeas(): Promise<MorningIdeasFile | null> {
  try {
    const file = await readFile(morningIdeasPath())
    return JSON.parse(file.content) as MorningIdeasFile
  } catch {
    return null
  }
}
