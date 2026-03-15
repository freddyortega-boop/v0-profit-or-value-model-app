"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { AssessmentResult } from "./types"

interface AssessmentContextType {
  assessmentResult: AssessmentResult | null
  setAssessmentResult: (result: AssessmentResult) => void
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined)

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null)

  return (
    <AssessmentContext.Provider value={{ assessmentResult, setAssessmentResult }}>
      {children}
    </AssessmentContext.Provider>
  )
}

export function useAssessment() {
  const context = useContext(AssessmentContext)
  if (context === undefined) {
    throw new Error("useAssessment must be used within an AssessmentProvider")
  }
  return context
}
