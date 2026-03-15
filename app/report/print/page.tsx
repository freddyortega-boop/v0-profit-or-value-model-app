import { ReportIntro } from "@/components/report-intro"
import { BoardDiscussionPrompts } from "@/components/board-discussion-prompts"

function safeParse(raw: string | null) {
  if (!raw) return null
  try {
    return JSON.parse(decodeURIComponent(raw))
  } catch {
    return null
  }
}

export default function PrintReportPage({ searchParams }: { searchParams: { p?: string } }) {
  const payload = safeParse(searchParams.p ?? null)

  if (!payload) {
    return (
      <main style={{ padding: 32, fontFamily: "system-ui" }}>
        <h1>Board Report</h1>
        <p>No payload provided.</p>
      </main>
    )
  }

  const { responses, results } = payload
  const sector = responses?.org?.sector
  const careSetting = responses?.agedCareContext?.setting

  const scores = results?.scores ?? {}
  const constraints = results?.constraints ?? {}
  const tensions = results?.tensions ?? []
  const innovation = results?.innovation

  return (
    <main className="mx-auto max-w-5xl px-8 py-10 bg-white text-black">
      <h1 className="text-2xl font-semibold">Board Report</h1>
      <p className="mt-1 text-sm text-gray-600">
        {responses?.org?.name ?? "Organisation"} • {sector ?? "Sector"}
      </p>

      <div className="mt-6">
        <ReportIntro sector={sector} careSetting={careSetting} />
      </div>

      <section className="rounded-2xl border p-5 mb-6">
        <h2 className="font-semibold mb-3">Scores</h2>
        <div className="grid gap-3 grid-cols-3 text-sm">
          {["strategy", "value", "profit", "capability", "alignment", "total"].map((k) => (
            <div key={k} className="rounded-xl border p-3">
              <div className="text-gray-600 capitalize">{k}</div>
              <div className="text-lg font-semibold">
                {scores?.[k]}
                {k === "total" && scores?.ratingBand ? (
                  <span className="ml-2 text-xs text-gray-600">({scores.ratingBand})</span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border p-5 mb-6">
        <h2 className="font-semibold mb-2">Key constraints detected</h2>
        <div className="grid gap-3 grid-cols-2 text-sm">
          <div className="rounded-xl border p-3">
            <div className="text-gray-600">Funding fragility</div>
            <div className="font-medium">{constraints?.fundingFragile ? "HIGH" : "LOW"}</div>
          </div>
          <div className="rounded-xl border p-3">
            <div className="text-gray-600">Systems maturity</div>
            <div className="font-medium">{constraints?.systemsImmature ? "HIGH" : "OK"}</div>
          </div>
          <div className="rounded-xl border p-3">
            <div className="text-gray-600">Process drag</div>
            <div className="font-medium">{constraints?.highProcessDrag ? "HIGH" : "OK"}</div>
          </div>
          <div className="rounded-xl border p-3">
            <div className="text-gray-600">Evidence strength</div>
            <div className="font-medium">{constraints?.evidenceWeak ? "WEAK" : "OK"}</div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border p-5 mb-6">
        <h2 className="font-semibold mb-3">Top tensions</h2>
        <div className="space-y-3">
          {tensions.slice(0, 3).map((t: any) => (
            <div key={t.id} className="rounded-xl border p-4">
              <div className="font-medium">{t.title}</div>
              <div className="text-sm text-gray-600 mt-1">{t.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {innovation?.recommendations?.length > 0 && (
        <section className="rounded-2xl border p-5 mb-6">
          <h2 className="font-semibold mb-2">Innovation paths most likely to make a difference</h2>
          <div className="space-y-4">
            {innovation.recommendations
              .sort((a: any, b: any) => a.priorityRank - b.priorityRank)
              .slice(0, 3)
              .map((r: any) => (
                <div key={r.id} className="rounded-xl border p-4">
                  <div className="font-medium">
                    {r.priorityRank === 1 ? "Primary: " : "Also consider: "}
                    {r.label}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{r.why}</div>

                  <div className="mt-4 grid gap-3 grid-cols-2">
                    <div>
                      <div className="text-sm font-medium">Explore</div>
                      <ul className="text-sm list-disc pl-5 mt-1 space-y-1">
                        {(r.explore ?? []).slice(0, 3).map((x: string, i: number) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Avoid</div>
                      <ul className="text-sm list-disc pl-5 mt-1 space-y-1">
                        {(r.avoid ?? []).slice(0, 2).map((x: string, i: number) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      <div className="mt-2">
        <BoardDiscussionPrompts sector={sector} careSetting={careSetting} />
      </div>

      <p className="mt-6 text-xs text-gray-500">
        Decision-support only. Indicative outputs based on self-reported inputs.
      </p>
    </main>
  )
}
