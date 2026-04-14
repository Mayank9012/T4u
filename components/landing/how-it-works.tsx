import { Upload, Cpu, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Create",
    description:
      "Upload your knowledge, personality, and expertise. Documents, notes, voice recordings — anything that represents you.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Train",
    description:
      "Private, local training that never leaves your device. Your AI twin learns your unique patterns and decision-making style.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deploy",
    description:
      "Your twin operates 24/7 across the Teams4U network. It answers, earns, and interacts — all while staying true to you.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            From Human to Twin in{" "}
            <span className="text-gradient">Three Steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Simple, secure, and designed for everyone — from creators to enterprise teams.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block"
            style={{
              background:
                "linear-gradient(to bottom, rgba(27,33,120,0.5), rgba(34,200,53,0.5), rgba(27,33,120,0.5))",
            }}
          />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="relative rounded-2xl border border-border/50 bg-card p-8 lg:p-10">
                  {/* Number Badge */}
                  <div
                    className="absolute -top-4 left-8 inline-flex items-center justify-center rounded-full px-4 py-1"
                    style={{
                      background:
                        "linear-gradient(135deg, #1B2178 0%, #22C835 100%)",
                    }}
                  >
                    <span className="text-sm font-bold text-white">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ring-1"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(27,33,120,0.20) 0%, rgba(34,200,53,0.15) 100%)",
                      ringColor: "rgba(34,200,53,0.20)",
                    }}
                  >
                    <step.icon className="h-7 w-7" style={{ color: "#22C835" }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-semibold text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (mobile) */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center py-4 lg:hidden">
                    <div
                      className="h-8 w-px"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(27,33,120,0.5), rgba(34,200,53,0.5))",
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
