"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"
import { downloadPdf } from "@/lib/download-pdf"
import { tagLabelMap } from "@/lib/tagLabelMap"
import {
  Target,
  Sparkles,
  TrendingUp,
  Download,
  Lock,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Zap,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function InnovationPage() {
  const router = useRouter()
  const { responses, results } = useAppStore()
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    if (!results || !responses) {
      router.push("/assessment/setup")
    }
  }, [results, responses, router])

  if (!results || !responses) return null

  const { innovation } = results
  const primary = innovation.recommendations.find((r) => r.priorityRank === 1)
  const secondary = innovation.recommendations.filter((r) => r.priorityRank === 2 || r.priorityRank === 3)

  const canExplore = true
  const canDownloadBoardPDF = true
  const canDownloadInnovationPDF = true

  const handleDownloadBoardPDF = async () => {
    setIsDownloading(true)
    try {
      await downloadPdf("/api/pdf/board-summary", "Board-Alignment-Summary.pdf", { responses, results })
    } catch (error) {
      console.error("[v0] PDF download error:", error)
      alert("Failed to download PDF. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  const handleDownloadInnovationPDF = async () => {
    setIsDownloading(true)
    try {
      await downloadPdf("/api/pdf/innovation-summary", "Innovation-Opportunity-Summary.pdf", { responses, results })
    } catch (error) {
      console.error("[v0] PDF download error:", error)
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
          <Button variant="ghost" size="sm" asChild>
            <Link href="/results">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Results
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
              <Sparkles className="w-4 h-4" />
              <span>Innovation Opportunities</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Where to focus next</h1>
            <p className="text-xl text-muted-foreground text-balance leading-relaxed">
              Based on your assessment, here are the innovation paths most likely to strengthen your strategic
              alignment.
            </p>
          </div>

          {/* Primary Opportunity */}
          {primary && (
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/30">
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-3">
                      <Zap className="w-4 h-4" />
                      Primary Opportunity
                    </div>
                    <h2 className="text-3xl font-bold mb-3">{primary.label}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">{primary.why}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className={`space-y-3 ${!canExplore ? "relative" : ""}`}>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-chart-5" />
                      <h3 className="font-semibold">Explore</h3>
                    </div>
                    <ul className={`space-y-2 ${!canExplore ? "blur-sm" : ""}`}>
                      {primary.explore.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground leading-relaxed pl-4 border-l-2 border-chart-5/30"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    {!canExplore && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Button size="sm" variant="secondary">
                          <Lock className="w-4 h-4 mr-2" />
                          Upgrade to unlock
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className={`space-y-3 ${!canExplore ? "relative" : ""}`}>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-destructive" />
                      <h3 className="font-semibold">Avoid</h3>
                    </div>
                    <ul className={`space-y-2 ${!canExplore ? "blur-sm" : ""}`}>
                      {primary.avoid.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground leading-relaxed pl-4 border-l-2 border-destructive/30"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    {!canExplore && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Button size="sm" variant="secondary">
                          <Lock className="w-4 h-4 mr-2" />
                          Upgrade to unlock
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {primary.explainability && (
                  <details className="mt-2">
                    <summary className="text-sm cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                      How this was chosen
                    </summary>
                    <div className="mt-3 space-y-2 pl-4 border-l-2 border-border">
                      <p className="text-sm text-muted-foreground leading-relaxed">{primary.explainability}</p>
                      {primary.explainabilityTags && primary.explainabilityTags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {primary.explainabilityTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center px-2 py-1 rounded-md bg-muted text-xs font-medium"
                            >
                              {tagLabelMap[tag] || tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                        These tags indicate the main conditions influencing the recommendation. They are signals to
                        guide discussion, not definitive judgements.
                      </p>
                    </div>
                  </details>
                )}

                <Button size="lg" className="w-full sm:w-auto" disabled={!canExplore}>
                  {canExplore ? (
                    <>
                      Explore this further
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Upgrade to explore
                    </>
                  )}
                </Button>
              </div>
            </Card>
          )}

          {/* Secondary Opportunities */}
          {secondary.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Secondary Opportunities</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {secondary.map((rec) => (
                  <Card key={rec.id} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{rec.label}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{rec.why}</p>
                      </div>

                      {rec.explainability && (
                        <details className="mt-2">
                          <summary className="text-sm cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                            How this was chosen
                          </summary>
                          <div className="mt-3 space-y-2 pl-4 border-l-2 border-border">
                            <p className="text-sm text-muted-foreground leading-relaxed">{rec.explainability}</p>
                            {rec.explainabilityTags && rec.explainabilityTags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-3">
                                {rec.explainabilityTags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="inline-flex items-center px-2 py-1 rounded-md bg-muted text-xs font-medium"
                                  >
                                    {tagLabelMap[tag] || tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                              These tags indicate the main conditions influencing the recommendation. They are signals
                              to guide discussion, not definitive judgements.
                            </p>
                          </div>
                        </details>
                      )}

                      <Button variant="outline" className="w-full bg-transparent" disabled={!canExplore}>
                        {canExplore ? (
                          <>
                            See options
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 mr-2" />
                            Upgrade to see options
                          </>
                        )}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Blocked Innovations */}
          {innovation.blocked.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Not the right focus right now</h2>
              <p className="text-muted-foreground">
                These innovation paths are currently blocked by organizational constraints or existing strengths.
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {innovation.blocked.slice(0, 4).map((blocked) => (
                  <Card key={blocked.id} className="p-4 bg-muted/30 border-muted">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm mb-1">{blocked.label}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{blocked.reason}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Next 90 Days */}
          <Card className="p-6 bg-card border-border">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Next 90 Days Focus</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">First move</p>
                  <p className="font-medium leading-relaxed">{innovation.next90Days.firstMove}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Owner</p>
                  <p className="font-medium">{innovation.next90Days.ownerRole}</p>
                </div>
              </div>
              {innovation.next90Days.boardDecisionNeeded === "YES" && (
                <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium mb-1">Board Decision Required</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {innovation.next90Days.boardDecisionDetail}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* How this was selected */}
          <Accordion type="single" collapsible className="border border-border rounded-lg">
            <AccordionItem value="methodology" className="border-0">
              <AccordionTrigger className="px-6 hover:no-underline">
                <span className="text-sm font-medium">How these opportunities were selected</span>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  These innovation recommendations are based on your assessment scores across strategy clarity, value
                  model, funding sustainability, and organizational capability. We analyze gaps between your current
                  state and strategic goals, then match them to innovation paths that address your specific constraints.
                  Opportunities are blocked when existing strengths make them unnecessary or when capability gaps make
                  them premature. The priority ranking reflects which paths offer the highest potential impact given
                  your current alignment profile.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Download CTAs */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Take this to your board</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                size="lg"
                variant="outline"
                className="w-full bg-transparent"
                onClick={handleDownloadBoardPDF}
                disabled={!canDownloadBoardPDF || isDownloading}
              >
                {canDownloadBoardPDF ? (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    {isDownloading ? "Generating..." : "Download Board Summary PDF"}
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Upgrade to download
                  </>
                )}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full bg-transparent"
                onClick={handleDownloadInnovationPDF}
                disabled={!canDownloadInnovationPDF || isDownloading}
              >
                {canDownloadInnovationPDF ? (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    {isDownloading ? "Generating..." : "Download Innovation Summary PDF"}
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Upgrade to download
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Upgrade CTA */}
          {!canExplore && (
            <Card className="p-6 bg-primary/5 border-primary/30">
              <div className="text-center space-y-3">
                <h3 className="font-semibold text-lg">Unlock deeper innovation insights</h3>
                <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Upgrade to explore detailed action plans, implementation scenarios, and ongoing strategic advisory
                  support tailored to your organization.
                </p>
                <Button className="mt-2">
                  View Upgrade Options
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
