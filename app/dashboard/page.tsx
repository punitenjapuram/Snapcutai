"use client"

import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/stores/use-auth-store"
import { useUploadStore } from "@/lib/stores/use-upload-store"
import { UploadZone } from "@/components/upload-zone"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { Images, Coins, Crown, Download, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const mockRecentImages = [
  { id: 1, name: "portrait-1.png", date: "2024-12-15", color: "#6C63FF" },
  { id: 2, name: "product-shot.png", date: "2024-12-14", color: "#FF6584" },
  { id: 3, name: "team-photo.png", date: "2024-12-13", color: "#48BB78" },
  { id: 4, name: "headshot.png", date: "2024-12-12", color: "#ECC94B" },
  { id: 5, name: "landscape.png", date: "2024-12-11", color: "#38B2AC" },
  { id: 6, name: "pet-photo.png", date: "2024-12-10", color: "#ED8936" },
]

const stats = [
  { label: "Images Processed Today", value: "2", icon: Images, color: "text-primary" },
  { label: "Credits Remaining", value: "1 / 3", icon: Coins, color: "text-success" },
  { label: "Current Plan", value: "Free", icon: Crown, color: "text-accent" },
]

export default function DashboardPage() {
  const router = useRouter()
  const user = useAuthStore((s) => s.user)
  const setOriginal = useUploadStore((s) => s.setOriginal)

  const name = user?.name || "John"

  const handleFileSelect = (file: File) => {
    setOriginal(file)
    router.push("/process")
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-gradient-to-r from-primary/20 to-accent/10 border border-primary/20 p-6 lg:p-8"
      >
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {name}
        </h1>
        <p className="mt-1 text-muted-foreground">
          Ready to remove some backgrounds? Upload an image or check your recent work below.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-4 lg:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
            {stat.label === "Current Plan" && (
              <Link
                href="/pricing"
                className="mt-1 flex items-center gap-1 text-xs text-primary hover:text-primary/80"
              >
                Upgrade <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
            {stat.label === "Credits Remaining" && (
              <Progress value={33} className="mt-2 h-1.5" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Quick upload */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Upload</h2>
        <UploadZone onFileSelect={handleFileSelect} compact />
      </motion.div>

      {/* Recent images */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Images</h2>
          <Button variant="ghost" size="sm" className="text-primary" asChild>
            <Link href="/dashboard/images">View All</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockRecentImages.map((img) => (
            <div
              key={img.id}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              <div
                className="aspect-[4/3] flex items-center justify-center"
                style={{ backgroundColor: `${img.color}15` }}
              >
                <div
                  className="h-16 w-16 rounded-xl"
                  style={{ backgroundColor: img.color }}
                />
              </div>
              <div className="flex items-center justify-between p-3">
                <div>
                  <p className="text-sm font-medium text-foreground truncate">{img.name}</p>
                  <p className="text-xs text-muted-foreground">{img.date}</p>
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
