"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, ArrowLeft, Target } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    orgSize: "",
    serviceFootprint: "",
  })

  useEffect(() => {
    // Verify previous step was completed
    const savedData = sessionStorage.getItem("assessmentData")
    if (!savedData) {
      router.push("/assessment/setup")
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const savedData = JSON.parse(sessionStorage.getItem("assessmentData") || "{}")

    const multipleServices = formData.serviceFootprint === "multi" || formData.serviceFootprint === "multi-region"

    sessionStorage.setItem(
      "assessmentData",
      JSON.stringify({
        ...savedData,
        ...formData,
        multipleServices,
      }),
    )
    router.push("/assessment/strategy")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">Strategic Alignment</span>
          </Link>
          <div className="text-sm text-muted-foreground">Step 2 of 8</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[25%] transition-all duration-500" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Organization Profile</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              A few basic details to help us tailor your assessment.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <Label htmlFor="orgSize" className="text-base">
                  What is the approximate size of your organisation?
                </Label>
                <Select
                  value={formData.orgSize}
                  onValueChange={(value) => setFormData({ ...formData, orgSize: value })}
                >
                  <SelectTrigger id="orgSize" className="h-12 bg-background border-border">
                    <SelectValue placeholder="Select organization size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Under $5m</SelectItem>
                    <SelectItem value="medium">$5m–$20m</SelectItem>
                    <SelectItem value="large">$20m+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="serviceFootprint" className="text-base">
                  How would you describe your service footprint?
                </Label>
                <Select
                  value={formData.serviceFootprint}
                  onValueChange={(value) => setFormData({ ...formData, serviceFootprint: value })}
                >
                  <SelectTrigger id="serviceFootprint" className="h-12 bg-background border-border">
                    <SelectValue placeholder="Select service footprint" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single core service</SelectItem>
                    <SelectItem value="multi">Multiple related services</SelectItem>
                    <SelectItem value="multi-region">Multiple services across regions or entities</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Button type="button" variant="ghost" asChild>
                  <Link href="/assessment/setup">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Link>
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="px-8"
                  disabled={!formData.orgSize || !formData.serviceFootprint}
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
