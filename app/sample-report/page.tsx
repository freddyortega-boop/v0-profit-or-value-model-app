"use client"

import { sampleNDISReport, sampleAgedCareHomeCareReport, sampleAgedCareResidentialReport } from "./sampleData"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import { ReportIntro } from "@/components/report-intro"
import { BoardDiscussionPrompts } from "@/components/board-discussion-prompts"

export default function SampleReportPage() {
  const [selectedSector, setSelectedSector] = useState<"NDIS" | "HOME_CARE" | "RESIDENTIAL">("NDIS")
  const currentReport =
    selectedSector === "NDIS"
      ? sampleNDISReport
      : selectedSector === "HOME_CARE"
        ? sampleAgedCareHomeCareReport
        : sampleAgedCareResidentialReport

  const { responses, results } = currentReport
  const { scores, tensions } = results

  const innovation = results.innovation
  const recs = innovation?.recommendations ?? []
  const blocked = innovation?.blocked ?? []

  const careSetting = responses.agedCareContext?.setting
  const agedCareSetting =
    responses.agedCareContext?.setting === "HOME_CARE"
      ? "Home Care"
      : responses.agedCareContext?.setting === "RESIDENTIAL"
        ? "Residential"
        : null

  const constraints = results.constraints

  const formatConstraint = (label: string, state: "HIGH" | "MEDIUM" | "LOW", note?: string) => (
    <div className="flex items-start justify-between gap-3" key={label}>
      <div>
        <div className="text-sm font-medium">{label}</div>
        {note && <div className="text-xs text-muted-foreground mt-0.5">{note}</div>}
      </div>
      <span
        className={["text-xs font-medium px-2 py-1 rounded-md border", state === "HIGH" ? "bg-muted" : ""].join(" ")}
      >
        {state}
      </span>
    </div>
  )

  const fundingState: "HIGH" | "MEDIUM" | "LOW" = constraints?.fundingFragile
    ? "HIGH"
    : scores.profit <= 12
      ? "MEDIUM"
      : "LOW"

  const systemsState: "HIGH" | "MEDIUM" | "LOW" = constraints?.systemsImmature
    ? "HIGH"
    : scores.capability <= 12
      ? "MEDIUM"
      : "LOW"

  const processState: "HIGH" | "MEDIUM" | "LOW" = constraints?.highProcessDrag ? "HIGH" : "MEDIUM"

  const evidenceState: "HIGH" | "MEDIUM" | "LOW" = constraints?.evidenceWeak
    ? "HIGH"
    : scores.value <= 12
      ? "MEDIUM"
      : "LOW"

  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <main className="p-10 max-w-3xl mx-auto">
        {/* Organization header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary mb-4">
            Sample Report
          </div>

          <div className="flex gap-2 mb-4 flex-wrap">
            <Button
              variant={selectedSector === "NDIS" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSector("NDIS")}
            >
              NDIS Sample
            </Button>
            <Button
              variant={selectedSector === "HOME_CARE" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSector("HOME_CARE")}
            >
              Aged Care Home Care
            </Button>
            <Button
              variant={selectedSector === "RESIDENTIAL" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSector("RESIDENTIAL")}
            >
              Aged Care Residential
            </Button>
          </div>

          <h1 className="text-3xl font-bold mb-2">Board Alignment Summary</h1>
          <p className="text-sm text-muted-foreground">
            {responses.org.name} • {responses.org.sector.replace("_", " ")} •{" "}
            {new Date(responses.org.assessmentDateISO).toLocaleDateString("en-AU", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          {agedCareSetting && <p className="text-sm text-muted-foreground mt-1">Setting: {agedCareSetting}</p>}
        </div>

        <ReportIntro sector={responses.org.sector} careSetting={careSetting} />

        {/* Overall score card */}
        <div className="border border-border rounded-xl p-6 mb-6 bg-card">
          <div className="text-sm text-muted-foreground mb-1">Overall Alignment Score</div>
          <div className="text-5xl font-bold mb-2">{scores.total}</div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-sm font-medium">
            {scores.ratingBand.replaceAll("_", " ")}
          </div>
          {scores.weakestLinkCapApplied && (
            <div className="mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
              <strong>Note:</strong> Overall score capped at 75 due to capability constraint (
              {scores.weakestCapabilityPillar?.toLowerCase()} scored ≤2/5).
            </div>
          )}
        </div>

        {/* Pillar scores table */}
        <div className="border border-border rounded-xl p-6 mb-6 bg-card">
          <h2 className="text-lg font-semibold mb-4">Pillar Scores</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Strategy Clarity</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(scores.strategy / 20) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono w-12 text-right">{scores.strategy}/20</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Value Model</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(scores.value / 20) * 100}%` }} />
                </div>
                <span className="text-sm font-mono w-12 text-right">{scores.value}/20</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Profit/Funding Model</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(scores.profit / 25) * 100}%` }} />
                </div>
                <span className="text-sm font-mono w-12 text-right">{scores.profit}/25</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Capability</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(scores.capability / 20) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono w-12 text-right">{scores.capability}/20</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Board Alignment</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(scores.alignment / 15) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono w-12 text-right">{scores.alignment}/15</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Constraints section */}
        {constraints && (
          <div className="border rounded-xl p-4 mb-6">
            <h2 className="font-semibold mb-2">Key constraints detected</h2>
            <p className="text-sm text-muted-foreground mb-4">
              These factors are most likely to limit delivery and sustainability in the next 90 days.
            </p>

            <div className="space-y-3">
              {formatConstraint(
                "Funding fragility",
                fundingState,
                fundingState === "HIGH"
                  ? "Revenue reliability and/or pricing pressure is constraining delivery."
                  : fundingState === "MEDIUM"
                    ? "Funding is workable, but sensitive to utilisation and cost movement."
                    : "Funding appears stable enough to support focused improvements.",
              )}

              {formatConstraint(
                "Systems maturity",
                systemsState,
                systemsState === "HIGH"
                  ? "Systems and workflows are adding friction or limiting visibility."
                  : systemsState === "MEDIUM"
                    ? "Systems are partly effective, but gaps increase admin effort."
                    : "Systems support delivery with minimal friction.",
              )}

              {formatConstraint(
                "Process drag",
                processState,
                processState === "HIGH"
                  ? "Manual steps and handoffs are consuming frontline capacity."
                  : "Some inefficiency is present; prioritise quick workflow wins.",
              )}

              {formatConstraint(
                "Evidence strength",
                evidenceState,
                evidenceState === "HIGH"
                  ? "Outcomes and impact evidence is inconsistent or hard to present."
                  : evidenceState === "MEDIUM"
                    ? "Evidence exists but is not consistently packaged for decisions."
                    : "Evidence is strong and supports funding and quality discussions.",
              )}
            </div>
          </div>
        )}

        {/* Top tensions */}
        <div className="border border-border rounded-xl p-6 mb-6 bg-card">
          <h2 className="text-lg font-semibold mb-4">Top 3 Strategic Tensions</h2>
          <div className="space-y-4">
            {tensions.slice(0, 3).map((t, idx) => (
              <div key={t.id} className="pb-4 border-b border-border last:border-b-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm mb-1">{t.title}</div>
                    <div className="text-sm text-muted-foreground leading-relaxed">{t.detail}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border rounded-xl p-6 mb-6 bg-card">
          <h2 className="text-lg font-semibold mb-4">Innovation paths most likely to make a difference</h2>
          <div className="space-y-6">
            {recs.slice(0, 3).map((rec) => (
              <div key={rec.id} className="pb-6 border-b border-border last:border-b-0 last:pb-0">
                <div className="flex items-start gap-2 mb-2">
                  <div className="flex-shrink-0 w-5 h-5 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    {rec.priorityRank}
                  </div>
                  <h3 className="font-semibold text-sm">{rec.label}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{rec.why}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-semibold text-foreground mb-2">Explore</div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {rec.explore.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">•</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground mb-2">Avoid</div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {rec.avoid.slice(0, 2).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-destructive mt-0.5">•</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {blocked.length > 0 && (
            <div className="mt-6 pt-6 border-t border-border">
              <h3 className="text-sm font-semibold mb-3">Not the right focus right now</h3>
              <div className="space-y-2">
                {blocked.slice(0, 2).map((blk) => (
                  <div key={blk.id} className="flex items-start gap-2 text-xs">
                    <span className="font-medium text-foreground">{blk.label}:</span>
                    <span className="text-muted-foreground leading-relaxed">{blk.reason}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Note about sample availability */}
        <p className="text-sm text-muted-foreground mt-4 mb-6">
          Sample reports are currently available for NDIS and Aged Care providers. For community and other
          not-for-profit organisations, the structure is the same, but outputs reflect the specific funding and delivery
          context entered during assessment.
        </p>

        {/* BoardDiscussionPrompts at the end of report */}
        <BoardDiscussionPrompts sector={responses.org.sector} careSetting={careSetting} />

        {/* Disclaimer footer */}
        <div className="text-xs text-muted-foreground leading-relaxed p-4 bg-muted/50 rounded-lg">
          <strong>Disclaimer:</strong> This is a guidance tool based on self-reported assessment responses. Results
          should be validated with your finance, service delivery, and risk management leads before making strategic
          decisions. Not a substitute for professional advice.
        </div>

        {/* CTA to start real assessment */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground mb-4">Ready to assess your organization?</p>
          <Button size="lg" asChild>
            <Link href="/assessment/setup">Start Your Assessment</Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
