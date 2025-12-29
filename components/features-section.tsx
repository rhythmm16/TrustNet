import { Card, CardContent } from "@/components/ui/card"
import { Eye, AudioLines, Clock, FileSearch, Brain, ShieldCheck, Layers, Zap } from "lucide-react"

const features = [
  {
    icon: Eye,
    title: "Visual Analysis",
    description:
      "Detects facial distortions, texture artifacts, and pixel-level anomalies using CNNs and Vision Transformers.",
    color: "text-primary",
  },
  {
    icon: AudioLines,
    title: "Audio Verification",
    description: "Analyzes voice authenticity, pitch irregularities, and lip-sync mismatches with spectral analysis.",
    color: "text-accent",
  },
  {
    icon: Clock,
    title: "Temporal Analysis",
    description: "Identifies frame-to-frame inconsistencies using LSTM/GRU models for unnatural motion detection.",
    color: "text-warning",
  },
  {
    icon: FileSearch,
    title: "Metadata Inspection",
    description: "Examines EXIF data, timestamps, device information, and compression history.",
    color: "text-success",
  },
  {
    icon: Brain,
    title: "Agentic AI",
    description: "Multiple autonomous agents collaborate and cross-verify for higher accuracy and robustness.",
    color: "text-primary",
  },
  {
    icon: ShieldCheck,
    title: "Explainable AI",
    description: "Transparent decisions with heatmaps, confidence scores, and detailed reasoning logs.",
    color: "text-accent",
  },
  {
    icon: Layers,
    title: "Multimodal Fusion",
    description: "Combines video, audio, and metadata analysis for comprehensive deepfake detection.",
    color: "text-warning",
  },
  {
    icon: Zap,
    title: "Real-time Processing",
    description: "Fast analysis with scalable cloud infrastructure for instant verification results.",
    color: "text-success",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Multi-Dimensional Detection
          </h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Our AI agents analyze media from every angle, ensuring no manipulation goes undetected.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardContent className="p-6">
                <div className={`inline-flex p-3 rounded-xl bg-secondary mb-4 ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
