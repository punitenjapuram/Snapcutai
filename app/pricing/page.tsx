"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PricingCard, plans } from "@/components/pricing-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Check, X } from "lucide-react"
import { motion } from "framer-motion"

const comparisonFeatures = [
  { name: "Daily Image Limit", free: "3", pro: "Unlimited", business: "Unlimited" },
  { name: "Output Quality", free: "Standard", pro: "HD", business: "HD" },
  { name: "Watermark", free: true, pro: false, business: false },
  { name: "PNG Download", free: true, pro: true, business: true },
  { name: "JPG Download", free: false, pro: true, business: true },
  { name: "Priority Processing", free: false, pro: true, business: true },
  { name: "API Access", free: false, pro: false, business: true },
  { name: "Bulk Upload", free: false, pro: false, business: true },
  { name: "Custom Branding", free: false, pro: false, business: true },
  { name: "Dedicated Support", free: false, pro: false, business: true },
]

const billingFaqs = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit/debit cards and UPI through Razorpay. We support Visa, Mastercard, and other popular payment methods.",
  },
  {
    question: "Is there a refund policy?",
    answer: "We offer a 7-day money-back guarantee for all paid plans. If you are not satisfied, contact support for a full refund.",
  },
  {
    question: "How do I switch plans?",
    answer: "You can upgrade or downgrade your plan from your Dashboard under the Billing section. Changes take effect immediately.",
  },
]

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "string") {
    return <span className="text-sm text-foreground">{value}</span>
  }
  return value ? (
    <Check className="h-4 w-4 text-success mx-auto" />
  ) : (
    <X className="h-4 w-4 text-muted-foreground/50 mx-auto" />
  )
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-foreground lg:text-5xl text-balance">
              Choose Your Plan
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free, upgrade when you need more
            </p>

            {/* Toggle */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className={`text-sm ${!annual ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  annual ? "bg-primary" : "bg-border"
                }`}
                aria-label="Toggle annual billing"
              >
                <div
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${
                    annual ? "translate-x-5.5" : "translate-x-0.5"
                  }`}
                />
              </button>
              <span className={`text-sm ${annual ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                Annual
              </span>
              {annual && (
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent">
                  Save 30%
                </span>
              )}
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PricingCard plan={plan} annual={annual} />
              </motion.div>
            ))}
          </div>

          {/* Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20"
          >
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Feature Comparison
            </h2>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-card">
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Feature</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Free</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-primary">Pro</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Business</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, i) => (
                    <tr key={feature.name} className={`border-b border-border ${i % 2 === 0 ? "bg-background" : "bg-card/50"}`}>
                      <td className="px-4 py-3 text-sm text-foreground">{feature.name}</td>
                      <td className="px-4 py-3 text-center"><CellValue value={feature.free} /></td>
                      <td className="px-4 py-3 text-center"><CellValue value={feature.pro} /></td>
                      <td className="px-4 py-3 text-center"><CellValue value={feature.business} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Billing FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20 mx-auto max-w-3xl"
          >
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Billing FAQ
            </h2>
            <Accordion type="single" collapsible className="space-y-2">
              {billingFaqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`billing-faq-${index}`}
                  className="rounded-xl border border-border bg-card px-4"
                >
                  <AccordionTrigger className="text-foreground hover:no-underline text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
