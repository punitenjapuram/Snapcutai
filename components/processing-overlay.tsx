"use client"

import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

export function ProcessingOverlay() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      >
        <Loader2 className="h-12 w-12 text-primary" />
      </motion.div>
      <div className="text-center">
        <p className="text-lg font-semibold text-foreground">
          AI is removing background...
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          This usually takes 2-5 seconds
        </p>
      </div>
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="h-2 w-2 rounded-full bg-primary"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </div>
  )
}
