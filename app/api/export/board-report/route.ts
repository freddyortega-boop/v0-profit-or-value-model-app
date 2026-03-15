import { NextResponse } from "next/server"
import { chromium } from "playwright"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const url = new URL(req.url)
  const p = url.searchParams.get("p")

  if (!p) {
    return NextResponse.json({ error: "Missing payload" }, { status: 400 })
  }

  const origin = url.origin
  const printUrl = `${origin}/report/print?p=${p}`

  let browser: any

  try {
    browser = await chromium.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    })

    const page = await browser.newPage()
    await page.goto(printUrl, { waitUntil: "networkidle" })

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "16mm", right: "14mm", bottom: "16mm", left: "14mm" },
    })

    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Careonyx-Board-Report.pdf"`,
      },
    })
  } catch (err: any) {
    return NextResponse.json({ error: "PDF export failed", detail: err?.message ?? String(err) }, { status: 500 })
  } finally {
    if (browser) await browser.close().catch(() => {})
  }
}
