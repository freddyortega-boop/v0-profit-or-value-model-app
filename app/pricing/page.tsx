import Link from "next/link"

function TierCard(props: {
  title: string
  price: string
  subtitle: string
  bullets: string[]
  ctaLabel: string
  ctaHref: string
  highlight?: boolean
}) {
  const { title, price, subtitle, bullets, ctaLabel, ctaHref, highlight } = props

  return (
    <div className={["rounded-2xl border p-6", highlight ? "border-foreground/30 bg-muted/40" : ""].join(" ")}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="text-lg font-semibold">{price}</div>
      </div>

      <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <Link
        href={ctaHref}
        className={[
          "mt-6 inline-flex w-full items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium",
          highlight ? "bg-foreground text-background" : "hover:bg-muted",
        ].join(" ")}
      >
        {ctaLabel}
      </Link>
    </div>
  )
}

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">Pricing</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Priced per organisation, not per user. Built for Board-level decision support.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <TierCard
          title="Free"
          price="$0"
          subtitle="Explore the approach and see what the outputs look like."
          bullets={["View sample reports", "Understand scoring + constraints", "No saved data"]}
          ctaLabel="View sample report"
          ctaHref="/sample-report"
        />

        <TierCard
          title="Assessment (one-off)"
          price="$1,500–$3,000"
          subtitle="Ideal for an annual reset, Board workshop, or sustainability check."
          bullets={[
            "Full assessment + Board-ready report",
            "Innovation opportunities + constraints",
            "Exportable summary (PDF once enabled)",
          ]}
          ctaLabel="Run an assessment"
          ctaHref="/assessment/setup"
          highlight
        />

        <TierCard
          title="Organisation (annual)"
          price="$6,000–$12,000 / year"
          subtitle="Ongoing decision support across the year."
          bullets={["Unlimited assessments", "Scenario testing (what changes if…)", "Saved history and Board packs"]}
          ctaLabel="Start with an assessment"
          ctaHref="/assessment/setup"
        />
      </div>

      <section className="mt-10 rounded-xl border p-5">
        <h2 className="text-base font-semibold">Optional support</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Some organisations choose facilitation or advisory support. This is separate and not required to use the
          platform.
        </p>
      </section>
    </main>
  )
}
