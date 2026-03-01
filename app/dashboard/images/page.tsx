"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { Download, Trash2, Search } from "lucide-react"
import { toast } from "sonner"

const allImages = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `image-${i + 1}.png`,
  date: `2024-12-${String(15 - i).padStart(2, "0")}`,
  color: ["#6C63FF", "#FF6584", "#48BB78", "#ECC94B", "#38B2AC", "#ED8936"][i % 6],
}))

export default function ImagesPage() {
  const [search, setSearch] = useState("")
  const [images, setImages] = useState(allImages)

  const filtered = images.filter((img) =>
    img.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (id: number) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
    toast.success("Image deleted.")
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-foreground">My Images</h1>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by filename..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-border text-foreground"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group overflow-hidden rounded-xl border border-border bg-card"
          >
            <div
              className="aspect-[4/3] flex items-center justify-center"
              style={{ backgroundColor: `${img.color}15` }}
            >
              <div
                className="h-14 w-14 rounded-lg"
                style={{ backgroundColor: img.color }}
              />
            </div>
            <div className="p-3">
              <p className="text-sm font-medium text-foreground truncate">{img.name}</p>
              <p className="text-xs text-muted-foreground">{img.date}</p>
              <div className="mt-2 flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 flex-1 text-xs text-muted-foreground hover:text-foreground"
                  onClick={() => toast.success("Downloaded!")}
                >
                  <Download className="mr-1 h-3.5 w-3.5" />
                  Download
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs text-destructive hover:text-destructive"
                  onClick={() => handleDelete(img.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-20 text-center">
          <p className="text-muted-foreground">No images found.</p>
        </div>
      )}
    </div>
  )
}
