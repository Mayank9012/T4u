export function Metrics() {
  const metrics = [
    { value: "10M+", label: "Target AI Twins", description: "Building the largest network" },
    { value: "24/7", label: "Autonomous Operation", description: "Your twin never sleeps" },
    { value: "Forever", label: "Data Persistence", description: "Across generations" },
    { value: "100%", label: "Privacy First", description: "Your data stays yours" },
  ]

  return (
    <section
      className="relative py-24"
      style={{
        background:
          "linear-gradient(135deg, rgba(27,33,120,0.18) 0%, rgba(34,200,53,0.08) 100%)",
        borderTop: "1px solid rgba(34,200,53,0.15)",
        borderBottom: "1px solid rgba(34,200,53,0.15)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div
                className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                style={{
                  background: "linear-gradient(135deg, #22C835 0%, #1B8F28 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {metric.value}
              </div>
              <div className="mt-2 text-lg font-semibold text-foreground">
                {metric.label}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {metric.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
