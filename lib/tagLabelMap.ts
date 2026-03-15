/**
 * Maps engine explainability tags to board-safe display labels.
 * Keep this small and stable. Add only when a tag appears in outputs.
 */
export const tagLabelMap: Record<string, string> = {
  // Funding / economics
  fundingFragile: "Funding fragility",
  "profitScore<=12": "Profit pressure",
  // Operations / capability
  highProcessDrag: "Process drag",
  "capabilityScore<=12": "Capability constraint",
  workforceFragile: "Workforce constraint",
  systemsImmature: "Systems maturity gap",
  // Strategy / alignment
  "alignment<=7": "Strategy–delivery misalignment",
  // Evidence / outcomes
  evidenceWeak: "Weak outcomes evidence",
  // Fallback / generic
  contextualSelection: "Context-driven selection",
}
