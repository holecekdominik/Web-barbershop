import { Award, Users, Heart } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Mistři holiči",
    description: "Náš tým certifikovaných odborníků přináší desetiletí sdružené praxe do každého střihu.",
  },
  {
    icon: Users,
    title: "Individuální přístup",
    description: "Každý klient dostane služby šité na míru podle svého stylu a přání.",
  },
  {
    icon: Heart,
    title: "Prémiové produkty",
    description: "Používáme pouze prvotřídní přípravky od důvěryhodných značek pro zaručený výsledek.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary text-sm tracking-[0.3em] uppercase">O nás</span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Kde tradice potkává <span className="text-primary">moderní styl</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Od roku 2009 Holírna Kolín přetváří péči o vzhled pro správného gentlemana.
              Spojujeme řemeslnou tradici s moderními technikami, abychom vytvořili prostředí,
              kde je každá návštěva malým odpočinkem.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Vstupte k nám a dopřejte si okamžik pro sebe — kvalitní služby a prostředí,
              kde se budete cítit i vypadat skvěle.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="aspect-square bg-card rounded-lg border border-border/50 p-8 flex flex-col justify-center">
              <div className="text-center">
                <div className="font-[family-name:var(--font-playfair)] text-8xl lg:text-9xl font-bold text-primary/20">
                  15
                </div>
                <div className="text-xl lg:text-2xl font-medium text-foreground -mt-4">Let zkušeností</div>
                <div className="mt-6 pt-6 border-t border-border/50">
                  <p className="text-muted-foreground italic">
                    &ldquo;Crafting confidence, one cut at a time.&rdquo;
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/30 rounded-lg -z-10" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-primary/30 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
