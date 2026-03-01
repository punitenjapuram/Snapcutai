"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { useUploadStore } from "@/lib/stores/use-upload-store"
import { useAuthStore } from "@/lib/stores/use-auth-store"
import { UploadZone } from "@/components/upload-zone"
import { ProcessingOverlay } from "@/components/processing-overlay"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Download,
  RotateCcw,
  Share2,
  Copy,
  FileImage,
} from "lucide-react"
import { toast } from "sonner"

type ViewMode = "compare" | "original" | "result"

export default function ProcessPage() {
  const {
    originalImage,
    processedImage,
    isProcessing,
    fileName,
    fileSize,
    setOriginal,
    setProcessing,
    setProcessed,
    reset,
  } = useUploadStore()

  const user = useAuthStore((s) => s.user)
  const updateCredits = useAuthStore((s) => s.updateCredits)

  const [viewMode, setViewMode] = useState<ViewMode>("compare")
  const [creditsRemaining, setCreditsRemaining] = useState(3)
  const [showLimitModal, setShowLimitModal] = useState(false)
  const [sliderPosition, setSliderPosition] = useState(50)

  const startProcessing = useCallback(() => {
    if (creditsRemaining <= 0) {
      setShowLimitModal(true)
      return
    }

    setProcessing(true)

    // Mock processing: wait 3 seconds then show result
    setTimeout(() => {
      // Create a mock processed image using canvas
      const canvas = document.createElement("canvas")
      canvas.width = 600
      canvas.height = 400
      const ctx = canvas.getContext("2d")
      if (ctx) {
        // Draw checkered background
        for (let x = 0; x < 600; x += 20) {
          for (let y = 0; y < 400; y += 20) {
            ctx.fillStyle = (x + y) % 40 === 0 ? "#333" : "#222"
            ctx.fillRect(x, y, 20, 20)
          }
        }
        // Draw a simple subject shape
        ctx.fillStyle = "#d4a57b"
        ctx.beginPath()
        ctx.ellipse(300, 200, 80, 120, 0, 0, Math.PI * 2)
        ctx.fill()

        const url = canvas.toDataURL("image/png")
        setProcessed(url)
        setCreditsRemaining((prev) => prev - 1)
        if (user) updateCredits((user.credits || 3) - 1)
        toast.success("Background removed successfully!")
      }
    }, 3000)
  }, [creditsRemaining, setProcessing, setProcessed, user, updateCredits])

  useEffect(() => {
    if (originalImage && !processedImage && !isProcessing) {
      startProcessing()
    }
  }, [originalImage, processedImage, isProcessing, startProcessing])

  const handleFileSelect = (file: File) => {
    setOriginal(file)
  }

  const handleDownloadPng = () => {
    if (!processedImage) return
    const a = document.createElement("a")
    a.href = processedImage
    a.download = "snapcut-result.png"
    a.click()
    toast.success("Downloaded PNG!")
  }

  const handleDownloadJpg = () => {
    if (!processedImage) return
    toast.success("Downloaded JPG with white background!")
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success("Link copied to clipboard!")
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="sm" className="text-muted-foreground" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <div className="h-4 w-px bg-border" />
          <span className="text-sm text-muted-foreground">
            {creditsRemaining} free download{creditsRemaining !== 1 ? "s" : ""} remaining today
          </span>
        </div>

        {/* No image uploaded state */}
        {!originalImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-2xl"
          >
            <h1 className="text-2xl font-bold text-foreground mb-6 text-center">
              Upload Your Image
            </h1>
            <UploadZone onFileSelect={handleFileSelect} />
          </motion.div>
        )}

        {/* Image uploaded */}
        {originalImage && (
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left panel - Original */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Your Image</h2>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="aspect-[4/3] relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={originalImage}
                    alt="Original uploaded image"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              {fileName && (
                <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <FileImage className="h-4 w-4" />
                    {fileName}
                  </div>
                  {fileSize && <span>{formatSize(fileSize)}</span>}
                </div>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="mt-3 text-muted-foreground"
                onClick={() => {
                  reset()
                }}
              >
                <RotateCcw className="mr-2 h-3.5 w-3.5" />
                Change Image
              </Button>
            </motion.div>

            {/* Right panel - Result */}
            <div>
              <AnimatePresence mode="wait">
                {isProcessing ? (
                  <motion.div
                    key="processing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h2 className="text-lg font-semibold text-foreground mb-4">Processing</h2>
                    <div className="rounded-xl border border-border bg-card">
                      <ProcessingOverlay />
                    </div>
                  </motion.div>
                ) : processedImage ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-foreground">Result</h2>
                      <div className="flex rounded-lg border border-border bg-card p-0.5">
                        {(["original", "result", "compare"] as ViewMode[]).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors capitalize ${
                              viewMode === mode
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                      <div className="relative aspect-[4/3]">
                        {viewMode === "original" && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={originalImage}
                            alt="Original"
                            className="h-full w-full object-contain"
                          />
                        )}
                        {viewMode === "result" && (
                          <div className="h-full w-full checkered-bg flex items-center justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={processedImage}
                              alt="Processed result"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        {viewMode === "compare" && (
                          <div className="relative h-full w-full">
                            {/* After (checkered) */}
                            <div className="absolute inset-0 checkered-bg flex items-center justify-center">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={processedImage} alt="After" className="h-full w-full object-contain" />
                            </div>
                            {/* Before */}
                            <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPosition}%` }}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={originalImage}
                                alt="Before"
                                className="h-full object-contain"
                                style={{ width: `${(100 / sliderPosition) * 100}%` }}
                              />
                            </div>
                            {/* Slider */}
                            <div
                              className="absolute top-0 bottom-0 w-0.5 bg-primary z-10"
                              style={{ left: `${sliderPosition}%` }}
                            >
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                                {"<>"}
                              </div>
                            </div>
                            <input
                              type="range"
                              min={5}
                              max={95}
                              value={sliderPosition}
                              onChange={(e) => setSliderPosition(Number(e.target.value))}
                              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 z-20"
                              aria-label="Compare slider"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Download buttons */}
                    <div className="mt-4 flex flex-col gap-2">
                      <Button
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={handleDownloadPng}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download PNG
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-border text-foreground"
                        onClick={handleDownloadJpg}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download JPG with White Background
                      </Button>
                    </div>

                    {/* Share */}
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        onClick={handleCopyLink}
                        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Copy className="h-4 w-4" />
                        Copy Link
                      </button>
                      <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                        <Share2 className="h-4 w-4" />
                        Share
                      </button>
                    </div>

                    {/* Credits */}
                    <p className="mt-4 text-sm text-muted-foreground">
                      {creditsRemaining} free download{creditsRemaining !== 1 ? "s" : ""} remaining today
                    </p>
                    <Link
                      href="/pricing"
                      className="text-sm text-accent hover:text-accent/80 transition-colors"
                    >
                      Need more? Upgrade to Pro &rarr;
                    </Link>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* Free limit modal */}
      <Dialog open={showLimitModal} onOpenChange={setShowLimitModal}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              {"You've used all 3 free images today"}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Upgrade to Pro for unlimited images, HD quality, and no watermarks.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2 mt-4">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link href="/pricing">Upgrade to Pro</Link>
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground"
              onClick={() => setShowLimitModal(false)}
            >
              Come back tomorrow
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
