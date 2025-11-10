"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="text-2xl font-bold text-primary">👿</div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Kuromi
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={`font-medium transition-all ${
              isActive("/") ? "text-primary" : "text-foreground/70 hover:text-foreground"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`font-medium transition-all ${
              isActive("/about") ? "text-primary" : "text-foreground/70 hover:text-foreground"
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`rounded-lg px-4 py-2 font-semibold transition-all ${
              isActive("/contact")
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "bg-primary text-primary-foreground hover:bg-accent hover:shadow-lg hover:shadow-primary/20"
            }`}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}
