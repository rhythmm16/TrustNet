"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Workflow, Eye, Clock, AudioLines, FileSearch, Scale, CheckCircle, Loader2 } from "lucide-react"

const agents = [
  { id: "Planner Agent", icon: Workflow, description: "Task orchestration" },
  { id: "Visual Agent", icon: Eye, description: "Facial & pixel analysis" },
  { id: "Temporal Agent", icon: Clock, description: "Frame sequence analysis" },
  { id: "Audio Agent", icon: AudioLines, description: "Voice verification" },
  { id: "Metadata Agent", icon: FileSearch, description: "EXIF inspection" },
  { id: "Critic Agent", icon: Scale, description: "Cross-validation" },
]

interface AgentProgressProps {
  currentAgent: string
}

export function AgentProgress({ currentAgent }: AgentProgressProps) {
  const currentIndex = agents.findIndex((a) => a.id === currentAgent)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2">
          <Loader2 className="h-5 w-5 text-primary animate-spin" />
          Analysis in Progress
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {agents.map((agent, index) => {
            const isComplete = index < currentIndex
            const isCurrent = agent.id === currentAgent
            const isPending = index > currentIndex

            return (
              <div
                key={agent.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  isCurrent
                    ? "bg-primary/10 border border-primary/30"
                    : isComplete
                      ? "bg-success/10"
                      : "bg-secondary/50"
                }`}
              >
                <div
                  className={`p-2 rounded-lg ${
                    isCurrent
                      ? "bg-primary/20 text-primary"
                      : isComplete
                        ? "bg-success/20 text-success"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : isCurrent ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <agent.icon className="h-5 w-5" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${isPending ? "text-muted-foreground" : "text-foreground"}`}>{agent.id}</p>
                  <p className="text-xs text-muted-foreground">{agent.description}</p>
                </div>
                {isComplete && <span className="text-xs text-success font-medium">Complete</span>}
                {isCurrent && <span className="text-xs text-primary font-medium">Processing...</span>}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
