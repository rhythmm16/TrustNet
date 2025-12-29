"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Download,
  Share2,
  Eye,
  Clock,
  AudioLines,
  FileSearch,
  Scale,
  Info,
} from "lucide-react"

interface AnalysisResultsProps {
  mediaType: "image" | "video" | "audio"
}

export function AnalysisResults({ mediaType }: AnalysisResultsProps) {
  // Simulated analysis results
  const overallScore = 94.7
  const isAuthentic = overallScore > 70

  const agentResults = [
    {
      agent: "Visual Agent",
      icon: Eye,
      score: 96,
      status: "passed",
      findings: [
        "No facial distortion artifacts detected",
        "Skin texture appears natural",
        "Lighting consistency verified",
        "No blending boundary anomalies",
      ],
    },
    {
      agent: "Temporal Agent",
      icon: Clock,
      score: 93,
      status: "passed",
      findings: [
        "Frame-to-frame transitions are smooth",
        "Natural eye blink patterns detected",
        "Consistent head movement dynamics",
        "No temporal aliasing artifacts",
      ],
    },
    {
      agent: "Audio Agent",
      icon: AudioLines,
      score: 95,
      status: "passed",
      findings: [
        "Voice spectral features are natural",
        "Lip-sync accuracy: 97%",
        "No synthetic voice markers",
        "Pitch variation within normal range",
      ],
    },
    {
      agent: "Metadata Agent",
      icon: FileSearch,
      score: 94,
      status: "passed",
      findings: [
        "EXIF data integrity verified",
        "Timestamp consistency confirmed",
        "No evidence of re-encoding",
        "Device signature matches claimed source",
      ],
    },
    {
      agent: "Critic Agent",
      icon: Scale,
      score: 95,
      status: "validated",
      findings: [
        "All agent outputs are consistent",
        "No conflicting assessments",
        "High confidence in authenticity",
        "Cross-verification complete",
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <Card
        className={`border-2 ${isAuthentic ? "border-success/50 bg-success/5" : "border-destructive/50 bg-destructive/5"}`}
      >
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {isAuthentic ? (
                <div className="w-16 h-16 rounded-2xl bg-success/20 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-destructive/20 flex items-center justify-center">
                  <XCircle className="h-8 w-8 text-destructive" />
                </div>
              )}
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {isAuthentic ? "Likely Authentic" : "Likely Manipulated"}
                </h2>
                <p className="text-muted-foreground">Based on multi-agent analysis</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-foreground">{overallScore}%</p>
              <p className="text-muted-foreground text-sm">Authenticity Score</p>
            </div>
          </div>

          {/* Score bar */}
          <div className="mt-6">
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  isAuthentic
                    ? "bg-gradient-to-r from-primary to-success"
                    : "bg-gradient-to-r from-warning to-destructive"
                }`}
                style={{ width: `${overallScore}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Manipulated</span>
              <span>Authentic</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Results Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start bg-card border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="agents">Agent Details</TabsTrigger>
          <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
          <TabsTrigger value="logs">Reasoning Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentResults.map((result) => (
              <Card key={result.agent} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <result.icon className="h-5 w-5 text-primary" />
                      <span className="font-medium text-foreground text-sm">{result.agent}</span>
                    </div>
                    <span
                      className={`text-lg font-bold ${
                        result.score >= 90 ? "text-success" : result.score >= 70 ? "text-warning" : "text-destructive"
                      }`}
                    >
                      {result.score}%
                    </span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        result.score >= 90 ? "bg-success" : result.score >= 70 ? "bg-warning" : "bg-destructive"
                      }`}
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="agents" className="mt-6">
          <div className="space-y-4">
            {agentResults.map((result) => (
              <Card key={result.agent} className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <result.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-foreground">{result.agent}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {result.status === "passed" || result.status === "validated" ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-warning" />
                      )}
                      <span className="text-2xl font-bold text-foreground">{result.score}%</span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.findings.map((finding, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                        <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                        {finding}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="heatmap" className="mt-6">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="aspect-video bg-secondary rounded-lg relative overflow-hidden">
                <img
                  src="/face-heatmap-analysis-overlay.jpg"
                  alt="Manipulation heatmap"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center glass-effect p-6 rounded-xl">
                    <Info className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="text-foreground font-medium">No manipulation regions detected</p>
                    <p className="text-muted-foreground text-sm">Heatmap shows areas of potential manipulation</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-8 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-success" />
                  <span className="text-sm text-muted-foreground">Authentic</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-warning" />
                  <span className="text-sm text-muted-foreground">Uncertain</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-destructive" />
                  <span className="text-sm text-muted-foreground">Manipulated</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-6">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="bg-background rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <pre className="text-muted-foreground">
                  {`[2025-01-15 10:23:45] Planner Agent: Received media for analysis
[2025-01-15 10:23:45] Planner Agent: Media type detected: ${mediaType}
[2025-01-15 10:23:45] Planner Agent: Assigning tasks to executor agents
[2025-01-15 10:23:46] Visual Agent: Starting facial artifact detection
[2025-01-15 10:23:47] Visual Agent: CNN analysis complete - no artifacts found
[2025-01-15 10:23:48] Visual Agent: ViT global context check - passed
[2025-01-15 10:23:49] Temporal Agent: Analyzing frame sequences
[2025-01-15 10:23:50] Temporal Agent: LSTM motion analysis - natural patterns
[2025-01-15 10:23:51] Audio Agent: Extracting spectral features
[2025-01-15 10:23:52] Audio Agent: Voice authenticity verified
[2025-01-15 10:23:53] Metadata Agent: Parsing EXIF data
[2025-01-15 10:23:54] Metadata Agent: No tampering evidence found
[2025-01-15 10:23:55] Critic Agent: Cross-validating all outputs
[2025-01-15 10:23:56] Critic Agent: Consensus reached - AUTHENTIC
[2025-01-15 10:23:56] Final Score: 94.7% authenticity confidence`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4">
        <Button variant="outline" className="border-border hover:bg-secondary bg-transparent">
          <Share2 className="h-4 w-4 mr-2" />
          Share Report
        </Button>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>
    </div>
  )
}
