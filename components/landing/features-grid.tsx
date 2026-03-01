"use client"

import { Zap, Target, Lock, FolderOpen, Image, CreditCard } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Processing",
    description: "Get results in under 5 seconds with our optimized AI pipeline.",
  },
  {
    icon: Target,
    title: "AI-Powered Precision",
    description: "99%+ accuracy on subjects, hair details, and complex edges.",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    description: "Your images are encrypted and auto-deleted after 1 hour.",
  },
  {
    icon: FolderOpen,
    title: "Multiple Format Support",
    description: "Upload JPG, PNG, or WEBP. Download as transparent PNG or JPG.",
  },
  {
    icon: Image,
    title: "HD Quality Output",
    description: "Full resolution output with no quality loss on Pro plans.",
  },
  {
    icon: CreditCard,
    title: "Flexible Pricing",
    description: "Start free with 3 images/day. Upgrade anytime for unlimited access.",
  },
]

export function FeaturesGrid() {
  return (
    <section className="py-16 lg:py-24 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Why Choose SnapCut AI
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Everything you need for perfect background removal
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(108,99,255,0.15)" }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
