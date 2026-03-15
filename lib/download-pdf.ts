export async function downloadPdf(url: string, filename: string, payload: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`PDF generation failed (${res.status}). ${text}`)
  }

  const blob = await res.blob()
  const href = URL.createObjectURL(blob)

  const a = document.createElement("a")
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()

  URL.revokeObjectURL(href)
}
