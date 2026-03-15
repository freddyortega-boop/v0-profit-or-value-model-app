export type Sector = "NFP" | "NDIS" | "AGED_CARE" | "COMMUNITY"

export type RatingBand = "STRONG_SCALABLE" | "STABLE_CONSTRAINED" | "AT_RISK" | "UNSUSTAINABLE"

export type AssessmentResponses = {
  org: {
    name: string
    sector: Sector
    sizeBand: "UNDER_5M" | "5_20M" | "OVER_20M"
    serviceFootprint: "SINGLE" | "MULTI" | "GROUP"
    assessmentDateISO: string
  }

  strategy: {
    priorities: string[]
    primaryOutcome:
      | "PARTICIPANT_OUTCOMES"
      | "QUALITY_SAFETY"
      | "FINANCIAL_SUSTAINABILITY"
      | "WORKFORCE_STABILITY"
      | "GROWTH_ACCESS"
    biggestConstraint: "FUNDING" | "WORKFORCE" | "SYSTEMS" | "GOVERNANCE"
    boardAlignment1to5: number
    reviewedWithin24Months: boolean
    prioritiesSpecific: boolean
    outcomesMeasurable: boolean
  }

  value: {
    beneficiariesTop2: Array<"PARTICIPANTS" | "CARERS" | "FUNDERS_SYSTEM" | "COMMUNITY">
    valueActivities: Array<"DIRECT_DELIVERY" | "NAVIGATION" | "SPECIALIST" | "TRUST_RELATIONSHIPS" | "RESPONSIVENESS">
    valueHardToEvidence: "OUTCOMES" | "IMPACT" | "COST_EFFECTIVENESS" | "NONE"
    evidenceStrength: "STRONG" | "MIXED" | "WEAK"
  }

  profit: {
    revenueReliability1to5: number
    costPredictability1to5: number
    knowsLossServices: "YES" | "NO" | "UNSURE"
    crossSubsidy: "INTENTIONAL" | "INFORMAL" | "NO" | "UNSURE"
    fundingFragile: boolean
    demandGrowing: boolean
    fundingFlatOrDeclining: boolean
  }

  capability: {
    workforceFlex1to5: number
    systemsMaturity1to5: number
    governanceEffectiveness1to5: number
    riskVisibility1to5: number
    processDrag: boolean
    customerEngagementWeak: boolean
  }
}

export type PillarScores = {
  strategy: number
  value: number
  profit: number
  capability: number
  alignment: number
  total: number
  ratingBand: RatingBand
  weakestCapabilityPillar: "WORKFORCE" | "SYSTEMS" | "GOVERNANCE" | "RISK" | null
  weakestLinkCapApplied: boolean
}

export type Tension = { id: string; title: string; detail: string }

export type ComputedResults = {
  scores: PillarScores
  tensions: Tension[]
  innovation: {
    recommendations: Array<{
      id: string
      label: string
      why: string
      explore: string[]
      avoid: string[]
      priorityRank: 1 | 2 | 3
      score: number
      explainability: string
      explainabilityTags: string[]
    }>
    blocked: Array<{ id: string; label: string; reason: string }>
    next90Days: {
      firstMove: string
      ownerRole: "CEO" | "CFO" | "COO" | "Quality" | "Risk" | "Other"
      boardDecisionNeeded: "YES" | "NO"
      boardDecisionDetail: string
    }
  }
}
