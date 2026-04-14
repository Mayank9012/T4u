"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Navy glow — top left */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse-slow"
        style={{ background: "rgba(27,33,120,0.30)" }}
      />
      {/* Green glow — bottom right */}
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse-slow"
        style={{ background: "rgba(34,200,53,0.18)", animationDelay: "2s" }}
      />

      {/* Centre orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20">
        <div
          className="absolute inset-0 rounded-full animate-float"
          style={{
            background: "linear-gradient(135deg, #1B2178 0%, #22C835 100%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          {/* Announcement badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8"
            style={{
              border: "1px solid rgba(34,200,53,0.35)",
              background: "rgba(34,200,53,0.08)",
            }}
          >
            <Sparkles className="h-4 w-4" style={{ color: "#22C835" }} />
            <span className="text-sm font-medium" style={{ color: "#22C835" }}>
              Building the future of digital immortality
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block text-foreground">10 Million</span>
            <span className="block text-gradient mt-2">Digital Twins.</span>
            <span className="block text-foreground mt-2">One Platform.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl lg:text-2xl leading-relaxed">
            Teams4U is building the world&apos;s largest network of AI digital twins —{" "}
            personal AI that thinks, earns, and persists across generations.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-white hover:opacity-90 text-lg px-8 py-6 shadow-lg"
              style={{ background: "linear-gradient(135deg, #1B2178 0%, #22C835 100%)" }}
              asChild
            >
              <Link href="#waitlist">
                Join the Waitlist
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-6 border-border/50 hover:bg-secondary"
              asChild
            >
              <Link href="#enterprise">For Enterprise</Link>
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-16 pt-8 border-t border-border/30">
            <p className="text-sm text-muted-foreground mb-4">
              Trusted by visionaries building the future
            </p>
            <div className="flex items-center justify-center gap-8 opacity-40">
              <div className="h-8 w-24 bg-muted rounded" />
              <div className="h-8 w-28 bg-muted rounded" />
              <div className="h-8 w-20 bg-muted rounded" />
              <div className="hidden sm:block h-8 w-24 bg-muted rounded" />
              <div className="hidden md:block h-8 w-28 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
