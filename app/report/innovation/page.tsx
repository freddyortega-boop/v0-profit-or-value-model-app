"use client"

import { useEffect, useState } from "react"
import { useAssessmentStore } from "@/lib/store"
import { Target, Lightbulb, XCircle, Calendar } from "lucide-react"

export default function InnovationReportPage() {
  const { responses, results } = useAssessmentStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !responses || !results) {
    return (
      <div className="min-h-screen bg-white p-12 flex items-center justify-center">
        <p className="text-gray-600">Loading report...</p>
      </div>
    )
  }

  // Generate sample innovation opportunities based on scores
  const innovations = []

  if (results.profitScore.percentage < 60) {
    innovations.push({
      title: "Service-Level Profitability Analysis",
      category: "Profit Model",
      description:
        "Implement detailed tracking of revenue and costs at the service level to identify cross-subsidization patterns and optimize funding allocation.",
      impact: "High",
      effort: "Medium",
    })
  }

  if (results.valueScore.percentage < 60) {
    innovations.push({
      title: "Outcome Measurement Framework",
      category: "Value Model",
      description:
        "Develop systematic approach to measuring and reporting participant outcomes to strengthen evidence base and funder confidence.",
      impact: "High",
      effort: "Medium",
    })
  }

  if (results.capabilityScore.percentage < 60) {
    innovations.push({
      title: "Digital Process Automation",
      category: "Capability",
      description:
        "Automate repetitive administrative processes to reduce operational drag and free up staff for high-value activities.",
      impact: "Medium",
      effort: "Medium",
    })
  }

  return (
    <div className="min-h-screen bg-white p-12 print:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b-4 border-gray-900 pb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
              <Target className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Innovation Summary</h1>
              <p className="text-gray-600">Strategic Improvement Opportunities</p>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-lg font-semibold text-gray-900">{responses.orgName}</p>
              <p className="text-gray-600">{responses.sector}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Generated</p>
              <p className="font-semibold">{new Date(results.completedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Innovation Opportunities */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Recommended Innovation Pathways</h2>
          <p className="text-gray-600">
            Based on your assessment, these opportunities offer the highest potential to strengthen alignment and
            address strategic tensions.
          </p>
          <div className="space-y-4">
            {innovations.map((innovation, index) => (
              <div key={index} className="border-2 border-gray-200 p-6 rounded-lg">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-6 h-6 text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{innovation.title}</h3>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">{innovation.category}</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-3">{innovation.description}</p>
                    <div className="flex gap-4 text-sm">
                      <span className="text-gray-600">
                        <strong>Impact:</strong> {innovation.impact}
                      </span>
                      <span className="text-gray-600">
                        <strong>Effort:</strong> {innovation.effort}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next 90 Days */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Next 90 Days Priority</h2>
          <div className="border-l-4 border-blue-600 bg-blue-50 p-6">
            <div className="flex items-start gap-4">
              <Calendar className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Immediate Focus</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  {results.profitScore.percentage < 60
                    ? "Conduct service-level financial analysis to understand true costs and profitability across your portfolio."
                    : results.strategyScore.percentage < 60
                      ? "Facilitate board workshop to clarify and align on strategic priorities."
                      : "Strengthen capability in weakest operational pillar through targeted investment."}
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">
                    <strong>Owner:</strong>{" "}
                    {results.profitScore.percentage < 60
                      ? "CFO"
                      : results.strategyScore.percentage < 60
                        ? "CEO"
                        : "COO"}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Board Decision Required:</strong> {results.totalScore < 60 ? "Yes" : "No"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blocked Opportunities */}
        {(responses.governanceOk === false || results.weakestLinkApplied) && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Opportunities to Revisit Later</h2>
            <p className="text-gray-600">
              These innovations are currently blocked by capability constraints. Address foundational gaps first.
            </p>
            <div className="border-2 border-gray-300 bg-gray-50 p-6 rounded-lg opacity-75">
              <div className="flex items-start gap-4">
                <XCircle className="w-6 h-6 text-gray-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Advanced Analytics Platform</h3>
                  <p className="text-gray-600 mb-2">
                    Blocked: Requires stronger systems and governance capability before implementation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t-2 border-gray-200 pt-6 text-center text-sm text-gray-500">
          <p>Innovation opportunities are personalized based on your assessment results.</p>
          <p className="mt-1">© {new Date().getFullYear()} Strategic Alignment Assessment Tool</p>
        </div>
      </div>
    </div>
  )
}
