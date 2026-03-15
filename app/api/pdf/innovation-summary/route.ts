import type { NextRequest } from "next/server"
import { renderInnovationHtml } from "@/lib/reportHtml"
import { htmlToPdfBuffer } from "@/lib/pdf"
import type { AssessmentResponses, ComputedResults } from "@/lib/types"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { responses, results } = body as {
      responses: AssessmentResponses
      results: ComputedResults
    }

    if (!responses || !results) {
      return new Response("Missing responses or results", { status: 400 })
    }

    const html = renderInnovationHtml({ responses, results })
    const pdfBuffer = await htmlToPdfBuffer(html)

    return new Response(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="innovation-summary.pdf"',
      },
    })
  } catch (error) {
    console.error("[v0] PDF generation error:", error)
    return new Response("PDF generation failed", { status: 500 })
  }
}
