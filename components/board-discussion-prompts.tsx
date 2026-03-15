type Sector = "AGED_CARE" | "NDIS" | "NFP" | "COMMUNITY" | string
type CareSetting = "HOME_CARE" | "RESIDENTIAL" | string

export function BoardDiscussionPrompts({
  sector,
  careSetting,
}: {
  sector?: Sector
  careSetting?: CareSetting
}) {
  let contextualPrompt: string | null = null

  if (sector === "AGED_CARE" && careSetting === "HOME_CARE") {
    contextualPrompt =
      "How confident are we that travel time and visit utilisation are visible in our current decision-making?"
  }

  if (sector === "AGED_CARE" && careSetting === "RESIDENTIAL") {
    contextualPrompt =
      "How confident are we that our current roster mix reflects resident acuity rather than historical patterns?"
  }

  return (
    <section className="mt-8 rounded-2xl border p-5 bg-muted/30">
      <h2 className="text-base font-semibold mb-3">Board discussion prompts</h2>

      <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
        <li>Which of these constraints feels most limiting over the next 6–12 months?</li>
        <li>Where do we agree with the signals in this report, and where do we see it differently?</li>
        <li>Which trade-offs are we implicitly accepting today without having discussed them explicitly?</li>
        <li>
          If we focused on only one improvement area this year, which would most improve sustainability without
          increasing risk?
        </li>

        {contextualPrompt && <li className="text-foreground font-medium">{contextualPrompt}</li>}
      </ul>
    </section>
  )
}
