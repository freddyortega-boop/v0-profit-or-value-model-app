import Link from "next/link"

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      {/* HERO */}
      <section className="rounded-2xl border p-8 md:p-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Board-ready strategy alignment and sustainability — in minutes
          </h1>

          <p className="mt-4 text-sm md:text-base text-muted-foreground">
            For NFPs, NDIS and Aged Care providers. Assess strategy clarity, value, funding economics and capability.
            Get a one-page Board summary with constraints detected and ranked innovation paths.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/assessment/setup"
              className="inline-flex items-center justify-center rounded-xl bg-foreground px-4 py-2 text-sm font-medium text-background"
            >
              Run assessment
            </Link>

            <Link
              href="/sample-report"
              className="inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              View sample Board report
            </Link>

            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Pricing
            </Link>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Decision-support only — designed to guide discussion, not replace judgement.
          </p>
        </div>

        {/* Quick proof points */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border p-4">
            <div className="text-sm font-semibold">One-page Board summary</div>
            <div className="mt-1 text-xs text-muted-foreground">Scores, tensions, constraints, and clear actions.</div>
          </div>
          <div className="rounded-xl border p-4">
            <div className="text-sm font-semibold">Constraints-first</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Funding, workforce, systems, process drag, evidence strength.
            </div>
          </div>
          <div className="rounded-xl border p-4">
            <div className="text-sm font-semibold">Innovation paths ranked</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Ten Types of Innovation applied safely for care sectors.
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border p-6">
          <h2 className="text-lg font-semibold">What you get</h2>
          <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-muted-foreground">
            <li>Strategy Clarity score (and where it breaks down)</li>
            <li>Value + evidence strength signal</li>
            <li>Funding economics and unit-cost pressure indicators</li>
            <li>Capability constraints (workforce, systems, governance)</li>
            <li>Top tensions that explain the real problem</li>
            <li>Ranked innovation paths (explore / avoid)</li>
          </ul>
        </div>

        <div className="rounded-2xl border p-6">
          <h2 className="text-lg font-semibold">How it works</h2>

          <div className="mt-4 space-y-4">
            <div className="rounded-xl border p-4">
              <div className="text-sm font-semibold">1) Answer short prompts</div>
              <div className="mt-1 text-xs text-muted-foreground">
                Strategy, value, funding economics, and capability.
              </div>
            </div>

            <div className="rounded-xl border p-4">
              <div className="text-sm font-semibold">2) Review constraints + tensions</div>
              <div className="mt-1 text-xs text-muted-foreground">
                A clear explanation of what's limiting sustainability right now.
              </div>
            </div>

            <div className="rounded-xl border p-4">
              <div className="text-sm font-semibold">3) Use innovation paths to decide</div>
              <div className="mt-1 text-xs text-muted-foreground">
                Ranked recommendations that are safe and realistic for your context.
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-muted/40 border p-4">
            <div className="text-sm font-semibold">Built for Board conversations</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Outputs are designed to be discussed and challenged — not treated as "the answer".
            </div>
          </div>
        </div>
      </section>

      {/* TRUST + CTA */}
      <section className="mt-10 rounded-2xl border p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Want to see the output first?</h2>
            <p className="text-sm text-muted-foreground mt-1">
              View a sample Board report (NDIS + Aged Care variants) before running an assessment.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/sample-report"
              className="inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              View sample report
            </Link>
            <Link
              href="/assessment/setup"
              className="inline-flex items-center justify-center rounded-xl bg-foreground px-4 py-2 text-sm font-medium text-background"
            >
              Run assessment
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER NOTE */}
      <p className="mt-8 text-xs text-muted-foreground">
        Care sectors are regulated and complex. This tool supports judgement and decision-making — it does not provide
        legal, compliance, or clinical advice.
      </p>
    </main>
  )
}
