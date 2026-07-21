"use client"

import { useRef, useState } from "react"
import useSWRMutation from "swr/mutation"
import type { AnalysisResult, DocumentType } from "@/lib/schema"
import { SAMPLE_DOCUMENTS } from "@/lib/samples"
import { ReportView } from "@/components/report-view"
import { FileUp, Loader2, ScanSearch, RotateCcw } from "lucide-react"

const TYPE_OPTIONS: { value: DocumentType | ""; label: string }[] = [
  { value: "", label: "Auto-detect type" },
  { value: "lease", label: "Lease" },
  { value: "freelance_contract", label: "Freelance contract" },
  { value: "employment_offer", label: "Employment offer" },
  { value: "nda", label: "NDA" },
  { value: "terms_of_service", label: "Terms of Service" },
]

async function analyzeFetcher(
  url: string,
  { arg }: { arg: { documentText: string; documentType?: string; jurisdiction?: string } },
): Promise<AnalysisResult> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(arg),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || "Analysis failed")
  return data
}

export function Analyzer() {
  const [text, setText] = useState("")
  const [docType, setDocType] = useState<DocumentType | "">("")
  const [jurisdiction, setJurisdiction] = useState("")
  const [pdfError, setPdfError] = useState<string | null>(null)
  const [isExtracting, setIsExtracting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const reportRef = useRef<HTMLDivElement>(null)

  const {
    trigger,
    data: result,
    error,
    isMutating,
    reset,
  } = useSWRMutation("/api/demo-analyze", analyzeFetcher)

  const canSubmit = text.trim().length >= 200 && !isMutating && !isExtracting

  async function handleAnalyze() {
    if (!canSubmit) return
    try {
      await trigger({
        documentText: text.trim(),
        documentType: docType || undefined,
        jurisdiction: jurisdiction.trim() || undefined,
      })
      requestAnimationFrame(() => {
        reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      })
    } catch {
      // error surfaced via SWR error state
    }
  }

  function loadSample(id: string) {
    const sample = SAMPLE_DOCUMENTS.find((s) => s.id === id)
    if (!sample) return
    setText(sample.text)
    setDocType(sample.documentType)
    setPdfError(null)
    reset()
  }

  async function handleFile(file: File) {
    setPdfError(null)
    setIsExtracting(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      const res = await fetch("/api/extract-pdf", { method: "POST", body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to read PDF")
      setText(data.text)
      reset()
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : "Failed to read PDF")
    } finally {
      setIsExtracting(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-lg border border-border bg-card p-4 md:p-6">
        {/* Sample chips */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Try a sample:
          </span>
          {SAMPLE_DOCUMENTS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => loadSample(sample.id)}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
            >
              {sample.label}
            </button>
          ))}
        </div>

        <label htmlFor="document-text" className="sr-only">
          Paste your contract text
        </label>
        <textarea
          id="document-text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (result || error) reset()
          }}
          placeholder="Paste the full text of your lease, freelance contract, job offer, NDA, or Terms of Service here…"
          rows={10}
          className="w-full resize-y rounded-md border border-input bg-background p-4 font-mono text-sm leading-relaxed placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />

        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="font-mono text-xs text-muted-foreground">
            {text.trim().length < 200
              ? `${text.trim().length}/200 characters minimum`
              : `${text.trim().length.toLocaleString()} characters`}
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isExtracting}
            className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary disabled:opacity-50"
          >
            {isExtracting ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <FileUp className="size-3.5" aria-hidden="true" />
            )}
            {isExtracting ? "Reading PDF…" : "Upload PDF"}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            aria-label="Upload a PDF contract"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
            }}
          />
        </div>
        {pdfError && (
          <p role="alert" className="mt-2 text-xs text-critical">
            {pdfError}
          </p>
        )}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 gap-3">
            <label htmlFor="doc-type" className="sr-only">
              Document type
            </label>
            <select
              id="doc-type"
              value={docType}
              onChange={(e) => setDocType(e.target.value as DocumentType | "")}
              className="flex-1 rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <label htmlFor="jurisdiction" className="sr-only">
              Jurisdiction (optional)
            </label>
            <input
              id="jurisdiction"
              type="text"
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value)}
              placeholder="Jurisdiction (optional)"
              maxLength={100}
              className="flex-1 rounded-md border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={!canSubmit}
            className="flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isMutating ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Scanning clauses…
              </>
            ) : (
              <>
                <ScanSearch className="size-4" aria-hidden="true" />
                Analyze for free
              </>
            )}
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm text-critical">
            {error instanceof Error ? error.message : "Analysis failed. Please try again."}
          </p>
        )}
      </div>

      {isMutating && (
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <Loader2 className="mx-auto mb-3 size-8 animate-spin text-primary" aria-hidden="true" />
          <p className="font-mono text-sm text-muted-foreground">
            Reading every clause against the signer&apos;s interest…
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            This usually takes 15–30 seconds
          </p>
        </div>
      )}

      {result && !isMutating && (
        <div ref={reportRef} className="scroll-mt-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Your Report
            </h2>
            <button
              type="button"
              onClick={() => {
                setText("")
                setDocType("")
                setJurisdiction("")
                reset()
              }}
              className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Analyze another
            </button>
          </div>
          <ReportView result={result} />
        </div>
      )}
    </div>
  )
}
