import Link from "next/link"

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="font-semibold tracking-tight">
          Careonyx
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/why-this-exists" className="text-muted-foreground hover:text-foreground">
            Why this exists
          </Link>

          <Link href="/sample-report" className="text-muted-foreground hover:text-foreground">
            Sample report
          </Link>

          <Link href="/pricing" className="text-muted-foreground hover:text-foreground">
            Pricing
          </Link>

          {/* Run assessment button */}
          <Link
            href="/assessment/strategy"
            className="rounded-xl bg-foreground px-3 py-2 text-background text-sm font-medium"
          >
            Run assessment
          </Link>
        </nav>
      </div>
    </header>
  )
}
