import { extractText, getDocumentProxy } from "unpdf"

export const maxDuration = 60

const MAX_PDF_BYTES = 10 * 1024 * 1024 // 10 MB

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file")

    if (!(file instanceof File)) {
      return Response.json({ error: "No file provided" }, { status: 400 })
    }
    if (file.type !== "application/pdf") {
      return Response.json({ error: "Only PDF files are supported" }, { status: 400 })
    }
    if (file.size > MAX_PDF_BYTES) {
      return Response.json({ error: "PDF must be under 10 MB" }, { status: 400 })
    }

    const buffer = await file.arrayBuffer()
    const pdf = await getDocumentProxy(new Uint8Array(buffer))
    const { text } = await extractText(pdf, { mergePages: true })

    const cleaned = text.trim()
    if (cleaned.length < 200) {
      return Response.json(
        { error: "Could not extract enough text from this PDF. It may be a scanned image." },
        { status: 422 },
      )
    }

    return Response.json({ text: cleaned.slice(0, 80_000) })
  } catch {
    return Response.json({ error: "Failed to parse PDF" }, { status: 500 })
  }
}
