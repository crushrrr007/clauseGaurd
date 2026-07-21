import { analyzeDocument } from "@/lib/analyze"
import { analysisRequestSchema } from "@/lib/schema"

export const maxDuration = 120

// Simple in-memory IP rate limit for the free demo (resets on redeploy).
const WINDOW_MS = 60 * 60 * 1000 // 1 hour
const MAX_REQUESTS_PER_WINDOW = 10
const hits = new Map<string, { count: number; windowStart: number }>()

function rateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || now - entry.windowStart > WINDOW_MS) {
    hits.set(ip, { count: 1, windowStart: now })
    return true
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) return false
  entry.count++
  return true
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"

  if (!rateLimit(ip)) {
    return Response.json(
      {
        error:
          "Free demo limit reached (10 analyses per hour). Use the paid ClauseGuard agent on OKX.AI for unlimited access.",
      },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const parsed = analysisRequestSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 },
    )
  }

  try {
    const result = await analyzeDocument(parsed.data)
    return Response.json(result)
  } catch (error) {
    console.error("[v0] demo-analyze failed:", error)
    return Response.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 },
    )
  }
}
