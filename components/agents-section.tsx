import { Card, CardContent } from "@/components/ui/card"
import { Workflow, Eye, Clock, AudioLines, FileSearch, Scale } from "lucide-react"

const agents = [
  {
    icon: Workflow,
    name: "Planner Agent",
    role: "Orchestrator",
    description:
      "Breaks verification tasks into subtasks and assigns them to specialized agents based on content type.",
    color: "from-primary to-primary/50",
  },
  {
    icon: Eye,
    name: "Visual Agent",
    role: "Executor",
    description: "Detects facial distortions, texture artifacts, and pixel-level anomalies using deep learning models.",
    color: "from-accent to-accent/50",
  },
  {
    icon: Clock,
    name: "Temporal Agent",
    role: "Executor",
    description:
      "Analyzes frame sequences to detect unnatural motion, expression transitions, and temporal inconsistencies.",
    color: "from-warning to-warning/50",
  },
  {
    icon: AudioLines,
    name: "Audio Agent",
    role: "Executor",
    description: "Verifies voice authenticity, analyzes spectral features, and checks lip-sync accuracy.",
    color: "from-success to-success/50",
  },
  {
    icon: FileSearch,
    name: "Metadata Agent",
    role: "Executor",
    description: "Examines EXIF data, timestamps, device info, and compression history for authenticity.",
    color: "from-destructive to-destructive/50",
  },
  {
    icon: Scale,
    name: "Critic Agent",
    role: "Validator",
    description: "Cross-checks outputs from all agents, resolves conflicts, and computes final authenticity scores.",
    color: "from-primary to-accent",
  },
]

export function AgentsSection() {
  return (
    <section id="agents" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">AI Agents</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">Meet Your AI Team</h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Autonomous agents that collaborate, validate, and provide transparent decisions with explainable reasoning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <Card
              key={agent.name}
              className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${agent.color} bg-opacity-20`}>
                    <agent.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{agent.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                        {agent.role}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{agent.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
