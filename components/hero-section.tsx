"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Shield, Scan, CheckCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect text-sm text-muted-foreground mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Agentic AI-Powered Detection
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            Detect Deepfakes with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Multi-Agent AI
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed text-pretty">
            Advanced deepfake detection using autonomous AI agents that collaborate, cross-verify, and provide
            transparent authenticity decisions with explainable reasoning.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/analyze">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg">
                Start Analyzing
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg border-border hover:bg-secondary bg-transparent"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          {/* Hero visual - Detection Interface Preview */}
          <div className="relative max-w-4xl mx-auto">
            <div className="gradient-border rounded-2xl overflow-hidden">
              <div className="bg-card p-6 md:p-8">
                {/* Mock detection interface */}
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Media preview */}
                  <div className="flex-1 relative">
                    <div className="aspect-video bg-secondary rounded-lg overflow-hidden relative">
                      <img
                        src="/person-face-portrait-professional.jpg"
                        alt="Media being analyzed"
                        className="w-full h-full object-cover"
                      />
                      {/* Scanning overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent animate-scan pointer-events-none" />
                      <div className="absolute top-4 left-4 flex items-center gap-2 glass-effect px-3 py-1.5 rounded-full">
                        <Scan className="h-4 w-4 text-primary animate-pulse" />
                        <span className="text-sm text-foreground">Analyzing...</span>
                      </div>
                    </div>
                  </div>

                  {/* Analysis results */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Authenticity Score</span>
                      <span className="text-2xl font-bold text-success">94.7%</span>
                    </div>

                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[94.7%] bg-gradient-to-r from-primary to-success rounded-full" />
                    </div>

                    <div className="space-y-3 pt-4">
                      {[
                        { agent: "Visual Agent", status: "Passed", score: 96 },
                        { agent: "Temporal Agent", status: "Passed", score: 93 },
                        { agent: "Audio Agent", status: "Passed", score: 95 },
                        { agent: "Metadata Agent", status: "Passed", score: 94 },
                      ].map((item) => (
                        <div
                          key={item.agent}
                          className="flex items-center justify-between glass-effect px-4 py-2 rounded-lg"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="text-sm text-foreground">{item.agent}</span>
                          </div>
                          <span className="text-sm font-medium text-success">{item.score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 glass-effect p-3 rounded-xl animate-float">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div
              className="absolute -bottom-4 -left-4 glass-effect p-3 rounded-xl animate-float"
              style={{ animationDelay: "1s" }}
            >
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
