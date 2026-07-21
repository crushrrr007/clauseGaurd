import { Analyzer } from "@/components/analyzer"
import { ShieldAlert, ScanSearch, MessageSquareQuote, ListChecks } from "lucide-react"

const STEPS = [
  {
    icon: ScanSearch,
    title: "Scan every clause",
    description:
      "Paste your document or upload a PDF. ClauseGuard reads it the way a lawyer would — from the signer's side of the table.",
  },
  {
    icon: ShieldAlert,
    title: "Get your Trap Score",
    description:
      "A 0–100 risk score plus every red flag graded critical, warning, or caution — each explained in plain English.",
  },
  {
    icon: MessageSquareQuote,
    title: "Push back with a script",
    description:
      "Every flag comes with exact words you can say or email to negotiate the clause — no legalese required.",
  },
  {
    icon: ListChecks,
    title: "See what's missing",
    description:
      "Standard protections your document should include but doesn't, so you know what to ask for before signing.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-2">
            <ShieldAlert className="size-5 text-primary" aria-hidden="true" />
            <span className="font-mono text-sm font-bold tracking-tight">ClauseGuard</span>
          </div>
          <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
            Live on OKX.AI — 0.1 USDT per analysis
          </span>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-4 pb-10 pt-14 text-center md:px-6 md:pt-20">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">
            Before you sign anything
          </p>
          <h1 className="mx-auto mb-4 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            The AI that reads the fine print before you sign
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Leases, freelance contracts, job offers, NDAs, Terms of Service — ClauseGuard finds
            the clauses written against you, scores the risk, and hands you the exact words to
            negotiate them.
          </p>
          <Analyzer />
        </section>

        <section aria-labelledby="how-heading" className="border-t border-border">
          <div className="mx-auto max-w-4xl px-4 py-14 md:px-6">
            <h2
              id="how-heading"
              className="mb-8 text-center font-mono text-sm font-semibold uppercase tracking-widest text-muted-foreground"
            >
              How it works
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {STEPS.map((step) => (
                <div key={step.title} className="rounded-lg border border-border bg-card p-5">
                  <step.icon className="mb-3 size-5 text-primary" aria-hidden="true" />
                  <h3 className="mb-1.5 font-semibold">{step.title}</h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-4 py-8 text-center md:px-6">
          <p className="font-mono text-xs text-muted-foreground">
            ClauseGuard — an Agentic Service Provider on the OKX.AI marketplace. Agents can call
            the paid API at 0.1 USDT per analysis via x402 on X Layer.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Informational analysis only — not legal advice.
          </p>
        </div>
      </footer>
    </div>
  )
}
