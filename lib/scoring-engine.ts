import type { AssessmentResponses, ComputedResults, PillarScores, Tension, RatingBand } from "./types"

export function computeAssessmentResults(responses: AssessmentResponses): ComputedResults {
  // Compute pillar scores
  const strategyScore = computeStrategyScore(responses)
  const valueScore = computeValueScore(responses)
  const profitScore = computeProfitScore(responses)
  const capabilityScore = computeCapabilityScore(responses)
  const alignmentScore = computeAlignmentScore(responses)

  // Calculate total before weakest-link cap
  let totalScore = strategyScore + valueScore + profitScore + capabilityScore + alignmentScore

  // Identify weakest capability pillar
  const capabilityPillars = [
    { name: "WORKFORCE" as const, score: responses.capability.workforceFlex1to5 },
    { name: "SYSTEMS" as const, score: responses.capability.systemsMaturity1to5 },
    { name: "GOVERNANCE" as const, score: responses.capability.governanceEffectiveness1to5 },
    { name: "RISK" as const, score: responses.capability.riskVisibility1to5 },
  ]
  const weakest = capabilityPillars.reduce((min, p) => (p.score < min.score ? p : min))
  const weakestCapabilityPillar = weakest.score <= 2 ? weakest.name : null

  // Apply weakest-link cap: if any capability pillar <= 2/5, cap total at 75
  const weakestLinkCapApplied = weakestCapabilityPillar !== null
  if (weakestLinkCapApplied && totalScore > 75) {
    totalScore = 75
  }

  // Determine rating band
  const ratingBand = getRatingBand(totalScore)

  const scores: PillarScores = {
    strategy: strategyScore,
    value: valueScore,
    profit: profitScore,
    capability: capabilityScore,
    alignment: alignmentScore,
    total: Math.round(totalScore),
    ratingBand,
    weakestCapabilityPillar,
    weakestLinkCapApplied,
  }

  // Identify tensions
  const tensions = identifyTensions(responses, scores)

  // Innovation recommendations (computed separately, placeholder for now)
  const innovation = {
    recommendations: [],
    blocked: [],
    next90Days: {
      firstMove: "Complete strategic clarity review with Board",
      ownerRole: "CEO" as const,
      boardDecisionNeeded: "YES" as const,
      boardDecisionDetail: "Board alignment needed on top 3 strategic priorities",
    },
  }

  return {
    scores,
    tensions,
    innovation,
  }
}

function computeStrategyScore(responses: AssessmentResponses): number {
  let score = 0
  const maxScore = 20

  // Has 3 priorities (5 points)
  if (responses.strategy.priorities.length >= 3) {
    score += 5
  } else if (responses.strategy.priorities.length >= 2) {
    score += 3
  } else if (responses.strategy.priorities.length >= 1) {
    score += 1
  }

  // Has primary outcome defined (5 points)
  if (responses.strategy.primaryOutcome) {
    score += 5
  }

  // Priorities are specific (5 points)
  if (responses.strategy.prioritiesSpecific) {
    score += 5
  }

  // Strategy reviewed within 24 months (5 points)
  if (responses.strategy.reviewedWithin24Months) {
    score += 5
  }

  return Math.min(score, maxScore)
}

function computeValueScore(responses: AssessmentResponses): number {
  let score = 0
  const maxScore = 20

  // Multiple beneficiaries identified (7 points)
  if (responses.value.beneficiariesTop2.length >= 2) {
    score += 7
  } else if (responses.value.beneficiariesTop2.length >= 1) {
    score += 3
  }

  // Multiple value activities (7 points)
  if (responses.value.valueActivities.length >= 3) {
    score += 7
  } else if (responses.value.valueActivities.length >= 2) {
    score += 4
  } else if (responses.value.valueActivities.length >= 1) {
    score += 2
  }

  // Evidence strength (3 points)
  if (responses.value.evidenceStrength === "STRONG") {
    score += 3
  } else if (responses.value.evidenceStrength === "MIXED") {
    score += 1
  }

  // Outcomes measurable (3 points)
  if (responses.strategy.outcomesMeasurable) {
    score += 3
  }

  return Math.min(score, maxScore)
}

function computeProfitScore(responses: AssessmentResponses): number {
  let score = 0
  const maxScore = 25

  // Revenue reliability (9 points max, scaled from 1-5)
  score += (responses.profit.revenueReliability1to5 / 5) * 9

  // Cost predictability (9 points max, scaled from 1-5)
  score += (responses.profit.costPredictability1to5 / 5) * 9

  // Cross-subsidy penalty
  if (responses.profit.crossSubsidy === "INFORMAL") {
    score -= 3
  } else if (responses.profit.crossSubsidy === "UNSURE") {
    score -= 2
  }

  // Loss services penalty
  if (responses.profit.knowsLossServices === "NO" || responses.profit.knowsLossServices === "UNSURE") {
    score -= 4
  }

  // Funding trend (5 points)
  if (!responses.profit.fundingFlatOrDeclining && responses.profit.demandGrowing) {
    score += 5
  } else if (!responses.profit.fundingFlatOrDeclining) {
    score += 3
  } else if (responses.profit.fundingFlatOrDeclining && responses.profit.demandGrowing) {
    score += 2
  }

  // Process efficiency (5 points)
  if (!responses.capability.processDrag) {
    score += 5
  } else {
    score += 1
  }

  return Math.max(0, Math.min(score, maxScore))
}

function computeCapabilityScore(responses: AssessmentResponses): number {
  const maxScore = 20

  // Average of four pillars (each rated 1-5, normalized to 0-20)
  const avgRating =
    (responses.capability.workforceFlex1to5 +
      responses.capability.systemsMaturity1to5 +
      responses.capability.governanceEffectiveness1to5 +
      responses.capability.riskVisibility1to5) /
    4

  // Scale to 0-20
  const score = (avgRating / 5) * maxScore

  return Math.round(score)
}

function computeAlignmentScore(responses: AssessmentResponses): number {
  let score = 0
  const maxScore = 15

  // Board alignment (10 points max, scaled from 1-5)
  score += (responses.strategy.boardAlignment1to5 / 5) * 10

  // Strategy reviewed (5 points)
  if (responses.strategy.reviewedWithin24Months) {
    score += 5
  }

  return Math.round(score)
}

function getRatingBand(totalScore: number): RatingBand {
  if (totalScore >= 85) return "STRONG_SCALABLE"
  if (totalScore >= 70) return "STABLE_CONSTRAINED"
  if (totalScore >= 50) return "AT_RISK"
  return "UNSUSTAINABLE"
}

function identifyTensions(responses: AssessmentResponses, scores: PillarScores): Tension[] {
  const tensions: Tension[] = []

  // T1: Strategy clarity gap
  if (scores.strategy < 12 || !responses.strategy.prioritiesSpecific) {
    tensions.push({
      id: "t1_strategy_clarity",
      title: "Strategy Clarity Gap",
      detail:
        "Strategic priorities may not be clearly defined or measurable, creating execution uncertainty across the organization.",
    })
  }

  // T2: Evidence base weakness
  if (responses.value.evidenceStrength === "WEAK") {
    tensions.push({
      id: "t2_evidence_weak",
      title: "Evidence Base Weakness",
      detail:
        "Limited outcome evidence constrains strategic decision-making, funder confidence, and ability to demonstrate value delivery.",
    })
  }

  // T3: Sustainability pressure
  if (scores.profit < 15 || responses.profit.fundingFragile) {
    tensions.push({
      id: "t3_sustainability",
      title: "Sustainability Pressure",
      detail:
        "Revenue volatility or cost pressures create financial uncertainty and limit investment in strategic initiatives.",
    })
  }

  // T4: Process inefficiency
  if (responses.capability.processDrag) {
    tensions.push({
      id: "t4_process_drag",
      title: "Process Inefficiency",
      detail: "Bureaucratic processes slow down execution, increase operational costs, and reduce staff satisfaction.",
    })
  }

  // T5: Weak capability pillar
  if (scores.weakestCapabilityPillar) {
    const pillarNames = {
      WORKFORCE: "Workforce",
      SYSTEMS: "Systems",
      GOVERNANCE: "Governance",
      RISK: "Risk",
    }
    tensions.push({
      id: `t5_capability_${scores.weakestCapabilityPillar.toLowerCase()}`,
      title: `${pillarNames[scores.weakestCapabilityPillar]} Capability Gap`,
      detail: `${pillarNames[scores.weakestCapabilityPillar]} constraints are limiting organizational execution and strategic delivery.`,
    })
  }

  // T6: Board misalignment
  if (responses.strategy.boardAlignment1to5 <= 2) {
    tensions.push({
      id: "t6_board_misalignment",
      title: "Board Misalignment",
      detail:
        "Lack of Board alignment on strategy creates execution challenges, uncertainty, and resource allocation issues.",
    })
  }

  // T7: Customer engagement gap
  if (responses.capability.customerEngagementWeak) {
    tensions.push({
      id: "t7_customer_engagement",
      title: "Customer Engagement Gap",
      detail:
        "Limited participant feedback mechanisms reduce ability to validate value delivery and adapt services to changing needs.",
    })
  }

  // Return top 5 tensions
  return tensions.slice(0, 5)
}
