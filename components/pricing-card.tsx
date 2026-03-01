"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { toast } from "sonner"

interface PricingPlan {
  name: string
  price: string
  period: string
  features: string[]
  isPopular?: boolean
  buttonLabel: string
}

interface PricingCardProps {
  plan: PricingPlan
  annual?: boolean
}

export function PricingCard({ plan, annual }: PricingCardProps) {
  const handleSelect = () => {
    if (plan.name === "Free") {
      toast.success("You are already on the Free plan!")
    } else {
      toast.success(`${plan.name} plan selected! Payment integration coming soon.`)
    }
  }

  const displayPrice = annual && plan.name !== "Free"
    ? `₹${Math.round(parseInt(plan.price.replace(/[₹,]/g, "")) * 0.7)}`
    : plan.price

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative flex flex-col rounded-xl border p-6 lg:p-8 transition-all ${
        plan.isPopular
          ? "border-primary bg-card shadow-[0_0_30px_rgba(108,99,255,0.2)]"
          : "border-border bg-card"
      }`}
    >
      {plan.isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
          Most Popular
        </div>
      )}

      <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-bold text-foreground">{displayPrice}</span>
        <span className="text-muted-foreground">/{plan.period}</span>
      </div>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        onClick={handleSelect}
        className={`mt-8 w-full ${
          plan.isPopular
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
        }`}
      >
        {plan.buttonLabel}
      </Button>
    </motion.div>
  )
}

export const plans: PricingPlan[] = [
  {
    name: "Free",
    price: "₹0",
    period: "month",
    features: [
      "3 images per day",
      "Standard quality output",
      "PNG download",
      "Watermark on output",
    ],
    buttonLabel: "Get Started Free",
  },
  {
    name: "Pro",
    price: "₹299",
    period: "month",
    features: [
      "Unlimited images",
      "HD quality output",
      "No watermark",
      "Priority processing",
      "All format downloads",
    ],
    isPopular: true,
    buttonLabel: "Upgrade to Pro",
  },
  {
    name: "Business",
    price: "₹999",
    period: "month",
    features: [
      "Everything in Pro",
      "API access",
      "Bulk upload (50+)",
      "Custom branding",
      "Dedicated support",
      "Team collaboration",
    ],
    buttonLabel: "Contact Sales",
  },
]
