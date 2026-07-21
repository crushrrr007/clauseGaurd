import { z } from "zod"

export const DOCUMENT_TYPES = [
  "lease",
  "freelance_contract",
  "employment_offer",
  "nda",
  "terms_of_service",
  "other",
] as const

export const SEVERITIES = ["critical", "warning", "caution"] as const

export const redFlagSchema = z.object({
  title: z.string().describe("Short 3-8 word name for this red flag"),
  clauseExcerpt: z
    .string()
    .describe(
      "Verbatim excerpt (or close paraphrase if too long) of the problematic clause from the document, max 60 words",
    ),
  severity: z
    .enum(SEVERITIES)
    .describe(
      "critical = can seriously harm the signer financially or legally; warning = unfavorable and should be negotiated; caution = worth noting, mildly unfavorable",
    ),
  explanation: z
    .string()
    .describe(
      "Plain-English explanation of why this clause is risky for the signer, 2-3 sentences, no legalese",
    ),
  negotiationScript: z
    .string()
    .describe(
      "A concrete, polite 1-3 sentence script the signer can say or write to push back on this clause, phrased in first person",
    ),
})

export const missingClauseSchema = z.object({
  name: z.string().describe("Name of the missing protection or clause"),
  whyItMatters: z
    .string()
    .describe("One sentence on why the signer should want this clause present"),
})

export const analysisSchema = z.object({
  isContract: z
    .boolean()
    .describe(
      "true only if the input is actually a contract, agreement, lease, offer, NDA, or terms document",
    ),
  documentType: z
    .enum(DOCUMENT_TYPES)
    .describe("Detected type of the document"),
  documentTitle: z
    .string()
    .describe("Short human-readable title for the document, e.g. 'Residential Lease Agreement'"),
  trapScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      "Overall risk score for the signer. 0-24 = fair document, 25-49 = some concerns, 50-74 = risky, 75-100 = heavily one-sided / dangerous. Weight critical flags heavily.",
    ),
  verdict: z
    .string()
    .describe(
      "A 2-3 sentence plain-English 'should you sign this?' verdict addressed directly to the signer",
    ),
  redFlags: z
    .array(redFlagSchema)
    .describe("All problematic clauses found, ordered by severity (critical first)"),
  missingClauses: z
    .array(missingClauseSchema)
    .describe(
      "Standard protections this document type should include for the signer but does not",
    ),
  fairPoints: z
    .array(z.string())
    .describe(
      "1-4 things the document does fairly or in the signer's favor, one sentence each. Empty array if none.",
    ),
})

export type AnalysisResult = z.infer<typeof analysisSchema>
export type RedFlag = z.infer<typeof redFlagSchema>
export type DocumentType = (typeof DOCUMENT_TYPES)[number]
export type Severity = (typeof SEVERITIES)[number]

export const analysisRequestSchema = z.object({
  documentText: z
    .string()
    .min(200, "Document text must be at least 200 characters")
    .max(80_000, "Document text must be at most 80,000 characters"),
  documentType: z.enum(DOCUMENT_TYPES).optional(),
  jurisdiction: z.string().max(100).optional(),
})

export type AnalysisRequest = z.infer<typeof analysisRequestSchema>
