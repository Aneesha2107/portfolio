import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl">👿</div>
              <span className="font-bold text-foreground">Kuromi</span>
            </div>
            <p className="text-sm text-foreground/70">Crafting digital mischief with design and code.</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-foreground">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-foreground/70 hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-sm text-foreground/70 hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-sm text-foreground/70 hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-foreground">Connect</h3>
            <div className="flex flex-col gap-2">
              <a href="https://twitter.com" className="text-sm text-foreground/70 hover:text-primary transition-colors">
                Twitter
              </a>
              <a
                href="https://linkedin.com"
                className="text-sm text-foreground/70 hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a href="https://github.com" className="text-sm text-foreground/70 hover:text-primary transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-foreground/50">
          <p>© 2025 Kuromi. All mischief rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
