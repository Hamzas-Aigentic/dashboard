import { triggerPipeline } from "@/lib/routine"

export const runtime = "nodejs"

export async function POST() {
  const result = await triggerPipeline()
  return Response.json(result, { status: result.ok ? 200 : 502 })
}
