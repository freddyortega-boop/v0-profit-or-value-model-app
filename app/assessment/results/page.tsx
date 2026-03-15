"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Target, AlertTriangle, CheckCircle2, Download, Sparkles, FileText } from "lucide-react"
import Link from "next/link"
import { useAppStore } from "@/lib/store"

export default function ResultsPage() {
  const router = useRouter()
  const { responses, results } = useAppStore()
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    if (!responses || !results) {
      router.push("/assessment/setup")
    }
  }, [responses, results, router])

  if (!responses || !results) return null

  const { scores, tensions } = results

  const getScoreColor = (percentage: number) => {
    if (percentage >= 70) return "text-chart-5"
    if (percentage >= 50) return "text-chart-3"
    return "text-destructive"
  }

  const getRatingBandLabel = (band: string) => {
    switch (band) {
      case "STRONG_SCALABLE":
        return "Strong & Scalable"
      case "STABLE_CONSTRAINED":
        return "Stable but Constrained"
      case "AT_RISK":
        return "At Risk"
      case "UNSUSTAINABLE":
        return "Unsustainable"
      default:
        return band
    }
  }

  const handleDownloadBoardPDF = async () => {
    setIsDownloading(true)
    try {
      const response = await fetch("/api/pdf/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses, results }),
      })

      if (!response.ok) throw new Error("Failed to generate PDF")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${responses.orgName}-Board-Summary.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Error downloading PDF:", error)
      alert("Failed to download PDF. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  const handleDownloadInnovationPDF = async () => {
    setIsDownloading(true)
    try {
      const response = await fetch("/api/pdf/innovation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses, results }),
      })

      if (!response.ok) throw new Error("Failed to generate PDF")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${responses.orgName}-Innovation-Summary.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Error downloading PDF:", error)
      alert("Failed to download PDF. Please try again.")
    } finally {
      setIsDownloading(false)
    }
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
          <div className="text-sm text-muted-foreground">Results</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
              <CheckCircle2 className="w-4 h-4" />
              <span>Assessment Complete</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Your Strategic Alignment Report</h1>
            <p className="text-xl text-muted-foreground text-balance">
              {responses.orgName} — {responses.sector.toUpperCase()}
            </p>
          </div>

          {/* Overall Score */}
          <Card className="p-8 bg-card border-border text-center">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-muted-foreground">Overall Alignment Score</h2>
              <div className={`text-7xl font-bold ${getScoreColor(scores.total)}`}>{scores.total}</div>
              <div className="text-xl text-muted-foreground">{getRatingBandLabel(scores.ratingBand)}</div>
              <Progress value={scores.total} className="h-3" />
              {scores.weakestLinkCapApplied && (
                <p className="text-sm text-muted-foreground">
                  * Score capped at 75 due to critical capability gap in {scores.weakestCapabilityPillar}
                </p>
              )}
            </div>
          </Card>

          {/* Pillar Scores */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Strategy Clarity",
                score: scores.strategy,
                maxScore: 20,
                percentage: Math.round((scores.strategy / 20) * 100),
              },
              {
                name: "Value Clarity",
                score: scores.value,
                maxScore: 20,
                percentage: Math.round((scores.value / 20) * 100),
              },
              {
                name: "Financial Sustainability",
                score: scores.profit,
                maxScore: 25,
                percentage: Math.round((scores.profit / 25) * 100),
              },
              {
                name: "Organizational Capability",
                score: scores.capability,
                maxScore: 20,
                percentage: Math.round((scores.capability / 20) * 100),
              },
              {
                name: "Alignment",
                score: scores.alignment,
                maxScore: 15,
                percentage: Math.round((scores.alignment / 15) * 100),
              },
            ].map((pillar) => (
              <Card key={pillar.name} className="p-6 bg-card border-border">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{pillar.name}</h3>
                    <span className={`text-2xl font-bold ${getScoreColor(pillar.percentage)}`}>
                      {pillar.score}/{pillar.maxScore}
                    </span>
                  </div>
                  <Progress value={pillar.percentage} className="h-2" />
                  <p className="text-sm text-muted-foreground">{pillar.percentage}%</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Top Tensions */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Top Strategic Tensions</h2>
            <p className="text-muted-foreground">
              These are the most critical gaps between your strategic intent and operational reality.
            </p>
            <div className="grid gap-4">
              {tensions.slice(0, 3).map((tension) => (
                <Card key={tension.id} className="p-6 bg-card border-l-4 border-l-destructive">
                  <div className="flex items-start gap-4">
                    <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1 text-destructive" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{tension.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{tension.detail}</p>
                    </div>
                  </div>
                </Card>
              ))}
              {tensions.length === 0 && (
                <Card className="p-6 bg-card border-border">
                  <p className="text-muted-foreground text-center">
                    No major tensions detected. Your organization shows good alignment.
                  </p>
                </Card>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-3 gap-4 pt-4">
            <Button size="lg" className="w-full" onClick={() => router.push("/innovation")}>
              <Sparkles className="w-5 h-5 mr-2" />
              Innovation Opportunities
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent"
              onClick={handleDownloadBoardPDF}
              disabled={isDownloading}
            >
              <Download className="w-5 h-5 mr-2" />
              Board Summary PDF
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent"
              onClick={handleDownloadInnovationPDF}
              disabled={isDownloading}
            >
              <FileText className="w-5 h-5 mr-2" />
              Innovation PDF
            </Button>
          </div>

          {/* Preview Report Links */}
          <Card className="p-6 bg-muted/30 border-border">
            <div className="space-y-3">
              <h3 className="font-semibold">Preview Reports (HTML)</h3>
              <div className="flex gap-4">
                <Button variant="ghost" asChild className="flex-1">
                  <Link href="/report/board" target="_blank">
                    <FileText className="w-4 h-4 mr-2" />
                    View Board Report
                  </Link>
                </Button>
                <Button variant="ghost" asChild className="flex-1">
                  <Link href="/report/innovation" target="_blank">
                    <FileText className="w-4 h-4 mr-2" />
                    View Innovation Report
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
