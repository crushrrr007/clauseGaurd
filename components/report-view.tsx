"use client"

import type { AnalysisResult, Severity } from "@/lib/schema"
import { TrapScoreGauge } from "@/components/trap-score-gauge"
import {
  AlertTriangle,
  CircleAlert,
  Info,
  MessageSquareQuote,
  ShieldCheck,
  ShieldX,
  FileWarning,
} from "lucide-react"

const SEVERITY_CONFIG: Record<
  Severity,
  { label: string; icon: typeof AlertTriangle; badgeClass: string; borderClass: string }
> = {
  critical: {
    label: "Critical",
    icon: ShieldX,
    badgeClass: "bg-critical text-critical-foreground",
    borderClass: "border-critical/40",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    badgeClass: "bg-warning text-warning-foreground",
    borderClass: "border-warning/40",
  },
  caution: {
    label: "Caution",
    icon: CircleAlert,
    badgeClass: "bg-caution text-caution-foreground",
    borderClass: "border-caution/40",
  },
}

const TYPE_LABELS: Record<string, string> = {
  lease: "Lease",
  freelance_contract: "Freelance Contract",
  employment_offer: "Employment Offer",
  nda: "NDA",
  terms_of_service: "Terms of Service",
  other: "Document",
}

export function ReportView({ result }: { result: AnalysisResult }) {
  if (!result.isContract) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center">
        <Info className="mx-auto mb-3 size-8 text-muted-foreground" aria-hidden="true" />
        <h3 className="mb-2 text-lg font-semibold">This doesn&apos;t look like a contract</h3>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          ClauseGuard analyzes leases, freelance contracts, employment offers, NDAs, and Terms of
          Service. Paste the full text of a legal document to get a report.
        </p>
      </div>
    )
  }

  const counts = { critical: 0, warning: 0, caution: 0 } as Record<Severity, number>
  for (const flag of result.redFlags) counts[flag.severity]++

  return (
    <div className="flex flex-col gap-6">
      {/* Score header */}
      <div className="rounded-lg border border-border bg-card p-6 md:p-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {TYPE_LABELS[result.documentType]} — Analysis Report
            </p>
            <h2 className="text-balance text-2xl font-bold">{result.documentTitle}</h2>
            <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
              {(Object.keys(counts) as Severity[]).map((sev) =>
                counts[sev] > 0 ? (
                  <span
                    key={sev}
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${SEVERITY_CONFIG[sev].badgeClass}`}
                  >
                    {counts[sev]} {SEVERITY_CONFIG[sev].label}
                  </span>
                ) : null,
              )}
            </div>
          </div>
          <TrapScoreGauge score={result.trapScore} />
        </div>
        <div className="mt-6 rounded-md border border-border bg-background p-4">
          <p className="mb-1 font-mono text-xs uppercase tracking-widest text-primary">Verdict</p>
          <p className="text-pretty text-sm leading-relaxed">{result.verdict}</p>
        </div>
      </div>

      {/* Red flags */}
      {result.redFlags.length > 0 && (
        <section aria-labelledby="red-flags-heading">
          <h3
            id="red-flags-heading"
            className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-muted-foreground"
          >
            <FileWarning className="size-4" aria-hidden="true" />
            Red Flags ({result.redFlags.length})
          </h3>
          <div className="flex flex-col gap-4">
            {result.redFlags.map((flag, i) => {
              const config = SEVERITY_CONFIG[flag.severity]
              const SeverityIcon = config.icon
              return (
                <article
                  key={i}
                  className={`rounded-lg border bg-card p-5 ${config.borderClass}`}
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h4 className="text-pretty font-semibold leading-snug">{flag.title}</h4>
                    <span
                      className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-semibold ${config.badgeClass}`}
                    >
                      <SeverityIcon className="size-3.5" aria-hidden="true" />
                      {config.label}
                    </span>
                  </div>
                  <blockquote className="mb-3 border-l-2 border-border pl-3 font-mono text-xs leading-relaxed text-muted-foreground">
                    {'"'}
                    {flag.clauseExcerpt}
                    {'"'}
                  </blockquote>
                  <p className="mb-4 text-pretty text-sm leading-relaxed">{flag.explanation}</p>
                  <div className="rounded-md bg-accent p-3">
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-primary">
                      <MessageSquareQuote className="size-3.5" aria-hidden="true" />
                      What to say back
                    </p>
                    <p className="text-pretty text-sm italic leading-relaxed text-accent-foreground">
                      {flag.negotiationScript}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Missing clauses */}
        {result.missingClauses.length > 0 && (
          <section
            aria-labelledby="missing-heading"
            className="rounded-lg border border-border bg-card p-5"
          >
            <h3
              id="missing-heading"
              className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-muted-foreground"
            >
              <CircleAlert className="size-4" aria-hidden="true" />
              Missing Protections
            </h3>
            <ul className="flex flex-col gap-3">
              {result.missingClauses.map((clause, i) => (
                <li key={i} className="text-sm leading-relaxed">
                  <span className="font-semibold">{clause.name}.</span>{" "}
                  <span className="text-muted-foreground">{clause.whyItMatters}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Fair points */}
        {result.fairPoints.length > 0 && (
          <section
            aria-labelledby="fair-heading"
            className="rounded-lg border border-success/30 bg-card p-5"
          >
            <h3
              id="fair-heading"
              className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-widest text-success"
            >
              <ShieldCheck className="size-4" aria-hidden="true" />
              What It Does Fairly
            </h3>
            <ul className="flex flex-col gap-3">
              {result.fairPoints.map((point, i) => (
                <li key={i} className="text-sm leading-relaxed text-muted-foreground">
                  {point}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <p className="text-center font-mono text-xs leading-relaxed text-muted-foreground">
        ClauseGuard provides informational analysis, not legal advice. For binding decisions,
        consult a licensed attorney in your jurisdiction.
      </p>
    </div>
  )
}
