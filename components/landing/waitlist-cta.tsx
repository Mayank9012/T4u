"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"

export function WaitlistCTA() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes("@")) {
      setErrorMessage("Please enter a valid email address")
      setStatus("error")
      return
    }

    setStatus("loading")
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const waitlist = JSON.parse(localStorage.getItem("teams4u_waitlist") || "[]")
    waitlist.push({ email, timestamp: new Date().toISOString() })
    localStorage.setItem("teams4u_waitlist", JSON.stringify(waitlist))

    setStatus("success")
    setEmail("")
  }

  const benefits = [
    "Early access to the platform",
    "Priority for enterprise features",
    "Exclusive founder updates",
  ]

  return (
    <section id="waitlist" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-20"
          style={{
            background:
              "linear-gradient(135deg, rgba(27,33,120,0.6) 0%, rgba(34,200,53,0.4) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
          style={{
            border: "1px solid rgba(34,200,53,0.35)",
            background: "rgba(34,200,53,0.08)",
          }}
        >
          <Sparkles className="h-4 w-4" style={{ color: "#22C835" }} />
          <span className="text-sm font-medium" style={{ color: "#22C835" }}>
            Limited Early Access
          </span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-4">
          Be Part of the <span className="text-gradient">Revolution</span>
        </h2>

        <p className="text-lg text-muted-foreground mb-8">
          Join 5,000+ visionaries who are shaping the future of AI digital twins.
        </p>

        {/* Form */}
        {status === "success" ? (
          <div
            className="rounded-2xl p-8 animate-in fade-in duration-500"
            style={{
              border: "1px solid rgba(34,200,53,0.35)",
              background: "rgba(34,200,53,0.08)",
            }}
          >
            <CheckCircle2
              className="h-12 w-12 mx-auto mb-4"
              style={{ color: "#22C835" }}
            />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              You&apos;re on the list!
            </h3>
            <p className="text-muted-foreground">
              We&apos;ll notify you when Teams4U launches. Get ready to meet your digital twin.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status === "error") setStatus("idle")
                }}
                className="h-12 bg-secondary/50 border-border/50 text-foreground placeholder:text-muted-foreground"
                disabled={status === "loading"}
              />
              <Button
                type="submit"
                size="lg"
                className="h-12 text-white hover:opacity-90 px-6 whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg, #1B2178 0%, #22C835 100%)",
                }}
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <Spinner className="h-5 w-5" />
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
            {status === "error" && (
              <p className="mt-2 text-sm text-destructive">{errorMessage}</p>
            )}
          </form>
        )}

        {/* Benefits */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" style={{ color: "#22C835" }} />
              <span className="text-sm text-muted-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
