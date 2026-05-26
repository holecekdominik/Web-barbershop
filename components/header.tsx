"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Domů", href: "#" },
  { label: "Služby", href: "#services" },
  { label: "Galerie", href: "#gallery" },
  { label: "O nás", href: "#about" },
  { label: "Kontakt", href: "#contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-playfair)] text-2xl lg:text-3xl font-bold text-primary tracking-wider">
              HOLÍRNA
            </span>
            <span className="text-foreground/80 text-sm tracking-[0.3em] uppercase">Kolín</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm tracking-wider text-muted-foreground hover:text-primary transition-colors uppercase"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 px-6">
              <Link href="#contact">Rezervovat</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Přepnout menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-6 border-t border-border/50 mt-2 pt-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm tracking-wider text-muted-foreground hover:text-primary transition-colors uppercase py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 mt-2">
                <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  Rezervovat
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
