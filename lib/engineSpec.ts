/**
 * Engine Spec (single source of truth)
 * - Scoring (Strategy, Value, Profit/Funding, Capability, Alignment)
 * - Constraints detection (engine-style flags)
 * - Tensions library + triggers
 * - Rating bands
 * - Innovation allow/block rules (consistent with Ten Types)
 *
 * Keep this file stable and versioned. UI should adapt to this, not the other way around.
 */

export type Sector = "NFP" | "NDIS" | "AGED_CARE" | "COMMUNITY"
export type RatingBand = "STRONG_SCALABLE" | "STABLE_CONSTRAINED" | "AT_RISK" | "UNSUSTAINABLE"
export type CareSetting = "HOME_CARE" | "RESIDENTIAL" | "UNKNOWN"
export type NdisSetting = "COMMUNITY" | "SIL" | "SUPPORTED_EMPLOYMENT" | "UNKNOWN"

export type TenTypeId =
  | "profit_model"
  | "network"
  | "structure"
  | "process"
  | "product_performance"
  | "product_system"
  | "service"
  | "customer_engagement"
  | "channel"
  | "brand"

export type AssessmentResponses = {
  org: {
    name: string
    sector: Sector
    sizeBand: "UNDER_5M" | "5_20M" | "OVER_20M"
    serviceFootprint: "SINGLE" | "MULTI" | "GROUP"
    assessmentDateISO: string
  }

  // Optional context (used by rules, safe if missing)
  agedCareContext?: { setting?: CareSetting }
  ndisContext?: { setting?: NdisSetting }

  strategy: {
    priorities: string[] // 0..3
    prioritiesSpecific: boolean // user toggle
    outcomesMeasurable: boolean // user toggle
    boardAlignment1to5: number // 1..5
    reviewedWithin24Months: boolean
    biggestConstraint: "FUNDING" | "WORKFORCE" | "SYSTEMS" | "GOVERNANCE"
  }

  value: {
    evidenceStrength: "STRONG" | "MIXED" | "WEAK"
    valueHardToEvidence: "OUTCOMES" | "IMPACT" | "COST_EFFECTIVENESS" | "NONE"
  }

  profit: {
    revenueReliability1to5: number // 1..5
    costPredictability1to5: number // 1..5
    knowsLossServices: "YES" | "NO" | "UNSURE"
    crossSubsidy: "INTENTIONAL" | "INFORMAL" | "NO" | "UNSURE"
    demandGrowing: boolean
    fundingFlatOrDeclining: boolean
  }

  capability: {
    workforceFlex1to5: number // 1..5
    systemsMaturity1to5: number // 1..5
    governanceEffectiveness1to5: number // 1..5
    riskVisibility1to5: number // 1..5
    processDrag: boolean // yes/no
  }
}

export type PillarScores = {
  strategy: number // 0..20
  value: number // 0..20
  profit: number // 0..25
  capability: number // 0..20
  alignment: number // 0..15
  total: number // 0..100
  ratingBand: RatingBand
  weakestCapabilityPillar: "WORKFORCE" | "SYSTEMS" | "GOVERNANCE" | "RISK" | null
  weakestLinkCapApplied: boolean
}

export type Constraints = {
  fundingFragile: boolean
  workforceFragile: boolean
  systemsImmature: boolean
  governanceWeak: boolean
  highProcessDrag: boolean
  evidenceWeak: boolean
}

export type Tension = { id: string; title: string; detail: string }

export type InnovationRuleResult = {
  allowed: boolean
  reason?: string // reason for block
}

export const EngineSpec = {
  version: "1.0.0",

  // ---------- Scoring configuration ----------
  scoring: {
    ranges: {
      strategy: { min: 0, max: 20 },
      value: { min: 0, max: 20 },
      profit: { min: 0, max: 25 },
      capability: { min: 0, max: 20 },
      alignment: { min: 0, max: 15 },
      total: { min: 0, max: 100 },
    },

    // Weakest-link cap: if any capability sub-area <= threshold, cap total at capValue
    weakestLink: {
      subAreaThresholdPoints: 2, // (0..5 points scale after mapping 1..5)
      capTotalAt: 75,
    },

    // Convert 1..5 to 0..maxPoints
    map1to5: (v: number, maxPoints: number) => {
      const clamped = Math.max(1, Math.min(5, v))
      const points = ((clamped - 1) / 4) * maxPoints
      return Math.max(0, Math.min(maxPoints, points))
    },
  },

  // ---------- Rating bands ----------
  ratingBands: (total: number): RatingBand => {
    if (total >= 85) return "STRONG_SCALABLE"
    if (total >= 70) return "STABLE_CONSTRAINED"
    if (total >= 55) return "AT_RISK"
    return "UNSUSTAINABLE"
  },

  // ---------- Compute pillar scores ----------
  computeScores: (r: AssessmentResponses): PillarScores => {
    const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))
    const m = EngineSpec.scoring.map1to5

    // Strategy (0–20)
    let strategy = 0
    strategy += r.strategy.priorities.length > 0 ? (r.strategy.prioritiesSpecific ? 6 : 3) : 0
    strategy += r.strategy.outcomesMeasurable ? 6 : 3
    strategy += m(r.strategy.boardAlignment1to5, 4)
    strategy += r.strategy.reviewedWithin24Months ? 4 : 1
    strategy = clamp(Math.round(strategy), 0, 20)

    // Value (0–20) with evidence penalty
    let value = 0
    value += r.value.valueHardToEvidence === "NONE" ? 5 : 3
    value += r.value.evidenceStrength === "STRONG" ? 10 : r.value.evidenceStrength === "MIXED" ? 7 : 4
    value += 5 // baseline for having a defined service proposition
    if (r.value.evidenceStrength === "WEAK") value = value * 0.6 // penalty for weak evidence
    value = clamp(Math.round(value), 0, 20)

    // Profit/Funding (0–25)
    let profit = 0
    profit += m(r.profit.revenueReliability1to5, 7)
    profit += m(r.profit.costPredictability1to5, 6)
    profit += r.profit.knowsLossServices === "YES" ? 6 : r.profit.knowsLossServices === "UNSURE" ? 3 : 1
    profit += r.profit.crossSubsidy === "INTENTIONAL" ? 6 : r.profit.crossSubsidy === "INFORMAL" ? 3 : 1

    // penalties
    if (r.profit.knowsLossServices === "UNSURE") profit -= 2
    if (r.profit.crossSubsidy === "INFORMAL") profit -= 2
    if (r.profit.revenueReliability1to5 <= 2) profit -= 2 // funding fragility signal
    profit = clamp(Math.round(profit), 0, 25)

    // Capability (0–20) from four sub-areas
    const workforcePts = m(r.capability.workforceFlex1to5, 5)
    const systemsPts = m(r.capability.systemsMaturity1to5, 5)
    const governancePts = m(r.capability.governanceEffectiveness1to5, 5)
    const riskPts = m(r.capability.riskVisibility1to5, 5)

    const capability = clamp(Math.round(workforcePts + systemsPts + governancePts + riskPts), 0, 20)

    // weakest capability pillar
    const minCap = Math.min(workforcePts, systemsPts, governancePts, riskPts)
    let weakestCapabilityPillar: PillarScores["weakestCapabilityPillar"] = null
    if (minCap === workforcePts) weakestCapabilityPillar = "WORKFORCE"
    else if (minCap === systemsPts) weakestCapabilityPillar = "SYSTEMS"
    else if (minCap === governancePts) weakestCapabilityPillar = "GOVERNANCE"
    else weakestCapabilityPillar = "RISK"

    const weakestLinkConstraint = minCap <= EngineSpec.scoring.weakestLink.subAreaThresholdPoints

    // Alignment (0–15): start from 15 and deduct based on tensions
    let alignment = 15

    // strategy high but profit low -> tension
    if (strategy >= 14 && profit <= 12) alignment -= 4

    // value high but evidence weak/mixed -> tension
    if (value >= 14 && r.value.evidenceStrength !== "STRONG") alignment -= 3

    // demand up + funding flat -> tension
    if (r.profit.demandGrowing && r.profit.fundingFlatOrDeclining) alignment -= 3

    // process drag -> tension
    if (r.capability.processDrag) alignment -= 2

    alignment = clamp(alignment, 0, 15)

    // total with weakest-link cap
    let total = strategy + value + profit + capability + alignment
    let weakestLinkCapApplied = false
    if (weakestLinkConstraint) {
      total = Math.min(total, EngineSpec.scoring.weakestLink.capTotalAt)
      weakestLinkCapApplied = true
    }
    total = clamp(Math.round(total), 0, 100)

    const ratingBand = EngineSpec.ratingBands(total)

    return {
      strategy,
      value,
      profit,
      capability,
      alignment,
      total,
      ratingBand,
      weakestCapabilityPillar,
      weakestLinkCapApplied,
    }
  },

  // ---------- Constraints detection (engine-style flags) ----------
  computeConstraints: (r: AssessmentResponses, s: PillarScores): Constraints => {
    const fundingFragile =
      r.profit.revenueReliability1to5 <= 2 ||
      s.profit <= 12 ||
      (r.profit.fundingFlatOrDeclining && r.profit.demandGrowing)

    const workforceFragile = r.capability.workforceFlex1to5 <= 2 || s.weakestCapabilityPillar === "WORKFORCE"

    const systemsImmature = r.capability.systemsMaturity1to5 <= 2 || s.weakestCapabilityPillar === "SYSTEMS"

    const governanceWeak = r.capability.governanceEffectiveness1to5 <= 2 || s.weakestCapabilityPillar === "GOVERNANCE"

    const highProcessDrag = !!r.capability.processDrag

    const evidenceWeak = r.value.evidenceStrength === "WEAK" || (r.value.evidenceStrength === "MIXED" && s.value <= 13)

    return {
      fundingFragile,
      workforceFragile,
      systemsImmature,
      governanceWeak,
      highProcessDrag,
      evidenceWeak,
    }
  },

  // ---------- Tensions library ----------
  computeTensions: (r: AssessmentResponses, s: PillarScores, c: Constraints): Tension[] => {
    const tensions: Tension[] = []

    if (s.strategy >= 14 && s.profit <= 12) {
      tensions.push({
        id: "t_strategy_funding",
        title: "Strategy ambitions exceed funding flexibility",
        detail:
          "Strategy is clear, but funding reliability and/or cost pressure makes execution difficult without adjusting the funding model or delivery approach.",
      })
    }

    if (s.value >= 14 && c.evidenceWeak) {
      tensions.push({
        id: "t_value_evidence",
        title: "Value is strong but not consistently evidenced",
        detail:
          "Outcomes may be meaningful, but evidence is inconsistent. This weakens funding conversations and makes performance harder to defend.",
      })
    }

    if (r.profit.demandGrowing && r.profit.fundingFlatOrDeclining) {
      tensions.push({
        id: "t_demand_margin",
        title: "Demand is growing while funding is tightening",
        detail:
          "Growth under margin compression increases operational risk. Focus on efficiency and funding flexibility before expanding volume.",
      })
    }

    if (c.highProcessDrag) {
      tensions.push({
        id: "t_process_drag",
        title: "Process drag is eroding capacity",
        detail:
          "Manual steps and handoffs are consuming capacity. Streamlining workflows can lift outcomes without adding cost.",
      })
    }

    // Sector/setting nuances (optional)
    const setting = r.agedCareContext?.setting ?? "UNKNOWN"
    if (r.org.sector === "AGED_CARE" && setting === "HOME_CARE" && c.workforceFragile) {
      tensions.push({
        id: "t_travel_utilisation",
        title: "Travel time is eroding utilisation",
        detail:
          "In-home delivery can hide cost in travel and schedule gaps. Tight routing and visit design becomes a sustainability lever.",
      })
    }

    return tensions.slice(0, 3)
  },

  // ---------- Innovation allow/block rules (future engine alignment) ----------
  // This creates consistent blocked items across sample + future engine.
  innovationRules: {
    allow: (type: TenTypeId, r: AssessmentResponses, c: Constraints): InnovationRuleResult => {
      const careSetting = r.agedCareContext?.setting ?? "UNKNOWN"

      // Brand blocked if fundamentals constrained
      if (type === "brand" && (c.fundingFragile || c.workforceFragile || c.systemsImmature)) {
        return {
          allowed: false,
          reason: "Brand investment won't materially change core constraints in the next 90 days.",
        }
      }

      // Channel blocked for Residential when workforce is fragile
      if (type === "channel" && r.org.sector === "AGED_CARE" && careSetting === "RESIDENTIAL" && c.workforceFragile) {
        return {
          allowed: false,
          reason:
            "Channel expansion won't relieve residential workforce constraints; stabilise roster and quality first.",
        }
      }

      // Structure blocked if governance weak OR workforce fragile + high process drag
      if (type === "structure" && (c.governanceWeak || (c.workforceFragile && c.highProcessDrag))) {
        return {
          allowed: false,
          reason: "Structural change adds disruption; stabilise governance/workforce and remove process drag first.",
        }
      }

      // Network blocked if governance weak
      if (type === "network" && c.governanceWeak) {
        return { allowed: false, reason: "Partnering adds risk without strong governance and control." }
      }

      return { allowed: true }
    },
  },
} as const

/**
 * Convenience function: run the full engine
 */
export function runEngine(responses: AssessmentResponses) {
  const scores = EngineSpec.computeScores(responses)
  const constraints = EngineSpec.computeConstraints(responses, scores)
  const tensions = EngineSpec.computeTensions(responses, scores, constraints)

  return { scores, constraints, tensions }
}
