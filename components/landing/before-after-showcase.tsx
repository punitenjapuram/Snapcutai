"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const samples = [
  {
    label: "Portrait",
    beforeGradient: "from-[#e8837c] via-[#f0a080] to-[#f7c89e]",
    subjectColor: "from-[#8B6B5B] to-[#a07e6e]",
    subjectShape: "w-16 h-24 lg:w-20 lg:h-32 rounded-t-full",
  },
  {
    label: "Product",
    beforeGradient: "from-[#7ec8e3] via-[#97d4e8] to-[#b0e0ed]",
    subjectColor: "from-[#4A5568] to-[#718096]",
    subjectShape: "w-20 h-20 lg:w-24 lg:h-24 rounded-lg",
  },
  {
    label: "Animal",
    beforeGradient: "from-[#81c784] via-[#a5d6a7] to-[#c8e6c9]",
    subjectColor: "from-[#8D6E63] to-[#A1887F]",
    subjectShape: "w-20 h-16 lg:w-24 lg:h-20 rounded-2xl",
  },
]

export function BeforeAfterShowcase() {
  const [activeSliders, setActiveSliders] = useState<number[]>(
    samples.map(() => 50)
  )

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            See the Results for Yourself
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Drag the slider to compare before and after
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {samples.map((sample, index) => (
            <motion.div
              key={sample.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* After (checkered bg) */}
                <div className="absolute inset-0 checkered-bg flex items-center justify-center">
                  <div className={`${sample.subjectShape} bg-gradient-to-b ${sample.subjectColor}`} />
                </div>

                {/* Before (with background) - clipped by slider */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${activeSliders[index]}%` }}
                >
                  <div className={`h-full w-full bg-gradient-to-br ${sample.beforeGradient} flex items-center justify-center`}
                    style={{ width: `${(100 / activeSliders[index]) * 100}%` }}
                  >
                    <div className={`${sample.subjectShape} bg-gradient-to-b ${sample.subjectColor}`} />
                  </div>
                </div>

                {/* Slider line */}
                <div
                  className="absolute top-0 bottom-0 z-10 w-0.5 bg-primary shadow-[0_0_8px_rgba(108,99,255,0.6)]"
                  style={{ left: `${activeSliders[index]}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg">
                    {"<>"}
                  </div>
                </div>

                {/* Slider input */}
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={activeSliders[index]}
                  onChange={(e) => {
                    const newSliders = [...activeSliders]
                    newSliders[index] = Number(e.target.value)
                    setActiveSliders(newSliders)
                  }}
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                  aria-label={`Compare slider for ${sample.label}`}
                />

                {/* Labels */}
                <div className="absolute bottom-2 left-2 z-10 rounded-md bg-background/70 px-2 py-0.5 text-xs text-foreground backdrop-blur-sm">
                  Before
                </div>
                <div className="absolute bottom-2 right-2 z-10 rounded-md bg-background/70 px-2 py-0.5 text-xs text-foreground backdrop-blur-sm">
                  After
                </div>
              </div>

              <div className="p-4 text-center">
                <p className="text-sm font-medium text-foreground">{sample.label} Background Removal</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
