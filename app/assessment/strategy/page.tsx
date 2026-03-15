"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { ArrowRight, ArrowLeft, Target, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function StrategyPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    priority1: "",
    priority2: "",
    priority3: "",
    primaryOutcome: "",
    biggestConstraint: "",
    boardAlignment: 3,
    strategyReviewed: "",
  })

  useEffect(() => {
    const savedData = sessionStorage.getItem("assessmentData")
    if (!savedData) {
      router.push("/assessment/setup")
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const savedData = JSON.parse(sessionStorage.getItem("assessmentData") || "{}")

    // Calculate strategy clarity score
    const hasAllPriorities = formData.priority1 && formData.priority2 && formData.priority3
    const hasOutcome = formData.primaryOutcome
    const hasConstraint = formData.biggestConstraint
    const hasReview = formData.strategyReviewed === "yes"
    const alignmentScore = formData.boardAlignment * 20

    const clarityScore = Math.round(
      (hasAllPriorities ? 25 : 0) +
        (hasOutcome ? 20 : 0) +
        (hasConstraint ? 15 : 0) +
        (hasReview ? 15 : 0) +
        alignmentScore * 0.25,
    )

    const strategicPriorities = [
      formData.priority1.toLowerCase(),
      formData.priority2.toLowerCase(),
      formData.priority3.toLowerCase(),
    ]

    const hasQualityPriority = strategicPriorities.some(
      (p) => p.includes("quality") || p.includes("outcome") || p.includes("impact"),
    )

    sessionStorage.setItem(
      "assessmentData",
      JSON.stringify({
        ...savedData,
        ...formData,
        strategyClarityScore: clarityScore,
        strategicPriorities: hasQualityPriority ? ["quality"] : [],
      }),
    )
    router.push("/assessment/value-model")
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
          <div className="text-sm text-muted-foreground">Step 3 of 8</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="mb-8">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[37.5%] transition-all duration-500" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Strategy Clarity</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Let's understand your strategic direction and how clear it is across your organisation.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <Label className="text-base">
                  What are your organisation's top three strategic priorities right now?
                </Label>
                <div className="space-y-3">
                  <Textarea
                    placeholder="Priority 1"
                    value={formData.priority1}
                    onChange={(e) => setFormData({ ...formData, priority1: e.target.value })}
                    className="min-h-[80px] bg-background border-border resize-none"
                    required
                  />
                  <Textarea
                    placeholder="Priority 2"
                    value={formData.priority2}
                    onChange={(e) => setFormData({ ...formData, priority2: e.target.value })}
                    className="min-h-[80px] bg-background border-border resize-none"
                    required
                  />
                  <Textarea
                    placeholder="Priority 3"
                    value={formData.priority3}
                    onChange={(e) => setFormData({ ...formData, priority3: e.target.value })}
                    className="min-h-[80px] bg-background border-border resize-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="primaryOutcome" className="text-base">
                  What outcome matters most to your Board and funders?
                </Label>
                <Select
                  value={formData.primaryOutcome}
                  onValueChange={(value) => setFormData({ ...formData, primaryOutcome: value })}
                >
                  <SelectTrigger id="primaryOutcome" className="h-12 bg-background border-border">
                    <SelectValue placeholder="Select primary outcome" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="outcomes">Improved participant outcomes</SelectItem>
                    <SelectItem value="quality">Service quality and safety</SelectItem>
                    <SelectItem value="sustainability">Financial sustainability</SelectItem>
                    <SelectItem value="workforce">Workforce stability</SelectItem>
                    <SelectItem value="growth">Growth / access</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="biggestConstraint" className="text-base">
                  Which factor most constrains your strategy today?
                </Label>
                <Select
                  value={formData.biggestConstraint}
                  onValueChange={(value) => setFormData({ ...formData, biggestConstraint: value })}
                >
                  <SelectTrigger id="biggestConstraint" className="h-12 bg-background border-border">
                    <SelectValue placeholder="Select biggest constraint" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="funding">Funding pressure</SelectItem>
                    <SelectItem value="workforce">Workforce availability</SelectItem>
                    <SelectItem value="systems">Systems and processes</SelectItem>
                    <SelectItem value="governance">Governance / decision-making</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-base">How aligned is your Board on current strategy?</Label>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-border space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Not aligned</span>
                    <span className="text-2xl font-bold text-primary">{formData.boardAlignment}</span>
                    <span className="text-sm text-muted-foreground">Very aligned</span>
                  </div>
                  <Slider
                    value={[formData.boardAlignment]}
                    onValueChange={([value]) => setFormData({ ...formData, boardAlignment: value })}
                    max={5}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Has your strategy been reviewed in the last 24 months?</Label>
                <RadioGroup
                  value={formData.strategyReviewed}
                  onValueChange={(value) => setFormData({ ...formData, strategyReviewed: value })}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2 bg-background/50 px-4 py-3 rounded-lg border border-border flex-1">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="cursor-pointer flex-1">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 bg-background/50 px-4 py-3 rounded-lg border border-border flex-1">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="cursor-pointer flex-1">
                      No
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 flex gap-3">
                <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground leading-relaxed">
                  Your responses will help us calculate your Strategy Clarity Score and identify potential alignment
                  gaps between your stated priorities and operational reality.
                </p>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Button type="button" variant="ghost" asChild>
                  <Link href="/assessment/profile">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Link>
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="px-8"
                  disabled={
                    !formData.priority1 ||
                    !formData.priority2 ||
                    !formData.priority3 ||
                    !formData.primaryOutcome ||
                    !formData.biggestConstraint ||
                    !formData.strategyReviewed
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
