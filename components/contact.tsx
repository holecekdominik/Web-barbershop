import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: MapPin,
    label: "Adresa",
    value: "Masarykova 12, 280 02 Kolín, Česko",
    href: "https://maps.google.com?q=Masarykova+12+Kolin",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+420 322 123 456",
    href: "tel:+420322123456",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "info@holirna-kolin.cz",
    href: "mailto:info@holirna-kolin.cz",
  },
]

const hours = [
  { days: "Pondělí - Pátek", time: "09:00 - 19:00" },
  { days: "Sobota", time: "09:00 - 15:00" },
  { days: "Neděle", time: "Zavřeno" },
]

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Kontakt</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-foreground">
            Rezervujte návštěvu
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Připraveni na prémiovou péči? Rezervujte termín nebo nám napište s dotazem.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">Kontaktní informace</h3>
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="flex items-start gap-4 group"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                    <div className="text-foreground group-hover:text-primary transition-colors">{item.value}</div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Hours */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Otevírací doba</h3>
              </div>
              <div className="space-y-3">
                {hours.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.days}</span>
                    <span className="text-foreground">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-foreground mb-4">Sledujte nás</h3>
              <div className="flex gap-4">
                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <Instagram className="w-5 h-5 text-primary" />
                </Link>
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <Facebook className="w-5 h-5 text-primary" />
                </Link>
              </div>
            </div>
          </div>

          {/* Booking CTA */}
          <div className="bg-background rounded-lg border border-border/50 p-8 lg:p-10 flex flex-col justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Připraveni na změnu vzhledu?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Rezervujte termín online a zažijte rozdíl. Návštěvy bez objednání jsou možné, ale doporučujeme rezervaci.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6 text-base tracking-wider w-full sm:w-auto"
              >
                Rezervovat
              </Button>
              <p className="mt-4 text-sm text-muted-foreground">
                Nebo nám zavolejte na <Link href="tel:+420322123456" className="text-primary hover:underline">+420 322 123 456</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
