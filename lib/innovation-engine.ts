import type { AssessmentResult, InnovationRecommendation, BlockedInnovation, InnovationId } from "./types"

interface InnovationOpportunity {
  id: InnovationId
  label: string
  description: string
  explores: string[]
  avoids: string[]
  requiresFlags: Partial<{
    multipleServices: boolean
    evidenceWeak: boolean
    processDrag: boolean
    customerEngagementWeak: boolean
    demandGrowing: boolean
    fundingFlat: boolean
    governanceOk: boolean
  }>
  blockedBy: Partial<{
    singleService: boolean
    evidenceStrong: boolean
    processEfficient: boolean
    customerEngagementStrong: boolean
    demandFlat: boolean
    fundingGrowing: boolean
    governancePoor: boolean
  }>
  scoringWeights: {
    strategy: number
    value: number
    profit: number
    capability: number
  }
}

const INNOVATION_OPPORTUNITIES: InnovationOpportunity[] = [
  {
    id: "profit_model",
    label: "Profit/Funding Model",
    description: "Redesign how you capture and allocate resources",
    explores: [
      "Service pricing and fee-for-service models",
      "Cross-subsidization strategies",
      "Social enterprise revenue streams",
      "Partnership and consortium funding",
    ],
    avoids: [
      "Over-reliance on single funding source",
      "Unsustainable pro-bono commitments",
      "Complex funding stacks without clear ROI",
    ],
    requiresFlags: { fundingFlat: true },
    blockedBy: { fundingGrowing: true },
    scoringWeights: { strategy: 0.2, value: 0.1, profit: 0.6, capability: 0.1 },
  },
  {
    id: "network",
    label: "Network & Partnerships",
    description: "Build strategic alliances and collaboration models",
    explores: ["Shared services arrangements", "Referral partnerships", "Co-delivery models", "Industry consortiums"],
    avoids: ["Partnership without clear governance", "Unbalanced value exchange", "Mission drift"],
    requiresFlags: { multipleServices: true },
    blockedBy: { singleService: true },
    scoringWeights: { strategy: 0.3, value: 0.3, profit: 0.2, capability: 0.2 },
  },
  {
    id: "structure",
    label: "Organizational Structure",
    description: "Reconfigure how teams and functions are organized",
    explores: [
      "Service line restructuring",
      "Decentralized decision-making",
      "Matrix or hub-spoke models",
      "Agile team structures",
    ],
    avoids: ["Restructuring without capability investment", "Over-centralization", "Siloed operations"],
    requiresFlags: { governanceOk: true, multipleServices: true },
    blockedBy: { governancePoor: true },
    scoringWeights: { strategy: 0.3, value: 0.2, profit: 0.1, capability: 0.4 },
  },
  {
    id: "process",
    label: "Process Innovation",
    description: "Streamline and automate core operations",
    explores: [
      "End-to-end process mapping and redesign",
      "Automation of administrative tasks",
      "Lean service delivery models",
      "Digital intake and assessment",
    ],
    avoids: ["Technology for technology's sake", "Process changes without change management", "Over-automation"],
    requiresFlags: { processDrag: true },
    blockedBy: { processEfficient: true },
    scoringWeights: { strategy: 0.1, value: 0.2, profit: 0.3, capability: 0.4 },
  },
  {
    id: "product_performance",
    label: "Product/Service Performance",
    description: "Enhance existing service quality and outcomes",
    explores: [
      "Outcomes measurement and feedback loops",
      "Service quality improvement programs",
      "Evidence-based practice models",
      "Continuous improvement frameworks",
    ],
    avoids: ["Measurement without action", "Quality initiatives without resources", "Ignoring client feedback"],
    requiresFlags: { evidenceWeak: true },
    blockedBy: { evidenceStrong: true },
    scoringWeights: { strategy: 0.2, value: 0.5, profit: 0.1, capability: 0.2 },
  },
  {
    id: "product_system",
    label: "Service System Design",
    description: "Create integrated service ecosystems",
    explores: [
      "Wraparound service models",
      "Integrated care pathways",
      "Multi-service packages",
      "Tiered service offerings",
    ],
    avoids: ["Complexity without coordination", "Service duplication", "Unfunded integration work"],
    requiresFlags: { multipleServices: true, demandGrowing: true },
    blockedBy: { singleService: true },
    scoringWeights: { strategy: 0.3, value: 0.4, profit: 0.1, capability: 0.2 },
  },
  {
    id: "service",
    label: "New Service Development",
    description: "Launch new offerings to meet emerging needs",
    explores: [
      "Market research and needs assessment",
      "Pilot programs and prototypes",
      "Co-design with service users",
      "Adjacent service expansion",
    ],
    avoids: ["New services without demand validation", "Mission creep", "Under-resourced launches"],
    requiresFlags: { demandGrowing: true, governanceOk: true },
    blockedBy: { demandFlat: true },
    scoringWeights: { strategy: 0.4, value: 0.3, profit: 0.1, capability: 0.2 },
  },
  {
    id: "customer_engagement",
    label: "Customer/Participant Engagement",
    description: "Deepen relationships with service users",
    explores: [
      "Co-design and co-production models",
      "Participant feedback systems",
      "Peer support programs",
      "Digital engagement platforms",
    ],
    avoids: ["Tokenistic engagement", "Consultation without follow-through", "Engagement without capacity"],
    requiresFlags: { customerEngagementWeak: true },
    blockedBy: { customerEngagementStrong: true },
    scoringWeights: { strategy: 0.2, value: 0.5, profit: 0.1, capability: 0.2 },
  },
  {
    id: "channel",
    label: "Channel & Access Innovation",
    description: "Reimagine how people access your services",
    explores: [
      "Digital-first service delivery",
      "Outreach and mobile services",
      "Hub and spoke access points",
      "Self-service and guided support",
    ],
    avoids: ["Digital exclusion", "Access changes without consultation", "Technology barriers"],
    requiresFlags: { demandGrowing: true },
    blockedBy: {},
    scoringWeights: { strategy: 0.2, value: 0.3, profit: 0.2, capability: 0.3 },
  },
  {
    id: "brand",
    label: "Brand & Positioning",
    description: "Reshape your market identity and reputation",
    explores: [
      "Brand refresh and messaging",
      "Thought leadership and sector influence",
      "Community awareness campaigns",
      "Digital presence and storytelling",
    ],
    avoids: ["Rebranding without substance", "Marketing over mission", "Inconsistent messaging"],
    requiresFlags: {},
    blockedBy: {},
    scoringWeights: { strategy: 0.3, value: 0.3, profit: 0.2, capability: 0.2 },
  },
]

export function generateInnovationRecommendations(
  data: any,
  scores: AssessmentResult["scores"],
): {
  recommendations: InnovationRecommendation[]
  blocked: BlockedInnovation[]
} {
  const flags = {
    multipleServices: data.serviceFootprint === "MULTI" || data.serviceFootprint === "GROUP",
    evidenceWeak: data.evidenceStrength === "weak",
    processDrag: data.processEfficiency === "inefficient",
    customerEngagementWeak: data.customerEngagement === "weak",
    demandGrowing: data.demandTrend === "growing",
    fundingFlat: data.fundingTrend === "flat" || data.fundingTrend === "declining",
    governanceOk: data.governance >= 6,
  }

  const inverseFlags = {
    singleService: data.serviceFootprint === "SINGLE",
    evidenceStrong: data.evidenceStrength === "strong",
    processEfficient: data.processEfficiency === "efficient",
    customerEngagementStrong: data.customerEngagement === "strong",
    demandFlat: data.demandTrend === "stable" || data.demandTrend === "declining",
    fundingGrowing: data.fundingTrend === "growing",
    governancePoor: data.governance < 6,
  }

  const recommendations: InnovationRecommendation[] = []
  const blocked: BlockedInnovation[] = []

  for (const opportunity of INNOVATION_OPPORTUNITIES) {
    // Check if blocked
    const isBlocked = Object.entries(opportunity.blockedBy).some(([key, required]) => {
      if (!required) return false
      return inverseFlags[key as keyof typeof inverseFlags]
    })

    if (isBlocked) {
      const blockReason = Object.entries(opportunity.blockedBy)
        .filter(([key, required]) => required && inverseFlags[key as keyof typeof inverseFlags])
        .map(([key]) => {
          const reasons: Record<string, string> = {
            singleService: "Single service model limits this approach",
            evidenceStrong: "Already have strong evidence systems",
            processEfficient: "Processes are already efficient",
            customerEngagementStrong: "Customer engagement is already strong",
            demandFlat: "Stable or declining demand reduces priority",
            fundingGrowing: "Growing funding reduces urgency",
            governancePoor: "Governance capability needed first",
          }
          return reasons[key] || "Current constraints"
        })[0]

      blocked.push({
        id: opportunity.id,
        label: opportunity.label,
        reason: blockReason,
      })
      continue
    }

    // Check if opportunity flags are met
    const flagsMet = Object.entries(opportunity.requiresFlags).every(([key, required]) => {
      if (!required) return true
      return flags[key as keyof typeof flags]
    })

    if (!flagsMet) continue

    // Calculate priority score
    const normalizedScores = {
      strategy: scores.strategy / 20,
      value: scores.value / 20,
      profit: scores.profit / 25,
      capability: scores.capability / 20,
    }

    // Invert scores - lower scores = higher priority
    const gapScores = {
      strategy: 1 - normalizedScores.strategy,
      value: 1 - normalizedScores.value,
      profit: 1 - normalizedScores.profit,
      capability: 1 - normalizedScores.capability,
    }

    const score =
      gapScores.strategy * opportunity.scoringWeights.strategy +
      gapScores.value * opportunity.scoringWeights.value +
      gapScores.profit * opportunity.scoringWeights.profit +
      gapScores.capability * opportunity.scoringWeights.capability

    recommendations.push({
      id: opportunity.id,
      label: opportunity.label,
      why: opportunity.description,
      explore: opportunity.explores,
      avoid: opportunity.avoids,
      priorityRank: 0, // Will be set after sorting
      score,
    })
  }

  // Sort by score (highest first) and assign ranks
  recommendations.sort((a, b) => b.score - a.score)
  recommendations.forEach((rec, index) => {
    rec.priorityRank = index + 1
  })

  // Only keep top 3
  return {
    recommendations: recommendations.slice(0, 3),
    blocked,
  }
}
