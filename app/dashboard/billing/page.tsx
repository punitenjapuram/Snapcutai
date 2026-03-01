"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { CreditCard, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

const paymentHistory = [
  { date: "2024-12-01", description: "Free Plan - Monthly", amount: "₹0", status: "Active" },
  { date: "2024-11-01", description: "Free Plan - Monthly", amount: "₹0", status: "Completed" },
  { date: "2024-10-01", description: "Free Plan - Monthly", amount: "₹0", status: "Completed" },
]

export default function BillingPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold text-foreground">Billing</h1>

      {/* Current plan */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground">Free Plan</h2>
              <Badge variant="outline" className="border-primary/40 text-primary text-xs">
                Active
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              3 images per day, standard quality, watermark included
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Next billing date: <span className="text-foreground">N/A (Free Plan)</span>
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <CreditCard className="h-6 w-6 text-primary" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <Link href="/pricing">
              Upgrade Plan
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            className="text-muted-foreground"
            onClick={() => toast.info("You are on the Free plan. Nothing to cancel.")}
          >
            Cancel Subscription
          </Button>
        </div>
      </motion.div>

      {/* Payment history */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Payment History</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Description</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">Amount</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((entry, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 text-sm text-muted-foreground">{entry.date}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{entry.description}</td>
                  <td className="px-4 py-3 text-sm text-right text-foreground font-medium">{entry.amount}</td>
                  <td className="px-4 py-3 text-right">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        entry.status === "Active"
                          ? "border-success/40 text-success"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {entry.status}
                    </Badge>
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
