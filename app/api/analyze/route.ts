import { type NextRequest, NextResponse } from "next/server"
import { withX402, x402ResourceServer } from "@okxweb3/x402-next"
import { ExactEvmScheme } from "@okxweb3/x402-evm/exact/server"
import { OKXFacilitatorClient } from "@okxweb3/x402-core"
import { analyzeDocument } from "@/lib/analyze"
import { analysisRequestSchema } from "@/lib/schema"

export const maxDuration = 120

// X Layer mainnet
const X_LAYER_NETWORK = "eip155:196"

/** Strip accidental wrapping quotes/whitespace from env var values. */
function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^['"]|['"]$/g, "")
}

const PAY_TO = cleanEnv(process.env.X_LAYER_PAYTO_ADDRESS)
const OKX_API_KEY = cleanEnv(process.env.OKX_API_KEY)
const OKX_SECRET_KEY = cleanEnv(process.env.OKX_SECRET_KEY)
const OKX_PASSPHRASE = cleanEnv(process.env.OKX_PASSPHRASE)

// OKX Dev Portal credentials (web3.okx.com/onchain-os/dev-portal)
const facilitatorClient = new OKXFacilitatorClient({
  apiKey: OKX_API_KEY,
  secretKey: OKX_SECRET_KEY,
  passphrase: OKX_PASSPHRASE,
  syncSettle: true,
})
const server = new x402ResourceServer(facilitatorClient).register(
  X_LAYER_NETWORK,
  new ExactEvmScheme(),
)

async function handler(req: NextRequest): Promise<NextResponse> {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 },
    )
  }

  const parsed = analysisRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid request.",
        details: parsed.error.issues.map((i) => i.message),
      },
      { status: 400 },
    )
  }

  try {
    const result = await analyzeDocument(parsed.data)
    return NextResponse.json(result)
  } catch (err) {
    console.error("analyze error:", err)
    return NextResponse.json(
      { error: "Analysis failed. You have not been charged." },
      { status: 500 },
    )
  }
}

const paymentConfigured = Boolean(
  OKX_API_KEY && OKX_SECRET_KEY && OKX_PASSPHRASE && PAY_TO,
)

const paidHandler = withX402(
  handler,
  {
    accepts: {
      scheme: "exact",
      price: "$0.1",
      network: X_LAYER_NETWORK,
      payTo: PAY_TO,
    },
    description:
      "ClauseGuard contract analysis: Trap Score, severity-ranked red flags with plain-English explanations and negotiation scripts, missing-clause checklist, and verdict. Supports leases, freelance contracts, employment offers, NDAs, and ToS.",
  },
  server,
)

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!paymentConfigured) {
    return NextResponse.json(
      {
        error: "Payment processing is not configured yet.",
        detail:
          "The service operator must set OKX_API_KEY, OKX_SECRET_KEY, OKX_PASSPHRASE (from web3.okx.com/onchain-os/dev-portal) and X_LAYER_PAYTO_ADDRESS. Try the free demo at /api/demo-analyze meanwhile.",
      },
      { status: 503 },
    )
  }
  try {
    return await paidHandler(req)
  } catch (err) {
    console.error("x402 facilitator error:", err)
    return NextResponse.json(
      {
        error: "Payment facilitator unavailable.",
        detail:
          "The payment layer could not authenticate with the OKX facilitator. No charge was made. Please retry later or use the free demo at /api/demo-analyze.",
      },
      { status: 502 },
    )
  }
}
