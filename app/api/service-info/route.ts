import { NextResponse } from "next/server"

/**
 * Free discovery endpoint for the ClauseGuard ASP.
 * Lets marketplace users and other agents (A2A) learn how to call the
 * paid /api/analyze endpoint without spending anything.
 */
export async function GET() {
  return NextResponse.json({
    name: "ClauseGuard",
    tagline: "The AI that reads the fine print before you sign.",
    version: "1.0.0",
    pricing: {
      price: "0.1 USDT",
      network: "X Layer (eip155:196)",
      protocol: "x402",
      note: "Payment settles only after a successful analysis. Failed analyses are never charged.",
    },
    endpoints: {
      analyze: {
        method: "POST",
        path: "/api/analyze",
        contentType: "application/json",
        payment: "x402 (402 Payment Required challenge, X Layer USDT)",
        request: {
          documentText:
            "string (required) — full text of the contract, 100 to 60,000 characters",
          documentType:
            "string (optional) — one of: lease | freelance | employment | nda | tos | other. Auto-detected if omitted.",
        },
        response: {
          isContract: "boolean — false if the input is not a legal document",
          documentType: "detected document type",
          trapScore:
            "0-100 — higher means more traps stacked against the signer",
          verdict: "one-paragraph plain-English bottom line",
          redFlags:
            "array of { severity: critical|warning|caution, title, quote, plainEnglish, negotiationScript }",
          missingClauses:
            "array of protections the document should include but does not",
          fairPoints: "array of things the document does right",
        },
      },
      demo: {
        method: "POST",
        path: "/api/demo-analyze",
        note: "Free browser demo, rate-limited. Same request/response shape.",
      },
    },
    disclaimer:
      "ClauseGuard provides informational analysis only and is not legal advice. Consult a licensed attorney for legal decisions.",
  })
}
