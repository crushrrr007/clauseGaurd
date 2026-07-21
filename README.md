# ClauseGuard

**The AI that reads the fine print before you sign.**

ClauseGuard is an AI-powered contract analyzer that scans leases, freelance agreements, employment contracts, NDAs, and terms of service for predatory clauses — then explains every trap in plain English and gives you a negotiation script to push back.

Built for the **OKX.AI Genesis Hackathon** as an Agentic Service Provider (ASP): the analysis is sold to humans and AI agents alike via the [x402 payment protocol](https://www.x402.org/), settled in USDT on [X Layer](https://web3.okx.com/xlayer).

## How it works

1. **Paste a contract** (or use a built-in sample) on the landing page.
2. **AI analysis** — Google Gemini reads every clause against a structured schema.
3. **Get your report:**
   - **Trap Score (0–100)** — how heavily the document is stacked against you
   - **Red flags** — severity-ranked (critical / warning / caution), each with the exact quoted clause, a plain-English explanation, and a "what to say back" negotiation script
   - **Missing protections** — clauses the document *should* contain but doesn't
   - **Fair points** — things the document actually does right
   - **Verdict** — a one-paragraph bottom line

## API

### `GET /api/service-info` — free

Machine-readable service metadata for agents and marketplace discovery: pricing, request/response schema, and usage docs.

### `POST /api/analyze` — paid (x402)

The production endpoint. Unpaid requests receive an **HTTP 402 Payment Required** challenge with x402 v2 payment instructions:

- **Price:** 0.1 USDT per analysis
- **Network:** X Layer mainnet (`eip155:196`)
- **Scheme:** `exact`, settled via the OKX x402 facilitator
- Payment settles only after a successful analysis — failed analyses are never charged.

```bash
curl -i -X POST https://your-deployment.vercel.app/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"documentText": "full contract text (100–60,000 chars)", "documentType": "lease"}'
```

`documentType` is optional (`lease | freelance | employment | nda | tos | other`) — auto-detected if omitted.

### `POST /api/demo-analyze` — free, rate-limited

Same request/response shape as `/api/analyze`. Powers the browser demo.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + React + TypeScript
- [AI SDK](https://sdk.vercel.ai/) with Google Gemini (structured output via Zod schema)
- [@okxweb3/x402-next](https://www.npmjs.com/package/@okxweb3/x402-next) — x402 payment middleware with the OKX facilitator
- Tailwind CSS + shadcn/ui
- Deployed on [Vercel](https://vercel.com/)

## Running locally

Requires **Node.js 20+** and **pnpm**.

```bash
git clone <your-repo-url>
cd clauseguard
pnpm install
```

Create a `.env.local` in the project root:

```bash
# Google Gemini — https://aistudio.google.com/apikey
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key

# X Layer wallet that receives payments
X_LAYER_PAYTO_ADDRESS=0x_your_x_layer_wallet

# OKX Dev Portal — https://web3.okx.com/onchain-os/dev-portal
OKX_API_KEY=your_okx_api_key
OKX_SECRET_KEY=your_okx_secret_key
OKX_PASSPHRASE=your_okx_passphrase
```

Then start the dev server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the free demo UI.

**Sanity checks:**

```bash
# Free metadata endpoint
curl http://localhost:3000/api/service-info

# Paid endpoint — expect HTTP 402 with a payment-required header
curl -i -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"documentText": "sample lease text at least a few sentences long..."}'
```

If `/api/analyze` returns 503 instead of 402, one of the OKX env vars is missing or incorrect.

## Disclaimer

ClauseGuard provides informational analysis only and is **not legal advice**. Consult a licensed attorney for legal decisions.
