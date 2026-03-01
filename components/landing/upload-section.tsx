"use client"

import { useRouter } from "next/navigation"
import { useUploadStore } from "@/lib/stores/use-upload-store"
import { UploadZone } from "@/components/upload-zone"
import { motion } from "framer-motion"

export function UploadSection() {
  const router = useRouter()
  const setOriginal = useUploadStore((s) => s.setOriginal)

  const handleFileSelect = (file: File) => {
    setOriginal(file)
    router.push("/process")
  }

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-foreground lg:text-3xl text-balance">
            Drop Your Image Below
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8"
        >
          <UploadZone onFileSelect={handleFileSelect} />
        </motion.div>
      </div>
    </section>
  )
}
