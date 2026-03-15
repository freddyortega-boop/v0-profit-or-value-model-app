export const sampleNDISReport = {
  responses: {
    org: {
      name: "Community Pathways NDIS",
      sector: "NDIS",
      sizeBand: "5_20M",
      serviceFootprint: "MULTI",
      assessmentDateISO: "2026-01-02T00:00:00.000Z",
    },
    ndisContext: {
      setting: "COMMUNITY",
      region: "METRO_PLUS_REGIONAL",
    },
  },
  results: {
    scores: {
      strategy: 15,
      value: 16,
      profit: 9,
      capability: 14,
      alignment: 6,
      total: 60,
      ratingBand: "AT_RISK",
      weakestCapabilityPillar: "SYSTEMS",
      weakestLinkCapApplied: false,
    },
    constraints: {
      fundingFragile: true,
      workforceFragile: false,
      systemsImmature: true,
      governanceWeak: false,
      highProcessDrag: true,
      evidenceWeak: true,
    },
    tensions: [
      {
        id: "t_strategy_funding",
        title: "Strategy ambitions exceed funding flexibility",
        detail:
          "The organisation has a clear growth strategy, but current NDIS pricing and margin pressure make it difficult to execute without redesigning how services are funded and delivered.",
      },
      {
        id: "t_demand_margin",
        title: "Demand is growing while funding is tightening",
        detail:
          "Participant demand continues to rise, but pricing constraints mean growth increases operational risk unless efficiency or funding flexibility improves.",
      },
      {
        id: "t_value_evidence",
        title: "Value is strong but not consistently evidenced",
        detail:
          "Frontline outcomes appear positive, but inconsistent evidence limits confidence in funding discussions and future sustainability planning.",
      },
    ],
    innovation: {
      recommendations: [
        {
          id: "profit_model",
          label: "Profit Model",
          why: "Your value is strong, but funding settings are exposing you to margin pressure. Redesigning the funding model is the fastest lever.",
          explore: [
            "Tiered service options for higher-complexity cohorts",
            "Blended funding (fee + partner + grants) for non-core support",
            "Make cross-subsidy explicit and governed",
          ],
          avoid: ["Cutting service quality to chase margin", "Scaling volume while unit economics are negative"],
          priorityRank: 1,
          score: 4.3,
        },
        {
          id: "product_system",
          label: "Product System",
          why: "You already deliver multiple components — differentiation comes from packaging them into simpler pathways that reduce admin and improve outcomes.",
          explore: [
            "Wraparound bundles (core supports + navigation)",
            "Standardised pathways for common participant journeys",
            "Reduce duplication across programs",
          ],
          avoid: ["Over-complex bundles with unclear eligibility", "Bundling that hides loss-making services"],
          priorityRank: 2,
          score: 3.9,
        },
        {
          id: "process",
          label: "Process",
          why: "Process drag is consuming capacity. Streamlining workflow lifts delivery without increasing headcount.",
          explore: [
            "Digital intake + triage",
            "Automate claims/rosters where possible",
            "Risk-based assurance (less admin, clearer oversight)",
          ],
          avoid: ["New approvals and forms", "Tech changes without adoption support"],
          priorityRank: 3,
          score: 3.7,
        },
      ],
      blocked: [
        {
          id: "brand",
          label: "Brand",
          reason:
            "Brand investment won't fix structural funding pressure or immature systems. Stabilise funding and delivery first.",
        },
        {
          id: "channel",
          label: "Channel",
          reason:
            "Channel expansion increases complexity when systems are immature and process drag is high. Fix intake/claims workflow first.",
        },
      ],
      next90Days: {
        firstMove:
          "Stabilise unit economics by tightening intake/claims workflow and introducing governed service tiers for higher complexity cohorts.",
        ownerRole: "CFO",
        boardDecisionNeeded: "YES",
        boardDecisionDetail:
          "Approve service tier definitions and the 90-day focus on unit economics + workflow simplification before growth.",
      },
    },
  },
} as const

export const sampleAgedCareReport = {
  responses: {
    org: {
      name: "Silver Horizons Aged Care",
      sector: "AGED_CARE",
      sizeBand: "OVER_20M",
      serviceFootprint: "GROUP",
      assessmentDateISO: "2026-01-02T00:00:00.000Z",
    },
  },
  results: {
    scores: {
      strategy: 14,
      value: 13,
      profit: 11,
      capability: 12,
      alignment: 7,
      total: 57,
      ratingBand: "AT_RISK",
      weakestCapabilityPillar: "WORKFORCE",
      weakestLinkCapApplied: true,
    },
    constraints: {
      fundingFragile: false,
      workforceFragile: true,
      systemsImmature: false,
      governanceWeak: false,
      highProcessDrag: true,
    },
    tensions: [
      {
        id: "t_workforce_cost",
        title: "Workforce constraints are limiting service sustainability",
        detail:
          "Rising labour costs and workforce shortages are placing pressure on service delivery and margins, particularly across multi-site operations.",
      },
      {
        id: "t_process_drag",
        title: "Process inefficiency is eroding frontline capacity",
        detail:
          "Manual rostering, reporting, and quality workflows are consuming management time that could otherwise stabilise workforce and service consistency.",
      },
      {
        id: "t_cost_pressure",
        title: "Cost growth is outpacing funding flexibility",
        detail:
          "Even with strong intent and stable demand, margin compression increases risk unless productivity, workforce utilisation, or funding structure improves.",
      },
    ],
    innovation: {
      recommendations: [
        {
          id: "process",
          label: "Process",
          why: "The fastest sustainability win is removing process drag across rostering, reporting, and handovers — lifting capacity without adding headcount.",
          explore: [
            "Standardise rostering rules and reduce manual exceptions",
            "Automate routine reporting and quality workflows",
            "Risk-based assurance: fewer checks, better oversight",
          ],
          avoid: ["Adding new approval layers", "Rolling out tech without training and adoption support"],
          priorityRank: 1,
          score: 4.2,
        },
        {
          id: "channel",
          label: "Channel",
          why: "You can protect access and grow demand without expanding fixed cost by shifting some services to hybrid delivery and partner channels.",
          explore: [
            "Hybrid models (in-home + tele / virtual touchpoints)",
            "Outreach/in-reach partnerships with hospitals and GPs",
            "Triage pathways to match intensity to need",
          ],
          avoid: [
            "Launching new channels without workforce and governance readiness",
            "Expanding footprint before stabilising utilisation",
          ],
          priorityRank: 2,
          score: 3.8,
        },
        {
          id: "profit_model",
          label: "Profit Model",
          why: "Margin compression requires clearer service tiers and cost-to-serve discipline to sustain quality and workforce stability.",
          explore: [
            "Define service tiers based on acuity and intensity",
            "Make cross-subsidy explicit (what is subsidised, why, and how long)",
            "Introduce productivity guardrails and unit cost tracking",
          ],
          avoid: ["Across-the-board cuts that reduce quality", "Growth targets that ignore cost-to-serve reality"],
          priorityRank: 3,
          score: 3.6,
        },
      ],
      blocked: [
        {
          id: "brand",
          label: "Brand",
          reason:
            "Brand work won't materially change workforce availability or margin pressure. Fix delivery capacity and unit cost first.",
        },
        {
          id: "structure",
          label: "Structure",
          reason:
            "Structural change adds disruption. Stabilise workforce and processes before re-organising service lines.",
        },
      ],
    },
  },
} as const

export const sampleAgedCareHomeCareReport = {
  responses: {
    org: {
      name: "Silver Horizons Home Care",
      sector: "AGED_CARE",
      sizeBand: "5_20M",
      serviceFootprint: "MULTI",
      assessmentDateISO: "2026-01-02T00:00:00.000Z",
    },
    agedCareContext: {
      setting: "HOME_CARE",
      regions: "METRO_PLUS_REGIONAL",
    },
  },
  results: {
    scores: {
      strategy: 14,
      value: 14,
      profit: 10,
      capability: 11,
      alignment: 6,
      total: 56,
      ratingBand: "AT_RISK",
      weakestCapabilityPillar: "WORKFORCE",
      weakestLinkCapApplied: true,
    },
    constraints: {
      fundingFragile: false,
      workforceFragile: true,
      systemsImmature: false,
      governanceWeak: false,
      highProcessDrag: true,
    },
    tensions: [
      {
        id: "t_travel_utilisation",
        title: "Travel time is eroding clinician/carer utilisation",
        detail:
          "In-home delivery makes travel and schedule gaps a hidden cost. Without tight route planning and visit design, margins compress quickly.",
      },
      {
        id: "t_demand_capacity",
        title: "Demand is rising faster than roster capacity",
        detail:
          "New clients and higher acuity are stretching workforce availability, increasing overtime, missed visits, and service variability.",
      },
      {
        id: "t_admin_drag",
        title: "Admin and reporting load is consuming frontline capacity",
        detail:
          "Manual scheduling, documentation and follow-ups are reducing time available for direct care and continuity.",
      },
    ],
    innovation: {
      recommendations: [
        {
          id: "process",
          label: "Process",
          why: "Home care economics are won or lost in scheduling, routing, and documentation. Process improvements lift utilisation without new staff.",
          explore: [
            "Route optimisation + tighter time windows (reduce dead travel)",
            "Standard visit designs by cohort (short/medium/complex)",
            "Simplify documentation and automate reminders/follow-ups",
          ],
          avoid: ["Adding new forms and approvals", "Tech changes without adoption and training"],
          priorityRank: 1,
          score: 4.3,
        },
        {
          id: "channel",
          label: "Channel",
          why: "Hybrid delivery can protect access and reduce travel burden while maintaining client experience.",
          explore: [
            "Hybrid touchpoints (tele-check-ins + in-home when needed)",
            "Partnership pathways with GPs, hospitals, community hubs",
            "Triage model to match visit intensity to need",
          ],
          avoid: [
            "Scaling new channels without workforce readiness",
            "Offering hybrid care without clear clinical/service guardrails",
          ],
          priorityRank: 2,
          score: 3.9,
        },
        {
          id: "profit_model",
          label: "Profit Model",
          why: "Margin pressure improves when cost-to-serve is explicit and service tiers reflect intensity and travel.",
          explore: [
            "Define service tiers that account for travel + complexity",
            "Introduce utilisation targets and unit cost monitoring",
            "Make cross-subsidy explicit and time-bound (governed)",
          ],
          avoid: ["Across-the-board cuts that hit continuity", "Growing volume with unmanaged travel cost"],
          priorityRank: 3,
          score: 3.6,
        },
      ],
      blocked: [
        {
          id: "brand",
          label: "Brand",
          reason:
            "Brand investment won't materially improve utilisation or workforce capacity under current constraints.",
        },
        {
          id: "structure",
          label: "Structure",
          reason:
            "Restructures add disruption; home care needs operational tightening first (routing, rostering, documentation).",
        },
      ],
      next90Days: {
        firstMove:
          "Implement route optimisation and standard visit designs to lift utilisation and reduce travel waste.",
        ownerRole: "COO",
        boardDecisionNeeded: "YES",
        boardDecisionDetail:
          "Approve a 90-day operational reset focused on utilisation, routing, and documentation simplification.",
      },
    },
  },
} as const

export const sampleAgedCareResidentialReport = {
  responses: {
    org: {
      name: "Silver Horizons Residential Care",
      sector: "AGED_CARE",
      sizeBand: "OVER_20M",
      serviceFootprint: "GROUP",
      assessmentDateISO: "2026-01-02T00:00:00.000Z",
    },
    agedCareContext: {
      setting: "RESIDENTIAL",
      facilities: 4,
    },
  },
  results: {
    scores: {
      strategy: 14,
      value: 13,
      profit: 11,
      capability: 12,
      alignment: 7,
      total: 57,
      ratingBand: "AT_RISK",
      weakestCapabilityPillar: "WORKFORCE",
      weakestLinkCapApplied: true,
    },
    constraints: {
      fundingFragile: false,
      workforceFragile: true,
      systemsImmature: false,
      governanceWeak: false,
      highProcessDrag: true,
    },
    tensions: [
      {
        id: "t_roster_mix",
        title: "Roster mix is misaligned to acuity and care minutes reality",
        detail:
          "When staffing mix and shift design don't reflect resident complexity, quality risk rises and overtime costs creep upward.",
      },
      {
        id: "t_quality_systems",
        title: "Quality systems create admin load without improving control",
        detail:
          "Quality and assurance activity is heavy, but not always risk-based. This creates fatigue and inconsistent follow-through.",
      },
      {
        id: "t_cost_pressure",
        title: "Cost growth is outpacing funding flexibility",
        detail:
          "Labour cost inflation and agency reliance are compressing margin. Sustainability depends on workforce stability and better roster design.",
      },
    ],
    innovation: {
      recommendations: [
        {
          id: "process",
          label: "Process",
          why: "Residential stability improves fastest by redesigning rosters, handovers, and quality workflows to reduce waste and agency reliance.",
          explore: [
            "Roster redesign by acuity and predictable peaks (shift design)",
            "Risk-based assurance (focus on high-risk controls only)",
            "Standardise handovers and incident follow-up loops",
          ],
          avoid: ["More paperwork as a response to risk", "Quality activity not linked to actual risk trends"],
          priorityRank: 1,
          score: 4.1,
        },
        {
          id: "structure",
          label: "Structure",
          why: "Multi-site operations can reduce overhead and improve quality consistency when roles and accountability are standardised.",
          explore: [
            "Shared services for HR/roster/finance across facilities",
            "Clear accountability map for quality, clinical, and operations",
            "Standard role definitions and escalation pathways",
          ],
          avoid: [
            "Large restructures without a clear operating model",
            "Centralisation that removes local clinical judgement",
          ],
          priorityRank: 2,
          score: 3.8,
        },
        {
          id: "profit_model",
          label: "Profit Model",
          why: "Margin protection requires stronger unit cost control and clearer service-intensity planning tied to resident mix.",
          explore: [
            "Unit cost per occupied bed day and per care minute tracking",
            "Reduce agency reliance through retention and internal pool",
            "Define service intensity bands and align resources",
          ],
          avoid: ["Blanket cost cuts that affect care outcomes", "Chasing occupancy without workforce readiness"],
          priorityRank: 3,
          score: 3.5,
        },
      ],
      blocked: [
        {
          id: "channel",
          label: "Channel",
          reason:
            "Channel expansion won't materially relieve residential workforce constraints; prioritise roster and quality operating model first.",
        },
        {
          id: "brand",
          label: "Brand",
          reason:
            "Brand investment won't stabilise staffing mix, agency reliance, or quality system effectiveness in the next 90 days.",
        },
      ],
      next90Days: {
        firstMove: "Redesign roster mix and shift patterns to reduce overtime/agency reliance and stabilise quality.",
        ownerRole: "COO",
        boardDecisionNeeded: "YES",
        boardDecisionDetail:
          "Approve a 90-day roster/quality operating model reset and agree the top 3 risk-based controls to focus on.",
      },
    },
  },
} as const
