"use client"

import { Upload, Wand2, Download } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  {
    icon: Upload,
    title: "Upload Your Image",
    description: "Drag and drop or click to upload your photo in JPG, PNG, or WEBP format.",
    step: 1,
  },
  {
    icon: Wand2,
    title: "AI Removes Background",
    description: "Our advanced AI detects and removes the background with pixel-perfect precision.",
    step: 2,
  },
  {
    icon: Download,
    title: "Download Transparent PNG",
    description: "Get your clean, transparent PNG image ready to use anywhere, instantly.",
    step: 3,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            How It Works
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Three simple steps to remove any background
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="relative rounded-xl border border-border bg-card p-6 lg:p-8"
            >
              <div className="absolute -top-3 -left-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {step.step}
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
