import { Button } from "@/components/ui/button"
import { Shield, Cloud, Users, Code, HeadphonesIcon, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const enterpriseFeatures = [
  {
    icon: Shield,
    title: "SOC 2 Compliance Ready",
    description: "Enterprise-grade security with audit trails and compliance controls.",
  },
  {
    icon: Cloud,
    title: "Private Cloud Deployment",
    description: "Deploy on your own infrastructure or our secure private cloud.",
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Advanced access controls, role management, and team analytics.",
  },
  {
    icon: Code,
    title: "API Access",
    description: "Full API access for custom integrations with your existing tools.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Priority support with a dedicated customer success manager.",
  },
]

const benefits = [
  "Unlimited team members",
  "Custom SLA agreements",
  "On-premise deployment option",
  "White-label solutions",
  "Advanced analytics dashboard",
  "Priority feature requests",
]

export function Enterprise() {
  return (
    <section id="enterprise" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column */}
          <div>
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
              style={{
                border: "1px solid rgba(27,33,120,0.40)",
                background: "rgba(27,33,120,0.12)",
              }}
            >
              <span className="text-sm font-medium" style={{ color: "#6B73CC" }}>
                Enterprise
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6">
              Built for <span className="text-gradient">Enterprise Scale</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Deploy Teams4U across your organization with enterprise-grade security,
              compliance, and dedicated support. Scale to thousands of AI twins while
              maintaining complete control.
            </p>

            {/* Benefits List */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-5 w-5 flex-shrink-0"
                    style={{ color: "#22C835" }}
                  />
                  <span className="text-sm text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button
              size="lg"
              className="text-white hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #1B2178 0%, #22C835 100%)" }}
              asChild
            >
              <Link href="mailto:enterprise@teams4u.ai">Contact Sales</Link>
            </Button>
          </div>

          {/* Right Column - Feature Cards */}
          <div className="grid gap-4">
            {enterpriseFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-accent/30"
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0 ring-1"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(27,33,120,0.20) 0%, rgba(34,200,53,0.15) 100%)",
                    ringColor: "rgba(34,200,53,0.20)",
                  }}
                >
                  <feature.icon className="h-5 w-5" style={{ color: "#22C835" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
