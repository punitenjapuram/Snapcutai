"use client"

import { useCallback, useState } from "react"
import { Upload, ImageIcon } from "lucide-react"
import { motion } from "framer-motion"
import { toast } from "sonner"

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_SIZE_MB = 10

interface UploadZoneProps {
  onFileSelect: (file: File) => void
  compact?: boolean
}

export function UploadZone({ onFileSelect, compact = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const validateFile = useCallback((file: File): boolean => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Invalid file type. Please upload JPG, PNG, or WEBP.")
      return false
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      toast.error(`File too large. Max size is ${MAX_SIZE_MB}MB.`)
      return false
    }
    return true
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file && validateFile(file)) onFileSelect(file)
    },
    [onFileSelect, validateFile]
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file && validateFile(file)) onFileSelect(file)
    },
    [onFileSelect, validateFile]
  )

  const handleSample = useCallback(() => {
    // Create a mock sample image file using canvas
    const canvas = document.createElement("canvas")
    canvas.width = 400
    canvas.height = 300
    const ctx = canvas.getContext("2d")
    if (ctx) {
      // Create a gradient sample
      const grad = ctx.createLinearGradient(0, 0, 400, 300)
      grad.addColorStop(0, "#6C63FF")
      grad.addColorStop(1, "#FF6584")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 400, 300)
      ctx.fillStyle = "#FFFFFF"
      ctx.font = "bold 24px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText("Sample Image", 200, 160)
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "sample-image.png", { type: "image/png" })
          onFileSelect(file)
        }
      }, "image/png")
    }
  }, [onFileSelect])

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.label
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`relative flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all ${
          isDragging
            ? "border-primary bg-primary/10"
            : "border-border hover:border-primary/60 hover:bg-primary/5"
        } ${compact ? "px-6 py-10" : "px-8 py-16 lg:py-24"}`}
      >
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={handleChange}
          className="sr-only"
        />
        <motion.div
          animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
          className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10"
        >
          <Upload className="h-8 w-8 text-primary" />
        </motion.div>
        <p className="text-lg font-semibold text-foreground">
          Drag & Drop your image here
        </p>
        <p className="mt-1 text-sm text-muted-foreground">or click to browse</p>
        <p className="mt-3 text-xs text-muted-foreground">
          JPG, PNG, WEBP — Max 10MB
        </p>
      </motion.label>

      <button
        onClick={handleSample}
        className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
      >
        <ImageIcon className="h-4 w-4" />
        Try with sample image
      </button>
    </div>
  )
}
