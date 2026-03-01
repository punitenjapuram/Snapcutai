"use client"

import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { toast } from "sonner"

const creditHistory = [
  { date: "2024-12-15", action: "Background Removal", credits: -1 },
  { date: "2024-12-15", action: "Background Removal", credits: -1 },
  { date: "2024-12-14", action: "Daily Reset", credits: 3 },
  { date: "2024-12-14", action: "Background Removal", credits: -1 },
  { date: "2024-12-13", action: "Daily Reset", credits: 3 },
  { date: "2024-12-13", action: "Background Removal", credits: -1 },
  { date: "2024-12-13", action: "Background Removal", credits: -1 },
  { date: "2024-12-13", action: "Background Removal", credits: -1 },
]

const packages = [
  { name: "10 Credits", price: "₹49", credits: 10 },
  { name: "50 Credits", price: "₹199", credits: 50 },
  { name: "200 Credits", price: "₹599", credits: 200 },
]

export default function CreditsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold text-foreground">Credits</h1>

      {/* Current credits */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Credits Used</p>
            <p className="mt-1 text-3xl font-bold text-foreground">
              2 <span className="text-lg text-muted-foreground font-normal">/ 3</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Remaining</p>
            <p className="mt-1 text-3xl font-bold text-success">1</p>
          </div>
        </div>
        <Progress value={66} className="mt-4 h-2.5" />
        <p className="mt-2 text-xs text-muted-foreground">
          Credits reset daily at midnight. Upgrade for unlimited credits.
        </p>
      </motion.div>

      {/* Buy more */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Buy More Credits</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className="rounded-xl border border-border bg-card p-4 flex flex-col items-center"
            >
              <p className="text-lg font-bold text-foreground">{pkg.name}</p>
              <p className="text-2xl font-bold text-primary mt-2">{pkg.price}</p>
              <p className="text-xs text-muted-foreground mt-1">
                ₹{(parseFloat(pkg.price.replace("₹", "")) / pkg.credits).toFixed(1)}/credit
              </p>
              <Button
                className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => toast.success(`${pkg.name} purchased!`)}
              >
                Buy Now
              </Button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Credit history */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Credit History</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Action</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">Credits</th>
              </tr>
            </thead>
            <tbody>
              {creditHistory.map((entry, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 text-sm text-muted-foreground">{entry.date}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{entry.action}</td>
                  <td className={`px-4 py-3 text-sm text-right font-medium ${entry.credits > 0 ? "text-success" : "text-accent"}`}>
                    {entry.credits > 0 ? `+${entry.credits}` : entry.credits}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
