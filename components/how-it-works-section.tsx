import { Upload, Cpu, Users, FileCheck } from "lucide-react"

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Media",
    description: "Upload any image, video, or audio file for analysis. Supports all major formats.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Processing",
    description: "Planner Agent assigns tasks to specialized executor agents for comprehensive analysis.",
  },
  {
    icon: Users,
    step: "03",
    title: "Cross-Verification",
    description: "Critic Agent validates and cross-checks outputs from all executor agents.",
  },
  {
    icon: FileCheck,
    step: "04",
    title: "Get Results",
    description: "Receive detailed authenticity report with confidence scores and visual explanations.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-card/50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Process</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">How It Works</h2>
          <p className="text-muted-foreground text-lg text-pretty">
            A simple yet powerful workflow powered by autonomous AI agents working in harmony.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={item.step} className="relative group">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-primary/50 to-transparent" />
              )}

              <div className="text-center">
                <div className="relative inline-flex mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-10 w-10 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 text-xs font-bold text-primary bg-secondary px-2 py-1 rounded-full">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
