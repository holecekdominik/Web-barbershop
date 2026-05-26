import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-barber.jpg"
          alt="Luxury barbershop interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-20">
        <div className="max-w-3xl">
          {/* Tagline */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Prémiová péče</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
            <span className="block text-balance">Prémiové střihy a oholení</span>
            <span className="block text-primary text-balance">Holírna Kolín</span>
          </h1>

          {/* Description */}
          <p className="text-lg lg:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Zažijte precizní střihy, horké ručníky a luxusní péči v prostředí navrženém
            pro pravého gentlemana.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base tracking-wider"
            >
                <Link href="#contact">
                Rezervovat termín
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary px-8 py-6 text-base tracking-wider"
            >
              <Link href="#services">Prohlédnout služby</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-border/50 max-w-lg">
            <div>
              <div className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground mt-1">Let praxe</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-bold text-primary">50 000+</div>
              <div className="text-sm text-muted-foreground mt-1">Spokojených klientů</div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-bold text-primary">5,0</div>
              <div className="text-sm text-muted-foreground mt-1">Hodnocení</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2">
        
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  )
}
