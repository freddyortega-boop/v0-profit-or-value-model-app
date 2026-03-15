interface Scores {
  strategy: number
  value: number
  profit: number
  capability: number
  alignment: number
}

interface Flags {
  multiple_services: boolean
  evidence_weak: boolean
  process_drag: boolean
  customer_engagement_weak: boolean
  demand_growing: boolean
  funding_flat_or_declining: boolean
  cross_subsidy_present: boolean
  cross_subsidy_planned: boolean
  growth_ambition_high: boolean
  funding_fragile: boolean
  governance_ok: boolean
}

interface Context {
  sector: string
  strategic_priorities: string[]
  differentiation_potential: "Low" | "Medium" | "High"
}

interface InnovationType {
  id: string
  label: string
  category: "configuration" | "offering" | "experience"
  why_template: string
  explore: string[]
  avoid: string[]
}

interface EligibilityRule {
  id: string
  recommend: string
  when_all?: Array<Record<string, any>>
  when_any?: Array<Record<string, any>>
  impact: number
  effort: number
  confidence: number
}

interface BlockRule {
  id: string
  block: string
  when_any?: Array<Record<string, any>>
  reason: string
}

interface RecommendationResult {
  innovation: InnovationType
  score: number
  impact: number
  effort: number
  confidence: number
  why: string
  explore: string[]
  avoid: string[]
}

const innovationTypes: InnovationType[] = [
  {
    id: "profit_model",
    label: "Profit Model",
    category: "configuration",
    why_template:
      "Your value is clear, but the way it's funded is fragile. Profit model innovation is your strongest lever.",
    explore: [
      "Tiered service options",
      "Blended funding models (fee + grant + partner)",
      "Premium add-ons that subsidise core delivery",
      "Outcome-linked funding readiness",
    ],
    avoid: ["Cutting service quality to chase margin", "Expanding into new services before stabilising funding"],
  },
  {
    id: "network",
    label: "Network",
    category: "configuration",
    why_template:
      "You are carrying delivery complexity alone. Network innovation could reduce cost and risk faster than internal reform.",
    explore: [
      "Shared delivery partnerships",
      "Allied health / community partner pathways",
      "Shared back-office services",
      "Referral and pipeline agreements",
    ],
    avoid: ["Partnerships without clear accountability", "New partners that increase governance burden"],
  },
  {
    id: "structure",
    label: "Structure",
    category: "configuration",
    why_template:
      "Your organisational structure is constraining strategy execution. Structural changes may unlock progress without new funding.",
    explore: [
      "Separate mission vs commercial units",
      "Service-line accountability by P&L / value",
      "Centralise admin, decentralise delivery",
      "Portfolio governance for multi-service orgs",
    ],
    avoid: ["Restructures without clarified decision rights", "Re-orgs that disrupt frontline delivery"],
  },
  {
    id: "process",
    label: "Process",
    category: "configuration",
    why_template: "Value is being eroded by process drag, not service quality.",
    explore: [
      "Digital-first intake and triage",
      "Risk-based assurance (less admin, more oversight)",
      "Workflow automation for claims, rostering, reporting",
      "Standardised templates and handoffs",
    ],
    avoid: ["New process layers that add approvals", "Tech changes without adoption support"],
  },
  {
    id: "product_performance",
    label: "Product Performance",
    category: "offering",
    why_template: "Improving performance in one high-impact service could create more value than expanding services.",
    explore: [
      "Specialisation for priority cohorts",
      "Service intensity redesign",
      "Faster response times",
      "Outcome uplift targets",
    ],
    avoid: ["Broad expansion without proof of outcomes", "Over-servicing that breaks unit economics"],
  },
  {
    id: "product_system",
    label: "Product System",
    category: "offering",
    why_template:
      "You already deliver the components. The opportunity is connecting them into a coherent service pathway.",
    explore: [
      "Bundled services / wraparound pathways",
      "Transition support (e.g., hospital → home)",
      "Integrated care plans across service lines",
      "Reduce duplication across programs",
    ],
    avoid: ["Complex bundles without clear eligibility rules", "Bundling that hides loss-making components"],
  },
  {
    id: "service",
    label: "Service",
    category: "experience",
    why_template: "Service design changes could improve outcomes without increasing cost.",
    explore: ["Proactive check-ins", "Navigation support", "Carer enablement", "Self-service participant tools"],
    avoid: ["High-touch additions without resourcing", "Promises that create unmet expectations"],
  },
  {
    id: "customer_engagement",
    label: "Customer Engagement",
    category: "experience",
    why_template:
      "Your outcomes may be stronger than they appear. Engagement innovation can make value visible and improve retention.",
    explore: [
      "Co-design loops",
      "Progress updates and transparency",
      "Participant dashboards",
      "Choice architecture to reduce friction",
    ],
    avoid: ["Engagement theatre without operational follow-through", "Over-collecting feedback with no action"],
  },
  {
    id: "channel",
    label: "Channel",
    category: "experience",
    why_template: "Channel innovation may allow you to meet demand without expanding fixed costs.",
    explore: ["Hybrid delivery models", "Outreach and in-reach models", "Digital triage", "Partner channels"],
    avoid: ["New channels without clinical/service governance", "Scale before capability is ready"],
  },
  {
    id: "brand",
    label: "Brand",
    category: "experience",
    why_template:
      "Your organisation lacks a clear point of view. Brand innovation can support funding, workforce, and partnerships.",
    explore: [
      "Outcome-led narrative",
      "Clear positioning for a priority cohort",
      "Employer-of-choice messaging grounded in reality",
      "Trust anchors with community and referrers",
    ],
    avoid: ["Rebrand without service changes", "Brand spend while funding model is unstable"],
  },
]

const eligibilityRules: EligibilityRule[] = [
  {
    id: "r_profit_model",
    recommend: "profit_model",
    when_all: [{ lt: ["scores.profit", 14] }, { gte: ["scores.value", 12] }],
    impact: 5,
    effort: 3,
    confidence: 4,
  },
  {
    id: "r_network",
    recommend: "network",
    when_all: [{ lt: ["scores.capability", 14] }, { gte: ["scores.strategy", 12] }],
    impact: 4,
    effort: 3,
    confidence: 4,
  },
  {
    id: "r_structure",
    recommend: "structure",
    when_all: [{ lt: ["scores.alignment", 8] }, { eq: ["flags.governance_ok", true] }],
    impact: 4,
    effort: 4,
    confidence: 3,
  },
  {
    id: "r_process",
    recommend: "process",
    when_all: [{ eq: ["flags.process_drag", true] }, { gte: ["scores.value", 10] }],
    impact: 4,
    effort: 2,
    confidence: 4,
  },
  {
    id: "r_product_performance",
    recommend: "product_performance",
    when_any: [
      { contains: ["context.strategic_priorities", "quality"] },
      { eq: ["context.differentiation_potential", "Low"] },
    ],
    impact: 3,
    effort: 3,
    confidence: 3,
  },
  {
    id: "r_product_system",
    recommend: "product_system",
    when_all: [{ eq: ["flags.multiple_services", true] }, { gte: ["scores.value", 12] }],
    impact: 4,
    effort: 3,
    confidence: 4,
  },
  {
    id: "r_service",
    recommend: "service",
    when_all: [{ eq: ["flags.customer_engagement_weak", true] }, { gte: ["scores.capability", 14] }],
    impact: 3,
    effort: 2,
    confidence: 3,
  },
  {
    id: "r_customer_engagement",
    recommend: "customer_engagement",
    when_all: [{ eq: ["flags.evidence_weak", true] }, { gte: ["scores.value", 12] }],
    impact: 3,
    effort: 2,
    confidence: 4,
  },
  {
    id: "r_channel",
    recommend: "channel",
    when_all: [{ eq: ["flags.demand_growing", true] }, { eq: ["flags.funding_flat_or_declining", true] }],
    impact: 4,
    effort: 3,
    confidence: 3,
  },
  {
    id: "r_brand",
    recommend: "brand",
    when_all: [{ eq: ["context.differentiation_potential", "Low"] }, { gte: ["scores.strategy", 14] }],
    impact: 2,
    effort: 2,
    confidence: 3,
  },
]

const blockRules: BlockRule[] = [
  {
    id: "dnp_brand_when_funding_fragile",
    block: "brand",
    when_any: [{ lt: ["scores.profit", 12] }, { eq: ["flags.funding_fragile", true] }],
    reason: "Brand work won't fix structural funding pressure. Stabilise funding and delivery first.",
  },
  {
    id: "dnp_channel_when_capability_low",
    block: "channel",
    when_any: [{ lt: ["scores.capability", 12] }],
    reason: "New channels increase complexity. Build execution capability first.",
  },
  {
    id: "dnp_structure_when_governance_not_ok",
    block: "structure",
    when_any: [{ eq: ["flags.governance_ok", false] }],
    reason: "Structural change without governance readiness increases risk.",
  },
]

function evaluateCondition(condition: Record<string, any>, scores: Scores, flags: Flags, context: Context): boolean {
  const operator = Object.keys(condition)[0]
  const args = condition[operator]

  switch (operator) {
    case "lt": {
      const value = getNestedValue(args[0], { scores, flags, context })
      return value < args[1]
    }
    case "lte": {
      const value = getNestedValue(args[0], { scores, flags, context })
      return value <= args[1]
    }
    case "gt": {
      const value = getNestedValue(args[0], { scores, flags, context })
      return value > args[1]
    }
    case "gte": {
      const value = getNestedValue(args[0], { scores, flags, context })
      return value >= args[1]
    }
    case "eq": {
      const value = getNestedValue(args[0], { scores, flags, context })
      return value === args[1]
    }
    case "contains": {
      const array = getNestedValue(args[0], { scores, flags, context })
      return Array.isArray(array) && array.includes(args[1])
    }
    default:
      return false
  }
}

function getNestedValue(path: string, data: { scores: Scores; flags: Flags; context: Context }): any {
  const parts = path.split(".")
  let value: any = data
  for (const part of parts) {
    value = value?.[part]
  }
  return value
}

function evaluateRule(rule: EligibilityRule | BlockRule, scores: Scores, flags: Flags, context: Context): boolean {
  if ("when_all" in rule && rule.when_all) {
    return rule.when_all.every((condition) => evaluateCondition(condition, scores, flags, context))
  }
  if ("when_any" in rule && rule.when_any) {
    return rule.when_any.some((condition) => evaluateCondition(condition, scores, flags, context))
  }
  return false
}

function calculatePriorityScore(impact: number, confidence: number, effort: number): number {
  return impact * 0.45 + confidence * 0.35 + (5 - effort) * 0.2
}

export function generateRecommendations(
  scores: Scores,
  flags: Flags,
  context: Context,
  maxRecommendations = 3,
): {
  recommended: RecommendationResult[]
  blocked: Array<{ innovation: InnovationType; reason: string }>
} {
  // Find eligible innovations
  const eligible = new Map<string, { impact: number; effort: number; confidence: number }>()

  for (const rule of eligibilityRules) {
    if (evaluateRule(rule, scores, flags, context)) {
      eligible.set(rule.recommend, {
        impact: rule.impact,
        effort: rule.effort,
        confidence: rule.confidence,
      })
    }
  }

  // Find blocked innovations
  const blocked: Array<{ innovation: InnovationType; reason: string }> = []
  const blockedIds = new Set<string>()

  for (const rule of blockRules) {
    if (evaluateRule(rule, scores, flags, context)) {
      blockedIds.add(rule.block)
      const innovation = innovationTypes.find((i) => i.id === rule.block)
      if (innovation) {
        blocked.push({ innovation, reason: rule.reason })
      }
    }
  }

  // Remove blocked from eligible
  for (const blockedId of blockedIds) {
    eligible.delete(blockedId)
  }

  // Calculate scores and create recommendations
  const recommendations: RecommendationResult[] = []

  for (const [innovationId, metrics] of eligible.entries()) {
    const innovation = innovationTypes.find((i) => i.id === innovationId)
    if (!innovation) continue

    const score = calculatePriorityScore(metrics.impact, metrics.confidence, metrics.effort)

    recommendations.push({
      innovation,
      score,
      impact: metrics.impact,
      effort: metrics.effort,
      confidence: metrics.confidence,
      why: innovation.why_template,
      explore: innovation.explore,
      avoid: innovation.avoid,
    })
  }

  // Sort by priority score
  recommendations.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    if (b.impact !== a.impact) return b.impact - a.impact
    if (b.confidence !== a.confidence) return b.confidence - a.confidence
    return a.effort - b.effort
  })

  return {
    recommended: recommendations.slice(0, maxRecommendations),
    blocked,
  }
}
