import type { AssessmentResponses, ComputedResults } from "./types"

export function renderBoardHtml(payload: {
  responses: AssessmentResponses
  results: ComputedResults
}): string {
  const { responses, results } = payload
  const { orgName, sector } = responses
  const { scores, ratingBand, tensions } = results

  // Calculate percentages
  const strategyPct = Math.round((scores.strategy / 20) * 100)
  const valuePct = Math.round((scores.value / 20) * 100)
  const profitPct = Math.round((scores.profit / 25) * 100)
  const capabilityPct = Math.round((scores.capability / 20) * 100)
  const totalPct = Math.round((scores.total / 100) * 100)

  // Check for weakest link
  const weakestLink =
    responses.capabilityPeople <= 2 ||
    responses.capabilityData <= 2 ||
    responses.capabilityProcess <= 2 ||
    responses.capabilityInfra <= 2

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Board Alignment Summary</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      line-height: 1.5;
      color: #1a1a1a;
      background: #fff;
      padding: 24px;
    }
    .header {
      margin-bottom: 32px;
      border-bottom: 2px solid #e5e5e5;
      padding-bottom: 16px;
    }
    h1 {
      font-size: 28px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 14px;
      color: #666;
    }
    .section {
      margin-bottom: 24px;
    }
    .section-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 12px;
      color: #333;
    }
    .score-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }
    .score-card {
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      padding: 16px;
    }
    .score-label {
      font-size: 13px;
      color: #666;
      margin-bottom: 8px;
    }
    .score-value {
      font-size: 32px;
      font-weight: 700;
      color: #1a1a1a;
    }
    .score-bar {
      height: 8px;
      background: #f0f0f0;
      border-radius: 4px;
      margin-top: 8px;
      overflow: hidden;
    }
    .score-bar-fill {
      height: 100%;
      background: #8b5cf6;
      border-radius: 4px;
    }
    .overall-score {
      border: 2px solid #8b5cf6;
      background: #faf5ff;
      grid-column: 1 / -1;
    }
    .rating-band {
      font-size: 16px;
      color: #8b5cf6;
      font-weight: 600;
      margin-top: 8px;
    }
    .info-box {
      background: #fef3c7;
      border: 1px solid #fbbf24;
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 16px;
      font-size: 13px;
    }
    .tensions-list {
      list-style: none;
    }
    .tension-item {
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 12px;
    }
    .tension-title {
      font-weight: 600;
      margin-bottom: 4px;
    }
    .tension-desc {
      font-size: 13px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Board Alignment Summary</h1>
    <div class="subtitle">${orgName} • ${sector}</div>
  </div>

  <div class="section">
    <h2 class="section-title">Strategic Alignment Score</h2>
    <div class="score-grid">
      <div class="score-card">
        <div class="score-label">Strategy Clarity</div>
        <div class="score-value">${scores.strategy}/20</div>
        <div class="score-bar">
          <div class="score-bar-fill" style="width: ${strategyPct}%"></div>
        </div>
      </div>
      <div class="score-card">
        <div class="score-label">Value Model</div>
        <div class="score-value">${scores.value}/20</div>
        <div class="score-bar">
          <div class="score-bar-fill" style="width: ${valuePct}%"></div>
        </div>
      </div>
      <div class="score-card">
        <div class="score-label">Profit/Funding Model</div>
        <div class="score-value">${scores.profit}/25</div>
        <div class="score-bar">
          <div class="score-bar-fill" style="width: ${profitPct}%"></div>
        </div>
      </div>
      <div class="score-card">
        <div class="score-label">Capability</div>
        <div class="score-value">${scores.capability}/20</div>
        <div class="score-bar">
          <div class="score-bar-fill" style="width: ${capabilityPct}%"></div>
        </div>
      </div>
      <div class="score-card overall-score">
        <div class="score-label">Overall Alignment</div>
        <div class="score-value">${scores.total}/100</div>
        <div class="rating-band">${ratingBand.replace(/_/g, " ")}</div>
        <div class="score-bar">
          <div class="score-bar-fill" style="width: ${totalPct}%"></div>
        </div>
      </div>
    </div>
    ${
      weakestLink
        ? `<div class="info-box">
      <strong>Note:</strong> One or more capability pillars scored ≤2/5, capping the Overall Score at 75 per weakest-link logic.
    </div>`
        : ""
    }
  </div>

  ${
    tensions.length > 0
      ? `
  <div class="section">
    <h2 class="section-title">Top Strategic Tensions</h2>
    <ul class="tensions-list">
      ${tensions
        .map(
          (t) => `
        <li class="tension-item">
          <div class="tension-title">${t.title}</div>
          <div class="tension-desc">${t.description}</div>
        </li>
      `,
        )
        .join("")}
    </ul>
  </div>
  `
      : ""
  }
</body>
</html>
  `.trim()
}

export function renderInnovationHtml(payload: {
  responses: AssessmentResponses
  results: ComputedResults
}): string {
  const { responses, results } = payload
  const { orgName } = responses
  const { innovation } = results

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Innovation Opportunities</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      line-height: 1.5;
      color: #1a1a1a;
      background: #fff;
      padding: 24px;
    }
    .header {
      margin-bottom: 32px;
      border-bottom: 2px solid #e5e5e5;
      padding-bottom: 16px;
    }
    h1 {
      font-size: 28px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 14px;
      color: #666;
    }
    .section {
      margin-bottom: 24px;
    }
    .section-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 12px;
      color: #333;
    }
    .opportunity-card {
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 12px;
    }
    .opportunity-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .opportunity-desc {
      font-size: 13px;
      color: #666;
      margin-bottom: 8px;
    }
    .opportunity-score {
      font-size: 12px;
      color: #8b5cf6;
      font-weight: 600;
    }
    .next90 {
      background: #faf5ff;
      border: 2px solid #8b5cf6;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 24px;
    }
    .next90-title {
      font-size: 16px;
      font-weight: 600;
      color: #8b5cf6;
      margin-bottom: 8px;
    }
    .blocked-list {
      list-style: none;
    }
    .blocked-item {
      border-left: 3px solid #ef4444;
      padding-left: 12px;
      margin-bottom: 12px;
    }
    .blocked-name {
      font-weight: 600;
      margin-bottom: 4px;
    }
    .blocked-reason {
      font-size: 13px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Innovation Opportunities</h1>
    <div class="subtitle">${orgName}</div>
  </div>

  ${
    innovation.next90Days
      ? `
  <div class="next90">
    <div class="next90-title">🎯 Next 90 Days Focus</div>
    <div>${innovation.next90Days.title}</div>
  </div>
  `
      : ""
  }

  ${
    innovation.primary.length > 0
      ? `
  <div class="section">
    <h2 class="section-title">Primary Recommendations</h2>
    ${innovation.primary
      .map(
        (opp) => `
      <div class="opportunity-card">
        <div class="opportunity-title">${opp.title}</div>
        <div class="opportunity-desc">${opp.why}</div>
        <div class="opportunity-score">Priority Score: ${opp.score}</div>
      </div>
    `,
      )
      .join("")}
  </div>
  `
      : ""
  }

  ${
    innovation.secondary.length > 0
      ? `
  <div class="section">
    <h2 class="section-title">Secondary Opportunities</h2>
    ${innovation.secondary
      .map(
        (opp) => `
      <div class="opportunity-card">
        <div class="opportunity-title">${opp.title}</div>
        <div class="opportunity-desc">${opp.why}</div>
        <div class="opportunity-score">Priority Score: ${opp.score}</div>
      </div>
    `,
      )
      .join("")}
  </div>
  `
      : ""
  }

  ${
    innovation.blocked.length > 0
      ? `
  <div class="section">
    <h2 class="section-title">Not Recommended (Yet)</h2>
    <ul class="blocked-list">
      ${innovation.blocked
        .map(
          (block) => `
        <li class="blocked-item">
          <div class="blocked-name">${block.title}</div>
          <div class="blocked-reason">${block.reason}</div>
        </li>
      `,
        )
        .join("")}
    </ul>
  </div>
  `
      : ""
  }
</body>
</html>
  `.trim()
}
