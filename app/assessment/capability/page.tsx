"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { ArrowRight, ArrowLeft, Target, Zap } from "lucide-react"
import Link from "next/link"
import { useAppStore } from "@/lib/store"
import { useResultsStore } from "@/lib/resultsStore"
import { runEngine } from "@/lib/engineSpec"
import { runInnovationEngine } from "@/lib/innovationEngine"
import type { AssessmentResponses } from "@/lib/engineSpec"

const CAPABILITY_PILLARS = [
  {
    id: "workforce",
    title: "Workforce Flexibility",
    description: "Can you scale your team up or down as needed?",
  },
  {
    id: "systems",
    title: "Systems Maturity",
    description: "Do your systems support efficient operations and decision-making?",
  },
  {
    id: "governance",
    title: "Governance Effectiveness",
    description: "How quickly can your Board make strategic decisions?",
  },
  {
    id: "risk",
    title: "Risk Visibility",
    description: "How well do you identify and manage operational risks?",
  },
]

export default function CapabilityPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    workforce: 3,
    systems: 3,
    governance: 3,
    risk: 3,
  })
  const { setPayload } = useResultsStore()
  const { setResponses, setResults } = useAppStore.getState()

  useEffect(() => {
    const savedData = sessionStorage.getItem("assessmentData")
    if (!savedData) {
      router.push("/assessment/setup")
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const savedData = JSON.parse(sessionStorage.getItem("assessmentData") || "{}")

    const responses: AssessmentResponses = {
      org: {
        name: savedData.orgName || "",
        sector:
          savedData.sector === "nfp"
            ? "NFP"
            : savedData.sector === "ndis"
              ? "NDIS"
              : savedData.sector === "aged-care"
                ? "AGED_CARE"
                : "COMMUNITY",
        sizeBand: savedData.orgSize === "small" ? "UNDER_5M" : savedData.orgSize === "medium" ? "5_20M" : "OVER_20M",
        serviceFootprint:
          savedData.serviceFootprint === "single"
            ? "SINGLE"
            : savedData.serviceFootprint === "multi"
              ? "MULTI"
              : "GROUP",
        assessmentDateISO: new Date().toISOString(),
      },
      strategy: {
        priorities: [savedData.priority1 || "", savedData.priority2 || "", savedData.priority3 || ""].filter(Boolean),
        prioritiesSpecific: savedData.priority1?.length > 20 || false,
        outcomesMeasurable: savedData.primaryOutcome ? true : false,
        boardAlignment1to5: savedData.boardAlignment || 3,
        reviewedWithin24Months: savedData.strategyReviewed === "yes",
        biggestConstraint:
          savedData.biggestConstraint === "funding"
            ? "FUNDING"
            : savedData.biggestConstraint === "workforce"
              ? "WORKFORCE"
              : savedData.biggestConstraint === "systems"
                ? "SYSTEMS"
                : "GOVERNANCE",
      },
      value: {
        evidenceStrength:
          savedData.evidenceStrength === "strong" ? "STRONG" : savedData.evidenceStrength === "weak" ? "WEAK" : "MIXED",
        valueHardToEvidence: savedData.hardestOutcomes?.length > 50 ? "OUTCOMES" : "NONE",
      },
      profit: {
        revenueReliability1to5:
          savedData.revenueReliability === "high" ? 5 : savedData.revenueReliability === "medium" ? 3 : 1,
        costPredictability1to5: savedData.costVolatility === "low" ? 5 : savedData.costVolatility === "medium" ? 3 : 1,
        knowsLossServices:
          savedData.lossServices === "none" ? "NO" : savedData.lossServices === "unsure" ? "UNSURE" : "YES",
        crossSubsidy: savedData.crossSubsidization ? "INTENTIONAL" : "NO",
        demandGrowing: savedData.demandTrend === "growing",
        fundingFlatOrDeclining: savedData.fundingTrend === "flat" || savedData.fundingTrend === "declining",
      },
      capability: {
        workforceFlex1to5: formData.workforce,
        systemsMaturity1to5: formData.systems,
        governanceEffectiveness1to5: formData.governance,
        riskVisibility1to5: formData.risk,
        processDrag: savedData.processEfficiency === "inefficient",
      },
    }

    setResponses(responses)

    const { scores, constraints, tensions } = runEngine(responses)
    const innovation = runInnovationEngine({ responses, scores, constraints })

    const results = {
      scores,
      constraints,
      tensions: tensions.slice(0, 3),
      innovation,
    }

    setResults(results)

    setPayload({ responses, results })

    sessionStorage.setItem("assessmentData", JSON.stringify({ ...responses, results }))

    router.push("/results")
  }

  const updateScore = (pillar: string, value: number) => {
    setFormData({ ...formData, [pillar]: value })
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
          <div className="text-sm text-muted-foreground">Step 6 of 8</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="mb-8">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[75%] transition-all duration-500" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Delivery & Capability</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Rate your organizational capabilities across key operational pillars.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-8">
              {CAPABILITY_PILLARS.map((pillar) => (
                <div key={pillar.id} className="space-y-4">
                  <div>
                    <Label className="text-base">{pillar.title}</Label>
                    <p className="text-sm text-muted-foreground mt-1">{pillar.description}</p>
                  </div>

                  <div className="bg-background/50 p-4 rounded-lg border border-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Low capability</span>
                      <span className="text-2xl font-bold text-primary">
                        {formData[pillar.id as keyof typeof formData]}/5
                      </span>
                      <span className="text-sm text-muted-foreground">High capability</span>
                    </div>
                    <Slider
                      value={[formData[pillar.id as keyof typeof formData]]}
                      onValueChange={([value]) => updateScore(pillar.id, value)}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>
              ))}

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 flex gap-3">
                <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-foreground leading-relaxed">
                    <strong>Almost there!</strong> Your capability assessment will help identify which constraints are
                    limiting your strategic execution.
                  </p>
                </div>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Button type="button" variant="ghost" asChild>
                  <Link href="/assessment/profit-model">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Link>
                </Button>
                <Button type="submit" size="lg" className="px-8">
                  View Results
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
