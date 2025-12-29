"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, ImageIcon, Video, AudioLines, X, Play, Loader2 } from "lucide-react"
import { AnalysisResults } from "./analysis-results"
import { AgentProgress } from "./agent-progress"

type MediaType = "image" | "video" | "audio"
type AnalysisStatus = "idle" | "uploading" | "analyzing" | "complete"

interface UploadedFile {
  file: File
  preview: string
  type: MediaType
}

export function AnalyzeInterface() {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>("idle")
  const [currentAgent, setCurrentAgent] = useState<string>("")

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    let type: MediaType = "image"
    if (file.type.startsWith("video/")) type = "video"
    else if (file.type.startsWith("audio/")) type = "audio"

    setUploadedFile({
      file,
      preview: URL.createObjectURL(file),
      type,
    })
    setAnalysisStatus("idle")
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif"],
      "video/*": [".mp4", ".webm", ".mov", ".avi"],
      "audio/*": [".mp3", ".wav", ".ogg", ".m4a"],
    },
    maxFiles: 1,
  })

  const clearFile = () => {
    if (uploadedFile) {
      URL.revokeObjectURL(uploadedFile.preview)
    }
    setUploadedFile(null)
    setAnalysisStatus("idle")
  }

  const startAnalysis = async () => {
    setAnalysisStatus("analyzing")

    const agents = ["Planner Agent", "Visual Agent", "Temporal Agent", "Audio Agent", "Metadata Agent", "Critic Agent"]

    for (const agent of agents) {
      setCurrentAgent(agent)
      await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700))
    }

    setAnalysisStatus("complete")
    setCurrentAgent("")
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
          <TabsTrigger value="upload" className="gap-2">
            <Upload className="h-4 w-4" />
            Upload
          </TabsTrigger>
          <TabsTrigger value="url" className="gap-2">
            <Play className="h-4 w-4" />
            URL
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <ImageIcon className="h-4 w-4" />
            History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Area */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                {!uploadedFile ? (
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                      isDragActive
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-secondary/50"
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
                        <Upload className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium mb-1">
                          {isDragActive ? "Drop your file here" : "Drag & drop your file"}
                        </p>
                        <p className="text-muted-foreground text-sm">or click to browse</p>
                      </div>
                      <div className="flex items-center gap-4 text-muted-foreground text-xs">
                        <span className="flex items-center gap-1">
                          <ImageIcon className="h-4 w-4" /> Images
                        </span>
                        <span className="flex items-center gap-1">
                          <Video className="h-4 w-4" /> Videos
                        </span>
                        <span className="flex items-center gap-1">
                          <AudioLines className="h-4 w-4" /> Audio
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <button
                        onClick={clearFile}
                        className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-background/80 hover:bg-background text-foreground transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>

                      {uploadedFile.type === "image" && (
                        <img
                          src={uploadedFile.preview || "/placeholder.svg"}
                          alt="Uploaded file"
                          className="w-full aspect-video object-cover rounded-lg"
                        />
                      )}
                      {uploadedFile.type === "video" && (
                        <video
                          src={uploadedFile.preview}
                          controls
                          className="w-full aspect-video object-cover rounded-lg"
                        />
                      )}
                      {uploadedFile.type === "audio" && (
                        <div className="w-full aspect-video bg-secondary rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <AudioLines className="h-16 w-16 text-primary mx-auto mb-4" />
                            <audio src={uploadedFile.preview} controls className="w-full max-w-md" />
                          </div>
                        </div>
                      )}

                      {analysisStatus === "analyzing" && (
                        <div className="absolute inset-0 bg-background/80 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
                            <p className="text-foreground font-medium">{currentAgent}</p>
                            <p className="text-muted-foreground text-sm">Analyzing...</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-foreground font-medium truncate max-w-[200px]">{uploadedFile.file.name}</p>
                        <p className="text-muted-foreground text-sm">
                          {(uploadedFile.file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                      <Button
                        onClick={startAnalysis}
                        disabled={analysisStatus === "analyzing"}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        {analysisStatus === "analyzing" ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Analyzing
                          </>
                        ) : (
                          "Start Analysis"
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Analysis Panel */}
            <div className="space-y-6">
              {analysisStatus === "analyzing" && <AgentProgress currentAgent={currentAgent} />}

              {analysisStatus === "complete" && <AnalysisResults mediaType={uploadedFile?.type || "image"} />}

              {analysisStatus === "idle" && uploadedFile && (
                <Card className="bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">Click {'"Start Analysis"'} to begin deepfake detection</p>
                  </CardContent>
                </Card>
              )}

              {analysisStatus === "idle" && !uploadedFile && (
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-foreground font-semibold mb-4">Supported Formats</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <ImageIcon className="h-5 w-5 text-primary" />
                        <span className="text-sm">PNG, JPG, JPEG, WebP, GIF</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Video className="h-5 w-5 text-accent" />
                        <span className="text-sm">MP4, WebM, MOV, AVI</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <AudioLines className="h-5 w-5 text-warning" />
                        <span className="text-sm">MP3, WAV, OGG, M4A</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="url">
          <Card className="bg-card border-border max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Media URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/media.mp4"
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Fetch & Analyze
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">Your analysis history will appear here</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
