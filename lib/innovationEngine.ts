import { EngineSpec } from "./engineSpec"
import type { AssessmentResponses, Constraints, PillarScores, TenTypeId } from "./engineSpec"

export type InnovationRecommendation = {
  id: TenTypeId
  label: string
  why: string
  explore: string[]
  avoid: string[]
  priorityRank: 1 | 2 | 3
  score: number // 0..10
  explainability: string
  explainabilityTags: string[]
}

export type InnovationBlocked = {
  id: TenTypeId
  label: string
  reason: string
}

export type InnovationOutput = {
  recommendations: InnovationRecommendation[]
  blocked: InnovationBlocked[]
  next90Days: {
    firstMove: string
    ownerRole: "CEO" | "CFO" | "COO" | "Quality" | "Risk" | "Other"
    boardDecisionNeeded: "YES" | "NO"
    boardDecisionDetail: string
  }
}

/**
 * Ten Types labels (Board-safe)
 */
const LABELS: Record<TenTypeId, string> = {
  profit_model: "Profit Model",
  network: "Network",
  structure: "Structure",
  process: "Process",
  product_performance: "Product Performance",
  product_system: "Product System",
  service: "Service",
  customer_engagement: "Customer Engagement",
  channel: "Channel",
  brand: "Brand",
}

/**
 * Ranking formula
 * Score each innovation type 0..10 based on:
 * - Constraints (what's binding right now)
 * - Pillar weaknesses (profit/capability/alignment)
 * - Sector/setting nuance (Aged Care home vs residential)
 *
 * This is deliberately explainable and stable.
 */
function scoreType(type: TenTypeId, r: AssessmentResponses, s: PillarScores, c: Constraints): number {
  const clamp = (n: number) => Math.max(0, Math.min(10, n))
  let score = 0

  // High leverage under funding fragility
  if (c.fundingFragile) {
    if (type === "profit_model") score += 4.0
    if (type === "process") score += 2.0
    if (type === "product_system") score += 1.5
  }

  // High leverage under process drag
  if (c.highProcessDrag) {
    if (type === "process") score += 3.5
    if (type === "product_system") score += 1.0
  }

  // Systems immaturity -> prioritise process/system packaging, de-prioritise channel/brand
  if (c.systemsImmature) {
    if (type === "process") score += 2.0
    if (type === "product_system") score += 1.2
    if (type === "channel") score -= 1.5
    if (type === "brand") score -= 2.0
  }

  // Workforce fragility -> focus on process/structure (only if allowed), avoid channel expansion
  if (c.workforceFragile) {
    if (type === "process") score += 2.0
    if (type === "structure") score += 1.0
    if (type === "channel") score -= 1.0
  }

  // Governance weak -> prefer process over partnerships
  if (c.governanceWeak) {
    if (type === "process") score += 1.0
    if (type === "network") score -= 1.0
  }

  // Evidence weak -> customer engagement + service design can help
  if (c.evidenceWeak) {
    if (type === "customer_engagement") score += 2.5
    if (type === "service") score += 1.0
    if (type === "process") score += 0.5
  }

  // Pillar-based nudges (weakest areas)
  if (s.profit <= 12) {
    if (type === "profit_model") score += 1.5
  }
  if (s.capability <= 12) {
    if (type === "process") score += 1.0
    if (type === "structure") score += 0.5
  }
  if (s.alignment <= 7) {
    if (type === "product_system") score += 0.8
    if (type === "customer_engagement") score += 0.6
  }

  // Sector nuance
  const careSetting = r.agedCareContext?.setting ?? "UNKNOWN"
  if (r.org.sector === "AGED_CARE") {
    if (careSetting === "HOME_CARE") {
      // travel + scheduling: process/channel matter more
      if (type === "process") score += 1.2
      if (type === "channel") score += 0.8
      if (type === "profit_model") score += 0.6
    }
    if (careSetting === "RESIDENTIAL") {
      // roster mix + quality operating model: process/structure matter more
      if (type === "process") score += 1.0
      if (type === "structure") score += 1.0
      if (type === "channel") score -= 0.5
    }
  }

  // NDIS nuance
  if (r.org.sector === "NDIS") {
    // common differentiation without breaking delivery: product system + process
    if (type === "product_system") score += 0.8
    if (type === "process") score += 0.5
    if (type === "profit_model") score += 0.5
  }

  // Ensure a base score so ranking is stable
  score += 0.8

  return clamp(Number(score.toFixed(2)))
}

/**
 * Content library: Explore/Avoid suggestions per type with small sector nuance.
 * Keep these short; the engine chooses "what", these bullets give practical "how".
 */
function contentFor(
  type: TenTypeId,
  r: AssessmentResponses,
  c: Constraints,
): { why: string; explore: string[]; avoid: string[] } {
  const sector = r.org.sector
  const careSetting = r.agedCareContext?.setting ?? "UNKNOWN"

  const base: Record<TenTypeId, { why: string; explore: string[]; avoid: string[] }> = {
    profit_model: {
      why: "Improve sustainability by tightening cost-to-serve and reshaping how value is funded and priced.",
      explore: [
        "Define service tiers that reflect intensity and cost-to-serve",
        "Make cross-subsidy explicit and governed",
        "Track unit cost drivers and margin by service line",
      ],
      avoid: ["Across-the-board cuts that reduce quality", "Scaling volume while unit economics are negative"],
    },
    network: {
      why: "Extend capability and reach through partnerships and shared pathways without building everything in-house.",
      explore: [
        "Referral and shared-care pathways with aligned providers",
        "Shared services or purchasing for back-office efficiency",
        "Formal partner governance and escalation paths",
      ],
      avoid: ["Partnering without clear accountability", "Complex multi-party models without governance maturity"],
    },
    structure: {
      why: "Reduce duplication and strengthen accountability by clarifying roles, decision rights, and shared services.",
      explore: [
        "Shared services model (HR/finance/roster/quality)",
        "Clear accountability map for quality, ops and risk",
        "Standard role definitions and escalation pathways",
      ],
      avoid: ["Large restructures without an operating model", "Centralisation that removes frontline judgement"],
    },
    process: {
      why: "Lift capacity and consistency by removing admin friction and redesigning workflows.",
      explore: [
        "Simplify intake, scheduling, documentation and follow-up loops",
        "Automate routine reporting and approvals where safe",
        "Risk-based assurance (less admin, clearer oversight)",
      ],
      avoid: ["Adding new approvals and forms", "Tech rollouts without adoption support"],
    },
    product_performance: {
      why: "Differentiate by improving outcomes and service effectiveness for priority cohorts.",
      explore: [
        "Specialised cohort pathways with clear outcomes",
        "Reduce rework by strengthening service planning quality",
        "Target high-cost drivers with evidence-led improvements",
      ],
      avoid: ["Expanding intensity without workforce capacity", "Changes that increase incidents or complaints risk"],
    },
    product_system: {
      why: "Differentiate by packaging services into simpler pathways that reduce friction and improve outcomes.",
      explore: [
        "Bundle components into standardised client journeys",
        "Reduce duplication across programs and teams",
        "Create clear handoffs and service boundaries",
      ],
      avoid: ["Over-complex bundles with unclear eligibility", "Bundling that hides loss-making services"],
    },
    service: {
      why: "Strengthen retention and outcomes through service experience and reliability improvements.",
      explore: [
        "Improve continuity and responsiveness standards",
        "Navigation support where clients get stuck",
        "Standard service recovery steps for missed visits/issues",
      ],
      avoid: ["New offers that increase complexity without impact", "Experience changes that add admin load"],
    },
    customer_engagement: {
      why: "Improve trust and defensibility by strengthening how outcomes and progress are communicated and co-designed.",
      explore: [
        "Simple outcomes reporting clients and funders understand",
        "Co-design loops for service improvements",
        "Regular progress check-ins with consistent measures",
      ],
      avoid: ["Over-surveying without action", "Complex measurement frameworks no one uses"],
    },
    channel: {
      why: "Improve access and efficiency by changing how services are reached or delivered (including hybrid models).",
      explore: [
        "Hybrid touchpoints where appropriate (in-person + virtual)",
        "Stronger referral pathways (hospitals, GPs, community hubs)",
        "Triage to match intensity to need",
      ],
      avoid: ["Channel expansion without workforce readiness", "More demand without delivery capacity"],
    },
    brand: {
      why: "Increase preference and trust in competitive markets through clearer positioning and proof points.",
      explore: [
        "Clarify who you serve best and why",
        "Strengthen proof points (outcomes, testimonials, referrals)",
        "Align brand promises to operational reality",
      ],
      avoid: ["Brand spend while fundamentals are unstable", "Over-promising beyond delivery capacity"],
    },
  }

  if (sector === "AGED_CARE" && careSetting === "HOME_CARE") {
    if (type === "profit_model") {
      base.profit_model.why =
        "Improve sustainability by tightening cost-to-serve at the visit level, including travel time, scheduling gaps, and service intensity variation across cohorts."
      base.profit_model.explore = [
        "Define visit types by intensity and travel profile",
        "Make travel time assumptions explicit in pricing and planning",
        "Track unit economics by client geography, not just service type",
      ]
      base.profit_model.avoid = [
        "Absorbing travel inefficiency as overhead",
        "Scaling volume without visibility of visit-level margins",
      ]
    }

    if (type === "process") {
      base.process.why =
        "Reduce process drag that increases travel, shortens visit utilisation, and adds manual coordination across dispersed settings."
      base.process.explore = [
        "Route optimisation and standard visit windows",
        "Digital intake and triage to match visit intensity",
        "Reduce double-handling between scheduling and claims",
      ]
      base.process.avoid = [
        "Adding approvals to manage variability",
        "Technology changes without frontline adoption support",
      ]
    }

    if (type === "product_system") {
      base.product_system.why =
        "Package services into clearer pathways that reduce scheduling complexity and improve continuity across home-based delivery."
      base.product_system.explore = [
        "Standard care pathways by cohort (low / medium / complex)",
        "Bundle supports to reduce visit fragmentation",
        "Clear boundaries between funded care and added services",
      ]
    }

    if (type === "channel") {
      base.channel.why =
        "Improve access and efficiency by refining how clients are triaged and how care is delivered across dispersed settings."
      base.channel.explore = [
        "Hybrid touchpoints (tele-check-ins plus in-home when needed)",
        "Referral pathways with GPs, hospitals and community hubs",
        "Triage model to match visit intensity to need",
      ]
    }
  }

  if (sector === "AGED_CARE" && careSetting === "RESIDENTIAL") {
    if (type === "profit_model") {
      base.profit_model.why =
        "Improve sustainability by clarifying cost drivers linked to acuity, roster mix, and reliance on overtime or agency staffing."
      base.profit_model.explore = [
        "Align roster design to predictable acuity patterns",
        "Make cross-subsidy between accommodation, care and services explicit",
        "Track cost pressure from overtime and agency usage separately",
      ]
      base.profit_model.avoid = [
        "Treating staffing shortfalls as temporary",
        "Using occupancy growth to mask margin erosion",
      ]
    }

    if (type === "process") {
      base.process.why =
        "Reduce operational friction across rosters, handovers, incident follow-up and quality reporting in a 24/7 environment."
      base.process.explore = [
        "Standardise handovers and escalation loops",
        "Risk-based assurance aligned to actual incident trends",
        "Simplify documentation tied to care delivery",
      ]
      base.process.avoid = [
        "New reporting layers that don't change behaviour",
        "Process changes that increase clinical risk",
      ]
    }

    if (type === "product_system") {
      base.product_system.why =
        "Clarify service components across accommodation, care and lifestyle to reduce duplication and confusion in delivery."
      base.product_system.explore = [
        "Clear service definitions tied to resident acuity",
        "Reduce overlap between clinical and lifestyle programs",
        "Standard pathways for common resident journeys",
      ]
    }

    if (type === "channel") {
      // Residential: channel is usually not the first lever
      base.channel.why =
        "Channel changes are rarely the limiting factor in residential settings. Focus on delivery fundamentals first."
      base.channel.explore = [
        "Strengthen hospital discharge pathways where they reduce disruption",
        "Clarify entry and onboarding steps for residents and families",
        "Use digital touchpoints to reduce admin burden (not to expand demand)",
      ]
    }
  }

  // Evidence weak -> tweak why for customer engagement
  if (c.evidenceWeak && type === "customer_engagement") {
    base.customer_engagement.why =
      "Increase defensibility by strengthening how outcomes and progress are measured and communicated."
  }

  return base[type]
}

/**
 * Choose a practical 90-day focus line.
 * Keep it board-safe and anchored to top ranked recommendation + primary constraint.
 */
function buildNext90Days(
  top: TenTypeId | null,
  r: AssessmentResponses,
  c: Constraints,
): InnovationOutput["next90Days"] {
  const sector = r.org.sector
  const careSetting = r.agedCareContext?.setting ?? "UNKNOWN"

  const ownerRole =
    top === "profit_model"
      ? "CFO"
      : top === "process"
        ? "COO"
        : top === "structure"
          ? "CEO"
          : top === "customer_engagement"
            ? "Quality"
            : "COO"

  // firstMove
  let firstMove = "Confirm the top constraint and run a focused 90-day improvement cycle."
  if (top === "process")
    firstMove = "Remove process drag in the highest-friction workflow (intake → scheduling/claims → reporting)."
  if (top === "profit_model")
    firstMove = "Define service tiers and cost-to-serve guardrails, then make cross-subsidy explicit and governed."
  if (top === "product_system")
    firstMove = "Package services into 1–2 standard pathways to reduce duplication and admin friction."
  if (top === "customer_engagement")
    firstMove = "Introduce a simple outcomes reporting loop that clients and funders can understand."
  if (sector === "AGED_CARE" && careSetting === "HOME_CARE" && top === "process") {
    firstMove = "Implement route optimisation and standard visit designs to lift utilisation and reduce travel waste."
  }
  if (sector === "AGED_CARE" && careSetting === "RESIDENTIAL" && top === "process") {
    firstMove = "Redesign roster mix and shift patterns to reduce overtime/agency reliance and stabilise quality."
  }

  // Board decision
  const boardDecisionNeeded: "YES" | "NO" = "YES"
  let boardDecisionDetail =
    "Approve the 90-day focus area and confirm the success measures (capacity, unit cost, quality)."

  if (c.fundingFragile) {
    boardDecisionDetail =
      "Approve guardrails for unit economics (service tiers, cross-subsidy policy) and defer growth until economics stabilise."
  } else if (c.workforceFragile) {
    boardDecisionDetail =
      "Approve a workforce stability plan (roster design/retention) and define the minimum safe capacity targets."
  } else if (c.systemsImmature) {
    boardDecisionDetail = "Approve a focused workflow simplification plan before further scaling or channel expansion."
  } else if (c.evidenceWeak) {
    boardDecisionDetail =
      "Approve a simple outcomes/evidence approach to strengthen defensibility in funding and quality discussions."
  }

  return {
    firstMove,
    ownerRole,
    boardDecisionNeeded,
    boardDecisionDetail,
  }
}

/**
 * Build explainability text + tags for an innovation recommendation.
 * Returns both human-readable text and stable, auditable tags.
 *
 * Output example:
 * {
 *   text: "Selected because funding fragility, high process drag and profit score ≤ 12.",
 *   tags: ["fundingFragile", "highProcessDrag", "profitScore<=12"]
 * }
 */
function buildExplainability(
  type: TenTypeId,
  scores: PillarScores,
  constraints: Constraints,
): { text: string; tags: string[] } {
  const parts: string[] = []
  const tags: string[] = []

  const add = (text: string, tag: string) => {
    parts.push(text)
    tags.push(tag)
  }

  // Constraint-driven reasons
  if (constraints.fundingFragile) add("funding fragility", "fundingFragile")
  if (constraints.highProcessDrag) add("high process drag", "highProcessDrag")
  if (constraints.workforceFragile) add("workforce constraints", "workforceFragile")
  if (constraints.systemsImmature) add("systems immaturity", "systemsImmature")

  if (constraints.evidenceWeak && (type === "customer_engagement" || type === "service")) {
    add("weak outcomes evidence", "evidenceWeak")
  }

  // Score triggers (only when relevant to the chosen type)
  if (type === "profit_model" && scores.profit <= 12) add("profit score ≤ 12", "profitScore<=12")
  if (type === "process" && scores.capability <= 12) add("capability score ≤ 12", "capabilityScore<=12")
  if (type === "product_system" && scores.alignment <= 7) add("low alignment", "alignment<=7")

  if (parts.length === 0) {
    return {
      text: "Selected based on overall alignment and current operating context.",
      tags: ["contextualSelection"],
    }
  }

  const joined = parts.length === 1 ? parts[0] : parts.slice(0, -1).join(", ") + " and " + parts.slice(-1)

  return { text: `Selected because ${joined}.`, tags }
}

export function runInnovationEngine(input: {
  responses: AssessmentResponses
  scores: PillarScores
  constraints: Constraints
}): InnovationOutput {
  const { responses, scores, constraints } = input

  const allTypes: TenTypeId[] = [
    "profit_model",
    "network",
    "structure",
    "process",
    "product_performance",
    "product_system",
    "service",
    "customer_engagement",
    "channel",
    "brand",
  ]

  const allowed: Array<{ id: TenTypeId; score: number }> = []
  const blocked: InnovationBlocked[] = []

  for (const type of allTypes) {
    const decision = EngineSpec.innovationRules.allow(type, responses, constraints)
    if (!decision.allowed) {
      blocked.push({
        id: type,
        label: LABELS[type],
        reason: decision.reason || "Not recommended under current constraints.",
      })
      continue
    }
    allowed.push({ id: type, score: scoreType(type, responses, scores, constraints) })
  }

  // Sort by score, stable tie-breaker using a preferred order
  const tieOrder: TenTypeId[] = [
    "profit_model",
    "process",
    "product_system",
    "customer_engagement",
    "service",
    "structure",
    "network",
    "channel",
    "product_performance",
    "brand",
  ]
  allowed.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return tieOrder.indexOf(a.id) - tieOrder.indexOf(b.id)
  })

  const top3 = allowed.slice(0, 3)

  const recommendations: InnovationRecommendation[] = top3.map((t, idx) => {
    const content = contentFor(t.id, responses, constraints)
    const exp = buildExplainability(t.id, scores, constraints)

    return {
      id: t.id,
      label: LABELS[t.id],
      why: content.why,
      explore: content.explore,
      avoid: content.avoid,
      priorityRank: (idx + 1) as 1 | 2 | 3,
      score: t.score,
      explainability: exp.text,
      explainabilityTags: exp.tags,
    }
  })

  const next90Days = buildNext90Days(recommendations[0]?.id ?? null, responses, constraints)

  // Keep blocked list compact for UI (you can show all in expanded view)
  const blockedTop = blocked.slice(0, 6)

  return {
    recommendations,
    blocked: blockedTop,
    next90Days,
  }
}
