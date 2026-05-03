export type TriggerResult = {
  ok: boolean
  status?: number
  message?: string
}

export async function triggerPipeline(): Promise<TriggerResult> {
  const url = process.env.ROUTINE_PIPELINE_URL
  const token = process.env.ROUTINE_PIPELINE_TOKEN

  if (!url) {
    return { ok: false, message: "ROUTINE_PIPELINE_URL not set — skipped firing pipeline" }
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    return {
      ok: res.ok,
      status: res.status,
      message: res.ok ? "Pipeline triggered" : `Trigger failed: HTTP ${res.status}`,
    }
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Trigger failed",
    }
  }
}
