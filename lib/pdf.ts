import chromium from "@sparticuz/chromium"
import { chromium as pwChromium } from "playwright-core"

export async function htmlToPdfBuffer(html: string) {
  const executablePath = await chromium.executablePath()

  const browser = await pwChromium.launch({
    args: chromium.args,
    executablePath,
    headless: chromium.headless,
    defaultViewport: chromium.defaultViewport,
  })

  try {
    const page = await browser.newPage()
    await page.setContent(html, { waitUntil: "networkidle" })

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "12mm", right: "12mm", bottom: "14mm", left: "12mm" },
    })

    return Buffer.from(pdf)
  } finally {
    await browser.close()
  }
}
