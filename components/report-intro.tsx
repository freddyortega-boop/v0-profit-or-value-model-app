type Sector = "NDIS" | "AGED_CARE" | "NFP" | "COMMUNITY" | string
type CareSetting = "HOME_CARE" | "RESIDENTIAL" | string

const sectorContext: Record<string, string> = {
  NDIS: "In the context of the NDIS, organisations are balancing participant outcomes, workforce availability, pricing constraints and increasing regulatory expectations.",

  AGED_CARE:
    "In the context of aged care, organisations are balancing quality and safety expectations, workforce sustainability, funding reform and delivery complexity.",

  NFP: "In the not-for-profit sector, organisations are balancing mission delivery, funding reliability and organisational capability under increasing scrutiny.",

  COMMUNITY:
    "In community services, organisations are balancing demand growth, workforce pressures and funding constraints while maintaining service quality.",
}

function careSettingClause(setting?: CareSetting) {
  if (setting === "HOME_CARE") {
    return " This includes the added complexity of delivering care across dispersed settings and travel-based utilisation."
  }
  if (setting === "RESIDENTIAL") {
    return " This includes the operational intensity of 24/7 service delivery and workforce rostering."
  }
  return ""
}

export function ReportIntro({
  sector,
  careSetting,
}: {
  sector?: Sector
  careSetting?: CareSetting
}) {
  const baseContext =
    (sector && sectorContext[sector]) ||
    "Organisations are increasingly required to make strategic decisions under funding, workforce and capability constraints."

  const settingClause = careSettingClause(careSetting)

  return (
    <section className="mb-6 rounded-2xl border p-5">
      <h2 className="text-base font-semibold mb-2">Purpose of this report</h2>

      <p className="text-sm leading-6 text-muted-foreground">
        This report is intended to support Board and executive discussion about the organisation's current strategic
        alignment and sustainability. It brings together signals across strategy, value, funding economics and
        organisational capability to highlight where constraints and trade-offs may be emerging.
      </p>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {baseContext}
        {settingClause}
      </p>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The outputs are indicative rather than definitive. They are designed to surface areas for focused discussion,
        not to replace judgement or detailed analysis. Boards may agree or disagree with specific signals; the value
        lies in making assumptions explicit and informing prioritisation.
      </p>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The report reflects the organisation's self-reported inputs at the time of assessment and should be read in that
        context.
      </p>
    </section>
  )
}
