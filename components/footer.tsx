import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-8 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-primary tracking-wider">
              HOLÍRNA
            </span>
            <span className="text-foreground/80 text-xs tracking-[0.3em] uppercase">Kolín</span>
          </Link>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Holírna Kolín. Všechna práva vyhrazena.
          </p>

          {/* Links */}
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
