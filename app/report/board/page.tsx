"use client"

import { useResultsStore } from "@/lib/resultsStore"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ReportIntro } from "@/components/report-intro"
import { BoardDiscussionPrompts } from "@/components/board-discussion-prompts"
import { useState } from "react"

export default function BoardReportPage() {
  const { payload, clear } = useResultsStore()
  const [downloading, setDownloading] = useState(false)

  const handleDownloadPDF = async () => {
    const raw = sessionStorage.getItem("careonyx_report_payload_v1")
    if (!raw) {
      alert("No report payload found. Run the assessment first.")
      return
    }

    setDownloading(true)
    try {
      const p = encodeURIComponent(raw)
      const res = await fetch(`/api/export/board-report?p=${p}`)

      if (!res.ok) {
        let msg = "Failed to download PDF. Please try again."
        try {
          const j = await res.json()
          msg = `${j.error ?? msg}${j.detail ? `\n\n${j.detail}` : ""}`
        } catch {}
        alert(msg)
        return
      }

      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "Careonyx-Board-Report.pdf"
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)
    } finally {
      setDownloading(false)
    }
  }

  if (!payload) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-md mx-auto px-6 text-center space-y-6">
          <h1 className="text-2xl font-semibold">No Report Data</h1>
          <p className="text-sm text-muted-foreground">
            No assessment results are currently loaded. Please run an assessment first, or view a sample report.
          </p>
          <div className="flex gap-3 justify-center">
            <Button asChild>
              <Link href="/assessment/setup">Run assessment</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/sample-report">View sample report</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const { responses, results } = payload
  const { scores, tensions, constraints, innovation } = results
  const careSetting = responses.agedCareContext?.setting

  return (
    <div className="min-h-screen bg-background">
      <main className="p-10 max-w-3xl mx-auto">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Board Alignment Summary</h1>
            <p className="text-sm text-muted-foreground">
              {responses.org.name} • {responses.org.sector} •{" "}
              {new Date(responses.org.assessmentDateISO).toLocaleDateString()}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="rounded-xl bg-foreground px-3 py-2 text-sm font-medium text-background disabled:opacity-50"
            >
              {downloading ? "Generating..." : "Download Board PDF"}
            </button>
            <Button variant="outline" size="sm" onClick={clear}>
              Clear
            </Button>
          </div>
        </div>

        <ReportIntro sector={responses.org.sector} careSetting={careSetting} />

        <div className="border rounded-xl p-4 mb-6">
          <div className="text-sm text-muted-foreground">Overall alignment score</div>
          <div className="text-4xl font-bold">{scores.total}</div>
          <div className="mt-1 text-sm">Rating: {scores.ratingBand.replaceAll("_", " ")}</div>
          {scores.weakestLinkCapApplied && (
            <div className="mt-2 text-xs text-muted-foreground">Note: score capped due to a capability constraint.</div>
          )}
        </div>

        <div className="border rounded-xl p-4 mb-6">
          <h2 className="font-semibold mb-2">Pillar scores</h2>
          <ul className="text-sm space-y-1">
            <li>Strategy: {scores.strategy}/20</li>
            <li>Value: {scores.value}/20</li>
            <li>Profit/Funding: {scores.profit}/25</li>
            <li>Capability: {scores.capability}/20</li>
            <li>Alignment: {scores.alignment}/15</li>
          </ul>
        </div>

        <div className="border rounded-xl p-4 mb-6">
          <h2 className="font-semibold mb-2">Top tensions</h2>
          <ul className="text-sm space-y-2">
            {tensions.slice(0, 3).map((t) => (
              <li key={t.id}>
                <div className="font-medium">{t.title}</div>
                <div className="text-muted-foreground">{t.detail}</div>
              </li>
            ))}
          </ul>
        </div>

        <BoardDiscussionPrompts sector={responses.org.sector} careSetting={careSetting} />

        <div className="text-xs text-muted-foreground mt-6">
          Guidance tool; validate with finance, service and risk leads.
        </div>

        <div className="mt-6 flex gap-3">
          <Button asChild>
            <Link href="/results">Back to results</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/innovation">View innovation paths</Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
