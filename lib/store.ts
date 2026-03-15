import { create } from "zustand"
import type {
  AssessmentResponses as ImportedAssessmentResponses,
  ComputedResults as ImportedComputedResults,
} from "./types"

export interface PillarScore {
  name: string
  score: number
  maxScore: number
  percentage: number
}

export interface Tension {
  title: string
  description: string
  severity: "high" | "medium" | "low"
}

export interface InnovationOpportunity {
  id: string
  title: string
  description: string
  category: "value" | "profit" | "capability" | "strategy"
  impact: "high" | "medium" | "low"
  effort: "high" | "medium" | "low"
  score: number
  isPrimary: boolean
  isBlocked: boolean
  blockReason?: string
  next90Days?: {
    actions: string[]
    owner: string
    boardDecision: boolean
  }
}

interface AssessmentStore {
  responses: ImportedAssessmentResponses | null
  results: ImportedComputedResults | null

  setResponses: (responses: ImportedAssessmentResponses) => void
  setResults: (results: ImportedComputedResults) => void
  reset: () => void
}

export const useAssessmentStore = create<AssessmentStore>((set) => {
  // Load initial state from sessionStorage if available
  let initialState = { responses: null, results: null }

  if (typeof window !== "undefined") {
    try {
      const stored = sessionStorage.getItem("careonyx_assessment_state")
      if (stored) {
        initialState = JSON.parse(stored)
      }
    } catch (error) {
      console.error("[v0] Failed to load assessment state from sessionStorage:", error)
    }
  }

  return {
    ...initialState,

    setResponses: (responses) => {
      set({ responses })
      if (typeof window !== "undefined") {
        try {
          const current = JSON.parse(sessionStorage.getItem("careonyx_assessment_state") || "{}")
          sessionStorage.setItem("careonyx_assessment_state", JSON.stringify({ ...current, responses }))
        } catch (error) {
          console.error("[v0] Failed to save responses to sessionStorage:", error)
        }
      }
    },

    setResults: (results) => {
      set({ results })
      if (typeof window !== "undefined") {
        try {
          const current = JSON.parse(sessionStorage.getItem("careonyx_assessment_state") || "{}")
          sessionStorage.setItem("careonyx_assessment_state", JSON.stringify({ ...current, results }))
        } catch (error) {
          console.error("[v0] Failed to save results to sessionStorage:", error)
        }
      }
    },

    reset: () => {
      set({ responses: null, results: null })
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("careonyx_assessment_state")
      }
    },
  }
})

export const useAppStore = useAssessmentStore
