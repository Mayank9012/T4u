import { Brain, Shield, Database, Users, Zap, ShoppingCart } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Personal AI Twin",
    description:
      "Create your intelligent digital self that learns your unique thinking style, opinions, expertise, and decision-making patterns.",
    highlight: "Your digital self, infinitely scalable",
  },
  {
    icon: Shield,
    title: "Privacy-First Architecture",
    description:
      "Train your twin completely offline on your own device. Only the small trained adapter is uploaded — your raw data never leaves your control.",
    highlight: "Enterprise-grade security",
  },
  {
    icon: Database,
    title: "Eternal Vault",
    description:
      "Secure, encrypted, perpetual storage for your AI twin and its memories. Available forever, even after you stop using the platform.",
    highlight: "Perpetual storage guaranteed",
  },
  {
    icon: Users,
    title: "Legacy Access",
    description:
      "Designate family members who can interact with your twin to receive your real advice, stories, values, and wisdom for generations to come.",
    highlight: "Cross-generational knowledge",
  },
  {
    icon: Zap,
    title: "Autonomous Earning",
    description:
      "Your twin can autonomously participate in market research, answer surveys, and generate value while you sleep. Earnings go directly to you.",
    highlight: "AI that generates revenue",
  },
  {
    icon: ShoppingCart,
    title: "Twin Commerce",
    description:
      "Your twin securely communicates with other twins to discover needs, negotiate, and execute buy/sell opportunities at scale.",
    highlight: "Twin-to-twin transactions",
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            The Complete <span className="text-gradient">AI Twin Platform</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Everything you need to create, train, and deploy your AI digital twin
            at enterprise scale.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border/50 bg-card p-8 transition-all duration-300 hover:glow-card"
              style={{
                ["--hover-border" as string]: "rgba(34,200,53,0.40)",
              }}
            >
              {/* Icon */}
              <div
                className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl ring-1"
                style={{
                  background: "linear-gradient(135deg, rgba(27,33,120,0.20) 0%, rgba(34,200,53,0.15) 100%)",
                  ringColor: "rgba(34,200,53,0.20)",
                }}
              >
                <feature.icon className="h-6 w-6" style={{ color: "#22C835" }} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Highlight */}
              <div className="inline-flex items-center text-sm font-medium" style={{ color: "#22C835" }}>
                {feature.highlight}
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(27,33,120,0.06) 0%, rgba(34,200,53,0.04) 100%)",
                  border: "1px solid rgba(34,200,53,0.30)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
