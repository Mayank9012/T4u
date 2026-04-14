export function Vision() {
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/20 overflow-hidden">
      {/* Background glows */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "rgba(27,33,120,0.15)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "rgba(34,200,53,0.10)" }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-8">
          The Future of <span className="text-gradient">Digital Identity</span>
        </h2>

        <blockquote className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground leading-relaxed font-light">
          &ldquo;We&apos;re not just building AI assistants. We&apos;re creating a new paradigm where your
          knowledge, values, and wisdom persist beyond your physical presence. Join us in building
          the world&apos;s first network of 10 million digital twins.&rdquo;
        </blockquote>

        <div className="mt-8 flex items-center justify-center gap-4">
          <div
            className="h-px w-16"
            style={{
              background: "linear-gradient(to right, transparent, #22C835)",
            }}
          />
          <span className="text-sm font-medium" style={{ color: "#22C835" }}>
            Teams4U Vision
          </span>
          <div
            className="h-px w-16"
            style={{
              background: "linear-gradient(to left, transparent, #22C835)",
            }}
          />
        </div>
      </div>
    </section>
  )
}
