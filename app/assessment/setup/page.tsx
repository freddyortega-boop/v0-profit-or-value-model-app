"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, ArrowLeft, Target } from "lucide-react"
import Link from "next/link"

export default function SetupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    orgName: "",
    sector: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Store in session/state management
    sessionStorage.setItem("assessmentData", JSON.stringify({ ...formData }))
    router.push("/assessment/profile")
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
          <div className="text-sm text-muted-foreground">Step 1 of 8</div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[12.5%] transition-all duration-500" />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance">Let's start with a few basics about your organisation</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              This assessment helps Boards and executives understand whether their operating model supports their
              strategy. There are no right or wrong answers.
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@organization.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-12 bg-background border-border"
                />
                <p className="text-sm text-muted-foreground">We'll send your results to this address</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="orgName" className="text-base">
                  Organization Name
                </Label>
                <Input
                  id="orgName"
                  type="text"
                  placeholder="Your Organization"
                  value={formData.orgName}
                  onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  required
                  className="h-12 bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sector" className="text-base">
                  Which sector best describes your organisation?
                </Label>
                <Select value={formData.sector} onValueChange={(value) => setFormData({ ...formData, sector: value })}>
                  <SelectTrigger id="sector" className="h-12 bg-background border-border">
                    <SelectValue placeholder="Select your sector" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nfp">NFP / Charity</SelectItem>
                    <SelectItem value="ndis">NDIS provider</SelectItem>
                    <SelectItem value="aged-care">Aged Care provider</SelectItem>
                    <SelectItem value="community">Community Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Button type="button" variant="ghost" asChild>
                  <Link href="/">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Link>
                </Button>
                <Button type="submit" size="lg" className="px-8">
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </Card>

          <div className="bg-muted/30 border border-border rounded-lg p-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">First assessment is complimentary.</strong> You'll get a snapshot of
              your strategic alignment. Deeper modules and ongoing monitoring require a subscription.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
