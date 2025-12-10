"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
            S
          </div>
          <span className="font-bold text-lg hidden sm:inline">SmartShopper Hub</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/login" className="text-sm hover:text-primary transition">
            Login
          </Link>
          <Link href="/login" className="text-sm hover:text-primary transition">
            About us
          </Link>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Sign up
          </Button>
        </nav>
      </div>
    </header>
  )
}
