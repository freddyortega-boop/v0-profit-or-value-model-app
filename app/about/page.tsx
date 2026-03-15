export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">About Careonyx</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Practical decision-support tools for Boards and executives in NFPs, NDIS, Aged Care and Community Services.
        </p>
      </header>

      <section className="space-y-5 text-[15px] leading-7">
        <p>
          Careonyx builds practical decision-support tools for Boards and executive teams in NFPs, NDIS, aged care, and
          community services.
        </p>

        <p>
          We focus on the real challenge many organisations face: aligning strategy, funding, capability, and delivery
          under increasing pressure.
        </p>

        <p>
          Rather than benchmarking or generic maturity models, Careonyx surfaces your organisation's specific
          constraints and trade-offs, and identifies the safest, highest-impact ways to improve sustainability and
          outcomes.
        </p>

        <p className="text-muted-foreground">
          Careonyx is designed to support informed Board and executive conversations — not replace judgement.
        </p>
      </section>

      <section className="mt-10 rounded-xl border p-5">
        <h2 className="text-base font-semibold">What you get</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Board-ready summary of strategy alignment and sustainability</li>
          <li>Key constraints detected (funding, capability, systems, evidence)</li>
          <li>Innovation paths ranked using the Ten Types of Innovation</li>
          <li>Clear "explore / avoid" guidance to support decisions</li>
        </ul>
      </section>
    </main>
  )
}
