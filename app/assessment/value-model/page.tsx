"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowRight, ArrowLeft, Target, Users, Activity, TrendingUp } from "lucide-react"
import Link from "next/link"

const BENEFICIARY_OPTIONS = [
  { id: "clients", label: "Direct service recipients/clients", icon: Users },
  { id: "families", label: "Families and carers", icon: Users },
  { id: "community", label: "Broader community", icon: Activity },
  { id: "system", label: "System/sector improvement", icon: TrendingUp },
  { id: "workforce", label: "Workforce development", icon: Activity },
]

const ACTIVITY_OPTIONS = [
  { id: "direct-service", label: "Direct service delivery" },
  { id: "advocacy", label: "Advocacy and systems change" },
  { id: "capacity-building", label: "Capacity building and training" },
  { id: "research", label: "Research and evaluation" },
  { id: "coordination", label: "Service coordination" },
  { id: "prevention", label: "Prevention and early intervention" },
]

export default function ValueModelPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    primaryBeneficiaries: [] as string[],
    valueActivities: [] as string[],
    hardestOutcomes: "",
    evidenceStrength: "",
    customerEngagement: "",
    demandTrend: "",
  })

  useEffect(() => {
    const savedData = sessionStorage.getItem("assessmentData")
    if (!savedData) {
      router.push("/assessment/setup")
    }
  }, []) // Remove router from dependencies to prevent infinite loop

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const savedData = JSON.parse(sessionStorage.getItem("assessmentData") || "{}")

    // Calculate value clarity indicator
    const hasMultipleBeneficiaries = formData.primaryBeneficiaries.length >= 2
    const hasMultipleActivities = formData.valueActivities.length >= 2
    const hasOutcomeInsights = formData.hardestOutcomes.length > 50

    const valueClarity = Math.round(
      (hasMultipleBeneficiaries ? 35 : 20) + (hasMultipleActivities ? 35 : 20) + (hasOutcomeInsights ? 30 : 10),
    )

    const evidenceWeak = formData.evidenceStrength === "weak"
    const customerEngagementWeak = formData.customerEngagement === "weak"
    const demandGrowing = formData.demandTrend === "growing"

    sessionStorage.setItem(
      "assessmentData",
      JSON.stringify({
        ...savedData,
        ...formData,
        valueClarityScore: valueClarity,
        evidenceWeak,
        customerEngagementWeak,
        demandGrowing,
      }),
    )
    router.push("/assessment/profit-model")
  }

  const toggleBeneficiary = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      primaryBeneficiaries: prev.primaryBeneficiaries.includes(id)
        ? prev.primaryBeneficiaries.filter((b) => b !== id)
        : [...prev.primaryBeneficiaries, id],
    }))
  }

  const toggleActivity = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      valueActivities: prev.valueActivities.includes(id)
        ? prev.valueActivities.filter((a) => a !== id)
        : [...prev.valueActivities, id],
    }))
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
          <div className="text-sm text-muted-foreground">Step 4 of 8</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="mb-8">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[50%] transition-all duration-500" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Value Model</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Let's map where your organization creates value and for whom.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <Label className="text-base">Primary Beneficiaries</Label>
                <p className="text-sm text-muted-foreground">
                  Who benefits most from your work? Select all that apply.
                </p>

                <div className="grid gap-3">
                  {BENEFICIARY_OPTIONS.map((option) => {
                    const Icon = option.icon
                    const isChecked = formData.primaryBeneficiaries.includes(option.id)
                    return (
                      <div
                        key={option.id}
                        className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
                          isChecked
                            ? "bg-primary/10 border-primary"
                            : "bg-background/50 border-border hover:border-primary/50"
                        }`}
                      >
                        <Checkbox checked={isChecked} onCheckedChange={() => toggleBeneficiary(option.id)} />
                        <Icon className="w-5 h-5 text-primary" />
                        <Label
                          htmlFor={`beneficiary-${option.id}`}
                          className="flex-1 cursor-pointer"
                          onClick={() => toggleBeneficiary(option.id)}
                        >
                          {option.label}
                        </Label>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base">Activities Creating Most Value</Label>
                <p className="text-sm text-muted-foreground">
                  What activities drive the greatest impact? Select all that apply.
                </p>

                <div className="grid gap-3">
                  {ACTIVITY_OPTIONS.map((option) => {
                    const isChecked = formData.valueActivities.includes(option.id)
                    return (
                      <div
                        key={option.id}
                        className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
                          isChecked
                            ? "bg-primary/10 border-primary"
                            : "bg-background/50 border-border hover:border-primary/50"
                        }`}
                      >
                        <Checkbox checked={isChecked} onCheckedChange={() => toggleActivity(option.id)} />
                        <Label
                          htmlFor={`activity-${option.id}`}
                          className="flex-1 cursor-pointer"
                          onClick={() => toggleActivity(option.id)}
                        >
                          {option.label}
                        </Label>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hardestOutcomes" className="text-base">
                  Outcomes Hardest to Evidence
                </Label>
                <Textarea
                  id="hardestOutcomes"
                  placeholder="Describe the outcomes that are most difficult to measure or demonstrate..."
                  value={formData.hardestOutcomes}
                  onChange={(e) => setFormData({ ...formData, hardestOutcomes: e.target.value })}
                  className="min-h-[120px] bg-background border-border resize-none"
                  required
                />
                <p className="text-sm text-muted-foreground">
                  This helps us understand measurement and reporting challenges
                </p>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Evidence Strength</Label>
                <p className="text-sm text-muted-foreground">How strong is your evidence base for outcomes?</p>
                <RadioGroup
                  value={formData.evidenceStrength}
                  onValueChange={(value) => setFormData({ ...formData, evidenceStrength: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="strong" id="evidence-strong" />
                    <Label htmlFor="evidence-strong" className="cursor-pointer flex-1">
                      Strong - Clear data and outcomes tracking
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="weak" id="evidence-weak" />
                    <Label htmlFor="evidence-weak" className="cursor-pointer flex-1">
                      Weak - Limited evidence or measurement
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Customer/Participant Engagement</Label>
                <p className="text-sm text-muted-foreground">How well do you engage with service users?</p>
                <RadioGroup
                  value={formData.customerEngagement}
                  onValueChange={(value) => setFormData({ ...formData, customerEngagement: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="strong" id="engagement-strong" />
                    <Label htmlFor="engagement-strong" className="cursor-pointer flex-1">
                      Strong - Regular feedback and co-design
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="weak" id="engagement-weak" />
                    <Label htmlFor="engagement-weak" className="cursor-pointer flex-1">
                      Weak - Limited engagement mechanisms
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Demand Trend</Label>
                <p className="text-sm text-muted-foreground">How is demand for your services changing?</p>
                <RadioGroup
                  value={formData.demandTrend}
                  onValueChange={(value) => setFormData({ ...formData, demandTrend: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="growing" id="demand-growing" />
                    <Label htmlFor="demand-growing" className="cursor-pointer flex-1">
                      Growing - Increasing demand
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="stable" id="demand-stable" />
                    <Label htmlFor="demand-stable" className="cursor-pointer flex-1">
                      Stable - Consistent demand
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-background/50 px-4 py-3 rounded-lg border border-border">
                    <RadioGroupItem value="declining" id="demand-declining" />
                    <Label htmlFor="demand-declining" className="cursor-pointer flex-1">
                      Declining - Decreasing demand
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Button type="button" variant="ghost" asChild>
                  <Link href="/assessment/strategy">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Link>
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="px-8"
                  disabled={
                    formData.primaryBeneficiaries.length === 0 ||
                    formData.valueActivities.length === 0 ||
                    !formData.hardestOutcomes ||
                    !formData.evidenceStrength ||
                    !formData.customerEngagement ||
                    !formData.demandTrend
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
