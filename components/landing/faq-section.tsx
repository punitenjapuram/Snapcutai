"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is my image stored permanently?",
    answer:
      "No. All uploaded images are automatically deleted from our servers after 1 hour. We take your privacy seriously and never use your images for training purposes.",
  },
  {
    question: "What formats are supported?",
    answer:
      "We currently support JPG, PNG, and WEBP formats for upload. You can download your processed image as a transparent PNG or as a JPG with a white background.",
  },
  {
    question: "How accurate is the AI?",
    answer:
      "Our AI achieves 99%+ accuracy on most subjects including people, products, animals, and objects. It handles complex edges like hair and fur with exceptional detail.",
  },
  {
    question: "Can I use this for commercial purposes?",
    answer:
      "Yes! Images processed on our Pro and Business plans can be used for any commercial purpose. Free plan images include a small watermark.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes, we offer a free plan that includes 3 images per day with standard quality output. No credit card required to get started.",
  },
  {
    question: "How do I get API access?",
    answer:
      "API access is available on our Business plan. You will receive API keys and full documentation to integrate SnapCut AI into your own applications and workflows.",
  },
]

export function FAQSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Got questions? We have answers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10"
        >
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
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
  )
}
