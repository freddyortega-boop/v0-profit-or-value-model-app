"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowRight, ArrowLeft, Target, AlertTriangle } from "lucide-react"
import Link from "next/link"

const LOSS_SERVICES = [
  { id: "none", label: "None - all services are profitable or break-even" },
  { id: "some", label: "Some services operate at a loss" },
  { id: "many", label: "Many services require cross-subsidization" },
  { id: "unsure", label: "Unsure / not tracked at service level" },
]

export default function ProfitModelPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    revenueReliability: "",
    costVolatility: "",
    crossSubsidization: false,
    lossServices: "",
    fundingTrend: "",
    processEfficiency: "",
  })

  useEffect(() => {
    const savedData = sessionStorage.getItem("assessmentData")
    if (!savedData) {
      router.push("/assessment/setup")
    }
  }, []) // Remove router from dependency array to prevent infinite loop

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const savedData = JSON.parse(sessionStorage.getItem("assessmentData") || "{}")

    // Calculate sustainability pressure indicator
    const reliabilityScore =
      formData.revenueReliability === "high" ? 35 : formData.revenueReliability === "medium" ? 20 : 5
    const volatilityScore = formData.costVolatility === "low" ? 35 : formData.costVolatility === "medium" ? 20 : 5
    const subsidizationPenalty = formData.crossSubsidization ? -10 : 0
    const lossPenalty = formData.lossServices === "many" ? -15 : formData.lossServices === "some" ? -5 : 0

    const sustainabilityScore = Math.max(
      0,
      Math.min(100, reliabilityScore + volatilityScore + subsidizationPenalty + lossPenalty),
    )

    const fundingFlat = formData.fundingTrend === "flat" || formData.fundingTrend === "declining"
    const processDrag = formData.processEfficiency === "inefficient"

    sessionStorage.setItem(
      "assessmentData",
      JSON.stringify({
        ...savedData,
        ...formData,
        sustainabilityScore,
        fundingFlat,
        processDrag,
      }),
    )
    router.push("/assessment/capability")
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
          <div className="text-sm text-muted-foreground">Step 5 of 8</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="mb-8">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[62.5%] transition-all duration-500" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Profit / Funding Model</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Let's understand your funding sustainability and cost structure.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <Label className="text-base">Revenue Reliability</Label>
                <p className="text-sm text-muted-foreground">How predictable is your funding?</p>
                <RadioGroup
                  value={formData.revenueReliability}
                  onValueChange={(value) => setFormData({ ...formData, revenueReliability: value })}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-4 rounded-lg border border-border">
                    <RadioGroupItem value="high" id="rev-high" />
                    <Label htmlFor="rev-high" className="cursor-pointer flex-1">
                      <div className="font-medium">High</div>
                      <div className="text-sm text-muted-foreground">Multi-year contracts, stable funding base</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-4 rounded-lg border border-border">
                    <RadioGroupItem value="medium" id="rev-medium" />
                    <Label htmlFor="rev-medium" className="cursor-pointer flex-1">
                      <div className="font-medium">Medium</div>
                      <div className="text-sm text-muted-foreground">Annual cycles, some variability</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-4 rounded-lg border border-border">
                    <RadioGroupItem value="low" id="rev-low" />
                    <Label htmlFor="rev-low" className="cursor-pointer flex-1">
                      <div className="font-medium">Low</div>
                      <div className="text-sm text-muted-foreground">Project-based, uncertain renewal</div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Cost Volatility</Label>
                <p className="text-sm text-muted-foreground">How much do your operating costs fluctuate?</p>
                <RadioGroup
                  value={formData.costVolatility}
                  onValueChange={(value) => setFormData({ ...formData, costVolatility: value })}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-4 rounded-lg border border-border">
                    <RadioGroupItem value="low" id="cost-low" />
                    <Label htmlFor="cost-low" className="cursor-pointer flex-1">
                      <div className="font-medium">Low</div>
                      <div className="text-sm text-muted-foreground">Predictable, stable costs</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-4 rounded-lg border border-border">
                    <RadioGroupItem value="medium" id="cost-medium" />
                    <Label htmlFor="cost-medium" className="cursor-pointer flex-1">
                      <div className="font-medium">Medium</div>
                      <div className="text-sm text-muted-foreground">Some seasonal variation</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-4 rounded-lg border border-border">
                    <RadioGroupItem value="high" id="cost-high" />
                    <Label htmlFor="cost-high" className="cursor-pointer flex-1">
                      <div className="font-medium">High</div>
                      <div className="text-sm text-muted-foreground">Significant fluctuations, hard to forecast</div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <label
                  htmlFor="cross-subsidization"
                  className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                    formData.crossSubsidization
                      ? "bg-primary/10 border-primary"
                      : "bg-background/50 border-border hover:border-primary/50"
                  }`}
                >
                  <Checkbox
                    id="cross-subsidization"
                    checked={formData.crossSubsidization}
                    onCheckedChange={(checked) => setFormData({ ...formData, crossSubsidization: !!checked })}
                  />
                  <div className="flex-1">
                    <span className="cursor-pointer font-medium">Cross-subsidization Present</span>
                    <p className="text-sm text-muted-foreground mt-1">
                      Some services or programs subsidize others to maintain overall operations
                    </p>
                  </div>
                </label>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Services Operating at a Loss</Label>
                <RadioGroup
                  value={formData.lossServices}
                  onValueChange={(value) => setFormData({ ...formData, lossServices: value })}
                  className="space-y-2"
                >
                  {LOSS_SERVICES.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border"
                    >
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="cursor-pointer flex-1">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Funding Trend</Label>
                <p className="text-sm text-muted-foreground">How has your funding changed recently?</p>
                <RadioGroup
                  value={formData.fundingTrend}
                  onValueChange={(value) => setFormData({ ...formData, fundingTrend: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="growing" id="funding-growing" />
                    <Label htmlFor="funding-growing" className="cursor-pointer flex-1">
                      Growing - Increasing over time
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="flat" id="funding-flat" />
                    <Label htmlFor="funding-flat" className="cursor-pointer flex-1">
                      Flat - Staying about the same
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="declining" id="funding-declining" />
                    <Label htmlFor="funding-declining" className="cursor-pointer flex-1">
                      Declining - Decreasing over time
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Process Efficiency</Label>
                <p className="text-sm text-muted-foreground">How efficient are your operational processes?</p>
                <RadioGroup
                  value={formData.processEfficiency}
                  onValueChange={(value) => setFormData({ ...formData, processEfficiency: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="efficient" id="process-efficient" />
                    <Label htmlFor="process-efficient" className="cursor-pointer flex-1">
                      Efficient - Streamlined with minimal waste
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="inefficient" id="process-inefficient" />
                    <Label htmlFor="process-inefficient" className="cursor-pointer flex-1">
                      Inefficient - Bureaucratic with process drag
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {(formData.revenueReliability === "low" || formData.costVolatility === "high") && (
                <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground leading-relaxed">
                    Your responses indicate potential sustainability pressure. The results will highlight this as an
                    area requiring attention.
                  </p>
                </div>
              )}

              <div className="pt-6 flex items-center justify-between">
                <Button type="button" variant="ghost" asChild>
                  <Link href="/assessment/value-model">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Link>
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="px-8"
                  disabled={
                    !formData.revenueReliability ||
                    !formData.costVolatility ||
                    !formData.lossServices ||
                    !formData.fundingTrend ||
                    !formData.processEfficiency
                  }
                >
                  Continue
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
