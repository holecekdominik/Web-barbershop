import { Scissors, Sparkles, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Scissors,
    title: "Klasický střih",
    description: "Precizní střih na míru včetně poradenství, mytí a stylingu.",
    price: "650 Kč",
    duration: "45 min",
  },
  {
    icon: Sparkles,
    title: "Klasické oholení",
    description: "Oholení břitvou s horkým ručníkem a prémiovou péčí po zákroku.",
    price: "450 Kč",
    duration: "30 min",
  },
  {
    icon: Scissors,
    title: "Úprava vousů",
    description: "Profesionální zastřihávání, tvarování a kondicionování vousů.",
    price: "350 Kč",
    duration: "25 min",
  },
  {
    icon: Sparkles,
    title: "Balíček Executive",
    description: "Kompletní balíček: střih, holení s horkým ručníkem, úprava vousů a masáž hlavy.",
    price: "1 200 Kč",
    duration: "90 min",
  },
  {
    icon: Scissors,
    title: "Dětský střih",
    description: "Trpělivé a přátelské služby pro mladé klienty do 12 let.",
    price: "250 Kč",
    duration: "30 min",
  },
  {
    icon: Sparkles,
    title: "Zjemnění šedivění",
    description: "Jemná barevná úprava pro přirozené splynutí šedin.",
    price: "550 Kč",
    duration: "45 min",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Co nabízíme</span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-foreground">
            Služby
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Od precizních střihů po luxusní péči — každá služba je navržena tak, aby
            vám poskytla vynikající zážitek.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 group"
            >
              <CardContent className="p-6 lg:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-primary">
                    {service.price}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
