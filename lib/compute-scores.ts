import type { AssessmentResponses, PillarScores, Tension } from "./types"

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))
const map1to5 = (v: number, maxPoints: number) => clamp(((v - 1) / 4) * maxPoints, 0, maxPoints)

export function computeScores(res: AssessmentResponses): { scores: PillarScores; tensions: Tension[] } {
  // 1) Strategy (0–20)
  let strategy = 0
  strategy += res.strategy.priorities.length <= 3 && res.strategy.prioritiesSpecific ? 6 : 3
  strategy += res.strategy.outcomesMeasurable ? 6 : 3
  strategy += map1to5(res.strategy.boardAlignment1to5, 4)
  strategy += res.strategy.reviewedWithin24Months ? 4 : 1
  strategy = clamp(strategy, 0, 20)

  // 2) Value (0–20)
  let value = 0
  value += res.value.beneficiariesTop2.length >= 1 ? 5 : 2
  value += res.value.valueActivities.length >= 2 ? 5 : 3
  value += res.value.valueHardToEvidence === "NONE" ? 5 : 3
  value += res.value.evidenceStrength === "STRONG" ? 5 : res.value.evidenceStrength === "MIXED" ? 3 : 1

  // Evidence penalty (40% off pillar if WEAK)
  if (res.value.evidenceStrength === "WEAK") value = value * 0.6
  value = clamp(Math.round(value), 0, 20)

  // 3) Profit/Funding (0–25)
  let profit = 0
  profit += map1to5(res.profit.revenueReliability1to5, 7)
  profit += map1to5(res.profit.costPredictability1to5, 6)
  profit += res.profit.knowsLossServices === "YES" ? 6 : res.profit.knowsLossServices === "UNSURE" ? 3 : 1
  profit += res.profit.crossSubsidy === "INTENTIONAL" ? 6 : res.profit.crossSubsidy === "INFORMAL" ? 3 : 1

  // penalties
  if (res.profit.knowsLossServices === "UNSURE") profit -= 2
  if (res.profit.crossSubsidy === "INFORMAL") profit -= 2
  if (res.profit.fundingFragile) profit -= 3
  profit = clamp(Math.round(profit), 0, 25)

  // 4) Capability (0–20) + weakest-link
  const workforcePts = map1to5(res.capability.workforceFlex1to5, 5)
  const systemsPts = map1to5(res.capability.systemsMaturity1to5, 5)
  const governancePts = map1to5(res.capability.governanceEffectiveness1to5, 5)
  const riskPts = map1to5(res.capability.riskVisibility1to5, 5)

  const capability = clamp(Math.round(workforcePts + systemsPts + governancePts + riskPts), 0, 20)

  const minCap = Math.min(workforcePts, systemsPts, governancePts, riskPts)
  let weakestCapabilityPillar: PillarScores["weakestCapabilityPillar"] = null
  if (minCap === workforcePts) weakestCapabilityPillar = "WORKFORCE"
  else if (minCap === systemsPts) weakestCapabilityPillar = "SYSTEMS"
  else if (minCap === governancePts) weakestCapabilityPillar = "GOVERNANCE"
  else weakestCapabilityPillar = "RISK"

  const weakestLinkConstraint = minCap <= 2 // <=2/5 triggers cap

  // 5) Alignment (0–15)
  // Simple, explainable proxy based on tensions between pillars + explicit flags
  let alignment = 0
  // start from 15 then deduct for misalignments
  alignment = 15

  // strategy high but profit low => strategy/funding tension
  if (strategy >= 14 && profit <= 12) alignment -= 4

  // value high but evidence weak => value/evidence tension
  if (value >= 14 && res.value.evidenceStrength === "WEAK") alignment -= 3

  // demand growing + funding flat => funding/capability tension
  if (res.profit.demandGrowing && res.profit.fundingFlatOrDeclining) alignment -= 3

  // process drag flag
  if (res.capability.processDrag) alignment -= 2

  // cap
  alignment = clamp(alignment, 0, 15)

  // total
  let total = strategy + value + profit + capability + alignment
  let weakestLinkCapApplied = false
  if (weakestLinkConstraint) {
    total = Math.min(total, 75)
    weakestLinkCapApplied = true
  }
  total = clamp(Math.round(total), 0, 100)

  // rating band
  const ratingBand =
    total >= 85 ? "STRONG_SCALABLE" : total >= 70 ? "STABLE_CONSTRAINED" : total >= 55 ? "AT_RISK" : "UNSUSTAINABLE"

  // tensions (max 3 later in UI)
  const tensions: Tension[] = []
  if (strategy >= 14 && profit <= 12) {
    tensions.push({
      id: "t_strategy_funding",
      title: "Strategy ambitions exceed funding flexibility",
      detail:
        "Your strategic direction is clear, but revenue reliability and/or cost pressure makes it hard to execute without redesigning the funding model.",
    })
  }
  if (value >= 14 && res.value.evidenceStrength !== "STRONG") {
    tensions.push({
      id: "t_value_evidence",
      title: "Value is strong but not consistently evidenced",
      detail:
        "You may be delivering meaningful outcomes, but evidence is mixed. This weakens funding conversations and makes performance hard to defend.",
    })
  }
  if (res.profit.demandGrowing && res.profit.fundingFlatOrDeclining) {
    tensions.push({
      id: "t_demand_margin",
      title: "Demand is growing while funding is tightening",
      detail:
        "Growth under margin compression increases operational risk. Innovation should focus on efficiency and funding flexibility first.",
    })
  }
  if (res.capability.processDrag) {
    tensions.push({
      id: "t_process_drag",
      title: "Process drag is eroding value",
      detail:
        "Manual steps and admin burden are consuming capacity. Fixing workflows can lift outcomes without adding cost.",
    })
  }

  const scores: PillarScores = {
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

  return { scores, tensions }
}
