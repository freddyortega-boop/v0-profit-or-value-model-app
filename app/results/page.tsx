"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, ArrowRight, Target, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useAppStore } from "@/lib/store"
import { downloadPdf } from "@/lib/download-pdf"

export default function ResultsPage() {
  const router = useRouter()
  const { responses, results } = useAppStore()
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    if (!results || !responses) {
      router.push("/assessment/setup")
    }
  }, [results, responses, router])

  const handleDownloadPDF = async () => {
    setIsDownloading(true)
    try {
      await downloadPdf("/api/pdf/board-summary", `board-summary-${new Date().toISOString().split("T")[0]}.pdf`, {
        responses,
        results,
      })
    } catch (error) {
      console.error("[v0] PDF download error:", error)
      alert("Failed to download PDF. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  if (!results || !responses) {
    return null
  }

  const { scores, tensions } = results

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500"
    if (score >= 60) return "text-yellow-500"
    return "text-red-500"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Strong"
    if (score >= 60) return "Moderate"
    return "At Risk"
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">Strategic Alignment</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Your Assessment Results</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Here's how your organization scored across the key strategic dimensions.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Overall Alignment Score</h2>
                <div className="flex items-baseline gap-3">
                  <span className={`text-6xl font-bold ${getScoreColor(scores.overall)}`}>{scores.overall}</span>
                  <span className="text-xl text-muted-foreground">/ 100</span>
                  <span className={`ml-4 text-lg font-semibold ${getScoreColor(scores.overall)}`}>
                    {getScoreLabel(scores.overall)}
                  </span>
                </div>
              </div>

              <div className="grid gap-4">
                <h3 className="text-lg font-semibold">Pillar Scores</h3>

                <div className="grid gap-3">
                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <span className="font-medium">Strategy Clarity</span>
                    <span className={`text-2xl font-bold ${getScoreColor((scores.strategy / 20) * 100)}`}>
                      {scores.strategy}/20
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <span className="font-medium">Value Model</span>
                    <span className={`text-2xl font-bold ${getScoreColor((scores.value / 20) * 100)}`}>
                      {scores.value}/20
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <span className="font-medium">Profit Model</span>
                    <span className={`text-2xl font-bold ${getScoreColor((scores.profit / 25) * 100)}`}>
                      {scores.profit}/25
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <span className="font-medium">Capability</span>
                    <span className={`text-2xl font-bold ${getScoreColor((scores.capability / 20) * 100)}`}>
                      {scores.capability}/20
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
                    <span className="font-medium">Board Alignment</span>
                    <span className={`text-2xl font-bold ${getScoreColor((scores.boardAlignment / 15) * 100)}`}>
                      {scores.boardAlignment}/15
                    </span>
                  </div>
                </div>
              </div>

              {tensions.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    Key Tensions Identified
                  </h3>
                  <div className="space-y-2">
                    {tensions.map((tension, idx) => (
                      <div key={idx} className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <p className="text-sm font-medium">{tension.label}</p>
                        <p className="text-sm text-muted-foreground mt-1">{tension.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>

          <div className="flex gap-4">
            <Button
              variant="outline"
              size="lg"
              className="gap-2 bg-transparent"
              onClick={handleDownloadPDF}
              disabled={isDownloading}
            >
              <Download className="w-4 h-4" />
              {isDownloading ? "Generating PDF..." : "Download Report"}
            </Button>
            <Button size="lg" className="gap-2" asChild>
              <Link href="/innovation">
                View Innovation Opportunities
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
