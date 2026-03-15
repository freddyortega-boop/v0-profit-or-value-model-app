import type { AssessmentResponses, ComputedResults } from "./types"

export function renderBoardHtml(payload: { responses: AssessmentResponses; results: ComputedResults }): string {
  const { responses, results } = payload
  const { scores, constraints, tensions } = results

  // Format date
  const today = new Date().toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // Format rating band
  const ratingBand = results.scores.ratingBand?.replace(/_/g, " ") || "N/A"

  // Check for weakest link constraint
  const hasWeakestLink = constraints.capabilityScore <= 12

  // Format sector
  const sector = responses.org?.sector || "N/A"
  const careSetting =
    responses.agedCareContext?.setting === "HOME_CARE"
      ? "Home Care"
      : responses.agedCareContext?.setting === "RESIDENTIAL"
        ? "Residential"
        : null

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Board Alignment Summary</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 11pt;
            line-height: 1.5;
            color: #1f1f1f;
            padding: 20mm;
            max-width: 210mm;
          }
          h1 { font-size: 24pt; font-weight: 700; margin-bottom: 8pt; line-height: 1.2; }
          h2 { font-size: 16pt; font-weight: 600; margin: 24pt 0 12pt 0; }
          h3 { font-size: 12pt; font-weight: 600; margin: 16pt 0 8pt 0; }
          p { margin-bottom: 8pt; }
          .header { margin-bottom: 20pt; padding-bottom: 12pt; border-bottom: 2px solid #e5e7eb; }
          .meta { font-size: 10pt; color: #6b7280; margin-top: 4pt; }
          .score-card { background: #f7f8fb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16pt; margin: 16pt 0; }
          .score-value { font-size: 32pt; font-weight: 700; color: #2f3a5f; }
          .rating-band { display: inline-block; background: #2f3a5f; color: white; padding: 4pt 12pt; border-radius: 4px; font-size: 10pt; font-weight: 600; margin-top: 8pt; }
          table { width: 100%; border-collapse: collapse; margin: 16pt 0; }
          th, td { text-align: left; padding: 10pt 12pt; border-bottom: 1px solid #e5e7eb; }
          th { background: #f7f8fb; font-weight: 600; font-size: 10pt; text-transform: uppercase; letter-spacing: 0.5px; }
          .progress-bar { background: #e5e7eb; height: 6pt; border-radius: 3pt; overflow: hidden; margin-top: 4pt; }
          .progress-fill { background: #5a6faf; height: 100%; }
          .note { background: #fef3c7; border-left: 4px solid #d6a64a; padding: 12pt; margin: 16pt 0; font-size: 10pt; }
          .tension { margin-bottom: 16pt; padding: 12pt; background: #f7f8fb; border-left: 3px solid #5a6faf; border-radius: 4px; }
          .tension-badge { display: inline-block; background: #2f3a5f; color: white; width: 24pt; height: 24pt; border-radius: 50%; text-align: center; line-height: 24pt; font-weight: 600; font-size: 11pt; margin-right: 8pt; }
          .footer { margin-top: 32pt; padding-top: 16pt; border-top: 1px solid #e5e7eb; font-size: 9pt; color: #6b7280; line-height: 1.6; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${responses.org?.name || "Organization"}</h1>
          <p class="meta">Sector: ${sector}${careSetting ? ` (${careSetting})` : ""} | Assessment Date: ${today}</p>
        </div>

        <div class="score-card">
          <h2 style="margin: 0;">Overall Alignment Score</h2>
          <div class="score-value">${scores.total}/100</div>
          <span class="rating-band">${ratingBand}</span>
        </div>

        <h2>Pillar Scores</h2>
        <table>
          <thead>
            <tr>
              <th>Pillar</th>
              <th style="text-align: right; width: 80pt;">Score</th>
              <th style="width: 120pt;">Progress</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Strategy Clarity</td>
              <td style="text-align: right;">${scores.strategy}/20</td>
              <td>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(scores.strategy / 20) * 100}%;"></div>
                </div>
              </td>
            </tr>
            <tr>
              <td>Value Model</td>
              <td style="text-align: right;">${scores.value}/20</td>
              <td>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(scores.value / 20) * 100}%;"></div>
                </div>
              </td>
            </tr>
            <tr>
              <td>Profit/Funding Model</td>
              <td style="text-align: right;">${scores.profit}/25</td>
              <td>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(scores.profit / 25) * 100}%;"></div>
                </div>
              </td>
            </tr>
            <tr>
              <td>Capability</td>
              <td style="text-align: right;">${scores.capability}/20</td>
              <td>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(scores.capability / 20) * 100}%;"></div>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong>Board Alignment</strong></td>
              <td style="text-align: right;"><strong>${scores.alignment}/15</strong></td>
              <td>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(scores.alignment / 15) * 100}%;"></div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        ${
          hasWeakestLink
            ? `
        <div class="note">
          <strong>Note:</strong> Overall score is constrained by capability pillar (≤2/5 in any dimension). 
          Strengthening capability unlocks higher strategic alignment.
        </div>
        `
            : ""
        }

        <h2>Top 3 Strategic Tensions</h2>
        ${tensions
          .slice(0, 3)
          .map(
            (tension, idx) => `
        <div class="tension">
          <div style="display: flex; align-items: start;">
            <span class="tension-badge">${idx + 1}</span>
            <div style="flex: 1;">
              <h3 style="margin: 0 0 8pt 0;">${tension.title}</h3>
              <p style="margin: 0;">${tension.description}</p>
            </div>
          </div>
        </div>
        `,
          )
          .join("")}

        <div class="footer">
          <p><strong>About this report:</strong></p>
          <p>
            This report is a diagnostic tool to surface strategic tensions and innovation opportunities. 
            Outputs are indicative, not definitive, and reflect self-reported inputs. 
            Use as a starting point for board discussion, not as an audit or external validation.
          </p>
        </div>
      </body>
    </html>
  `
}

export function renderInnovationHtml(payload: { responses: AssessmentResponses; results: ComputedResults }): string {
  const { responses, results } = payload
  const { innovation } = results

  const primary = innovation.recommendations.find((r) => r.priorityRank === 1)
  const secondary = innovation.recommendations.filter((r) => r.priorityRank === 2 || r.priorityRank === 3)

  // Format date
  const today = new Date().toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Innovation Opportunity Summary</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 11pt;
            line-height: 1.5;
            color: #1f1f1f;
            padding: 20mm;
            max-width: 210mm;
          }
          h1 { font-size: 24pt; font-weight: 700; margin-bottom: 8pt; line-height: 1.2; }
          h2 { font-size: 16pt; font-weight: 600; margin: 24pt 0 12pt 0; }
          h3 { font-size: 12pt; font-weight: 600; margin: 12pt 0 8pt 0; }
          p { margin-bottom: 8pt; }
          .header { margin-bottom: 20pt; padding-bottom: 12pt; border-bottom: 2px solid #e5e7eb; }
          .meta { font-size: 10pt; color: #6b7280; margin-top: 4pt; }
          .primary-card { background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%); border: 2px solid #5a6faf; border-radius: 8px; padding: 20pt; margin: 16pt 0; }
          .badge { display: inline-block; background: #2f3a5f; color: white; padding: 4pt 12pt; border-radius: 4px; font-size: 9pt; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
          .opportunity-title { font-size: 18pt; font-weight: 700; margin: 12pt 0 8pt 0; }
          .why-text { font-size: 12pt; color: #4b5563; margin-bottom: 16pt; line-height: 1.6; }
          .explore-avoid { display: grid; grid-template-columns: 1fr 1fr; gap: 16pt; margin-top: 16pt; }
          .explore-section, .avoid-section { background: white; padding: 12pt; border-radius: 6px; border: 1px solid #e5e7eb; }
          .section-title { font-weight: 600; font-size: 11pt; margin-bottom: 8pt; }
          .explore-section .section-title { color: #10b981; }
          .avoid-section .section-title { color: #ef4444; }
          ul { margin-left: 16pt; }
          li { margin-bottom: 6pt; font-size: 10pt; line-height: 1.5; }
          .secondary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12pt; margin: 16pt 0; }
          .secondary-card { background: #f7f8fb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 12pt; }
          .blocked-item { background: #fef3c7; border-left: 4px solid #d6a64a; padding: 10pt; margin-bottom: 8pt; border-radius: 4px; }
          .blocked-title { font-weight: 600; font-size: 10pt; margin-bottom: 4pt; }
          .blocked-reason { font-size: 9pt; color: #6b7280; line-height: 1.4; }
          .next90-card { background: #f0fdf4; border: 2px solid #10b981; border-radius: 8px; padding: 16pt; margin: 16pt 0; }
          .next90-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12pt; margin-top: 12pt; }
          .next90-item { }
          .next90-label { font-size: 9pt; text-transform: uppercase; letter-spacing: 0.5px; color: #6b7280; margin-bottom: 4pt; }
          .next90-value { font-weight: 600; font-size: 11pt; }
          .footer { margin-top: 32pt; padding-top: 16pt; border-top: 1px solid #e5e7eb; font-size: 9pt; color: #6b7280; line-height: 1.6; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Innovation Opportunity Summary</h1>
          <p class="meta">${responses.org?.name || "Organization"} | ${today}</p>
        </div>

        ${
          primary
            ? `
        <div class="primary-card">
          <span class="badge">Primary Opportunity</span>
          <h2 class="opportunity-title">${primary.label}</h2>
          <p class="why-text">${primary.why}</p>
          
          <div class="explore-avoid">
            <div class="explore-section">
              <div class="section-title">✓ Explore</div>
              <ul>
                ${primary.explore.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
            <div class="avoid-section">
              <div class="section-title">✗ Avoid</div>
              <ul>
                ${primary.avoid.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
        `
            : ""
        }

        ${
          secondary.length > 0
            ? `
        <h2>Secondary Opportunities</h2>
        <div class="secondary-grid">
          ${secondary
            .map(
              (rec) => `
          <div class="secondary-card">
            <h3>${rec.label}</h3>
            <p style="font-size: 10pt; color: #6b7280;">${rec.why}</p>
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
        <h2>Not the Right Focus Right Now</h2>
        ${innovation.blocked
          .slice(0, 4)
          .map(
            (blocked) => `
        <div class="blocked-item">
          <div class="blocked-title">${blocked.label}</div>
          <div class="blocked-reason">${blocked.reason}</div>
        </div>
        `,
          )
          .join("")}
        `
            : ""
        }

        <div class="next90-card">
          <h2 style="margin: 0 0 4pt 0;">Next 90 Days Focus</h2>
          <div class="next90-grid">
            <div class="next90-item">
              <div class="next90-label">First Move</div>
              <div class="next90-value">${innovation.next90Days.firstMove}</div>
            </div>
            <div class="next90-item">
              <div class="next90-label">Owner</div>
              <div class="next90-value">${innovation.next90Days.ownerRole}</div>
            </div>
          </div>
          ${
            innovation.next90Days.boardDecisionNeeded === "YES"
              ? `
          <div style="margin-top: 12pt; padding: 10pt; background: white; border-radius: 4px; border: 1px solid #10b981;">
            <strong style="font-size: 10pt;">Board Decision Required:</strong>
            <p style="font-size: 9pt; margin-top: 4pt; color: #6b7280;">${innovation.next90Days.boardDecisionDetail}</p>
          </div>
          `
              : ""
          }
        </div>

        <div class="footer">
          <p><strong>About this report:</strong></p>
          <p>
            Innovation recommendations are based on your strategic alignment assessment. 
            They reflect identified gaps and organizational constraints. 
            Use these as discussion prompts with your leadership team and board.
          </p>
        </div>
      </body>
    </html>
  `
}
