import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnalyzeInterface } from "@/components/analyze/analyze-interface"

export default function AnalyzePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">Analyze Your Media</h1>
            <p className="text-muted-foreground text-lg text-pretty">
              Upload an image, video, or audio file to detect deepfakes and verify authenticity using our multi-agent AI
              system.
            </p>
          </div>
          <AnalyzeInterface />
        </div>
      </main>
      <Footer />
    </div>
  )
}
