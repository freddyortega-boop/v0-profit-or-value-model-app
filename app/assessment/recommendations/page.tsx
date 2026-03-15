"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Target, Download, ArrowLeft, Sparkles, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { generateRecommendations } from "@/lib/recommendation-engine"

interface AssessmentData {
  orgName: string
  sector: string
  strategyClarityScore: number
  valueClarityScore: number
  sustainabilityScore: number
  capabilityScore: number
  weakestPillar: string
  biggestConstraint: string
  primaryOutcome: string
  multipleServices: boolean
  evidenceWeak: boolean
  processDrag: boolean
  customerEngagementWeak: boolean
  demandGrowing: boolean
  fundingFlat: boolean
  governanceOk: boolean
  strategicPriorities: string[]
}

export default function RecommendationsPage() {
  const router = useRouter()
  const [data, setData] = useState<AssessmentData | null>(null)
  const [recommendations, setRecommendations] = useState<any>(null)

  useEffect(() => {
    const savedData = sessionStorage.getItem("assessmentData")
    if (!savedData) {
      router.push("/assessment/setup")
      return
    }

    const parsed = JSON.parse(savedData) as AssessmentData
    setData(parsed)

    const scores = {
      strategy: Math.round((parsed.strategyClarityScore / 100) * 20),
      value: Math.round((parsed.valueClarityScore / 100) * 20),
      profit: Math.round((parsed.sustainabilityScore / 100) * 25),
      capability: Math.round((parsed.capabilityScore / 100) * 20),
      alignment: Math.round((parsed.strategyClarityScore / 100) * 15),
    }

    const flags = {
      multiple_services: parsed.multipleServices || false,
      evidence_weak: parsed.evidenceWeak || false,
      process_drag: parsed.processDrag || false,
      customer_engagement_weak: parsed.customerEngagementWeak || false,
      demand_growing: parsed.demandGrowing || false,
      funding_flat_or_declining: parsed.fundingFlat || false,
      cross_subsidy_present: false,
      cross_subsidy_planned: false,
      growth_ambition_high: false,
      funding_fragile: parsed.sustainabilityScore < 50,
      governance_ok: parsed.governanceOk !== false,
    }

    const differentiationScore = (parsed.valueClarityScore + parsed.strategyClarityScore) / 2
    const context = {
      sector: parsed.sector || "NFP",
      strategic_priorities: parsed.strategicPriorities || [],
      differentiation_potential:
        differentiationScore >= 70
          ? ("High" as const)
          : differentiationScore >= 50
            ? ("Medium" as const)
            : ("Low" as const),
    }

    console.log("[v0] Recommendation Engine Input:", { scores, flags, context })

    const results = generateRecommendations(scores, flags, context, 3)
    console.log("[v0] Recommendation Results:", results)

    setRecommendations(results)
  }, [router])

  if (!data || !recommendations) return null

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "configuration":
        return "text-primary"
      case "offering":
        return "text-chart-5"
      case "experience":
        return "text-chart-3"
      default:
        return "text-foreground"
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "configuration":
        return "bg-primary/20 text-primary"
      case "offering":
        return "bg-chart-5/20 text-chart-5"
      case "experience":
        return "bg-chart-3/20 text-chart-3"
      default:
        return "bg-muted text-muted-foreground"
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
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="space-y-8">
          <div className="space-y-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/assessment/results">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Results
              </Link>
            </Button>

            <h1 className="text-4xl md:text-5xl font-bold text-balance">
              Where You Could Innovate — Safely and Strategically
            </h1>
            <p className="text-xl text-muted-foreground text-balance leading-relaxed">
              Based on your results, these are the few innovation paths most likely to strengthen sustainability and
              differentiation — without undermining compliance or mission.
            </p>
          </div>

          {recommendations.recommended.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-bold">Recommended Innovation Paths</h2>
              </div>

              <div className="grid gap-6">
                {recommendations.recommended.map((rec: any, index: number) => (
                  <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-2xl font-bold">{rec.innovation.label}</h3>
                            <span
                              className={`text-xs px-2 py-1 rounded-full ${getCategoryBadge(rec.innovation.category)}`}
                            >
                              {rec.innovation.category}
                            </span>
                          </div>
                          <p className="text-muted-foreground leading-relaxed mb-4">{rec.why}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-primary">{rec.score.toFixed(1)}</div>
                          <div className="text-xs text-muted-foreground">Priority</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 py-3 border-t border-border">
                        <div className="text-center">
                          <div className="text-2xl font-semibold text-foreground">{rec.impact}/5</div>
                          <div className="text-sm text-muted-foreground">Impact</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-semibold text-foreground">{rec.confidence}/5</div>
                          <div className="text-sm text-muted-foreground">Confidence</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-semibold text-foreground">{rec.effort}/5</div>
                          <div className="text-sm text-muted-foreground">Effort</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 pt-4">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <CheckCircle2 className="w-5 h-5 text-chart-5" />
                            <h4 className="font-semibold">Explore</h4>
                          </div>
                          <ul className="space-y-2">
                            {rec.explore.map((item: string, i: number) => (
                              <li
                                key={i}
                                className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                              >
                                <span className="text-chart-5 mt-1">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <AlertCircle className="w-5 h-5 text-destructive" />
                            <h4 className="font-semibold">Avoid</h4>
                          </div>
                          <ul className="space-y-2">
                            {rec.avoid.map((item: string, i: number) => (
                              <li
                                key={i}
                                className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                              >
                                <span className="text-destructive mt-1">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4">
                        <Button className="w-full sm:w-auto">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Explore {rec.innovation.label} Ideas
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {recommendations.blocked.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-muted-foreground" />
                <h2 className="text-2xl font-bold">Not the right focus right now</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                These moves are unlikely to improve sustainability given your current constraints.
              </p>

              <div className="grid gap-4">
                {recommendations.blocked.map((blocked: any, index: number) => (
                  <Card key={index} className="p-6 bg-muted/30 border-muted">
                    <div className="flex items-start gap-4">
                      <AlertCircle className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{blocked.innovation.label}</h3>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${getCategoryBadge(blocked.innovation.category)}`}
                          >
                            {blocked.innovation.category}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{blocked.reason}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Advisory CTA */}
          <Card className="p-6 bg-primary/5 border-primary/30">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">Need help implementing these recommendations?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Book an advisory session to develop a detailed action plan tailored to your organization's context
                </p>
              </div>
              <Button size="lg" className="whitespace-nowrap">
                Book Advisory Session
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
