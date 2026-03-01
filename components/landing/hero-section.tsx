"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { useEffect, useRef } from "react"

function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = []
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(108, 99, 255, ${p.opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  )
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24">
      <FloatingParticles />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-accent/10 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.h1
            variants={itemVariants}
            className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-5xl lg:text-7xl"
          >
            Remove Image Background in{" "}
            <span className="text-primary">1 Click</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-lg text-muted-foreground lg:text-xl"
          >
            AI-powered. Lightning fast. No skills needed.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base shadow-[0_0_20px_rgba(108,99,255,0.3)]"
              asChild
            >
              <Link href="/process">
                Try It Free — No Signup
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-secondary px-8 py-6 text-base"
              asChild
            >
              <Link href="/#how-it-works">
                <Play className="mr-2 h-4 w-4" />
                See How It Works
              </Link>
            </Button>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-sm text-muted-foreground"
          >
            3 free images per day. No credit card required.
          </motion.p>

          {/* Hero visual: Before/After comparison mockup */}
          <motion.div
            variants={itemVariants}
            className="mt-12 w-full max-w-3xl"
          >
            <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-[0_0_40px_rgba(108,99,255,0.15)]">
              <div className="flex">
                {/* Before side */}
                <div className="relative flex-1">
                  <div className="aspect-[16/10] bg-gradient-to-br from-[#4a90d9] via-[#67a8e0] to-[#89c4e8] flex items-end justify-center">
                    <div className="w-24 h-32 lg:w-32 lg:h-44 rounded-t-full bg-gradient-to-b from-[#d4a57b] to-[#c49060] mb-0" />
                  </div>
                  <div className="absolute bottom-3 left-3 rounded-md bg-background/80 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                    Before
                  </div>
                </div>

                {/* Divider */}
                <div className="w-1 bg-primary shadow-[0_0_10px_rgba(108,99,255,0.6)]" />

                {/* After side */}
                <div className="relative flex-1">
                  <div className="aspect-[16/10] checkered-bg flex items-end justify-center">
                    <div className="w-24 h-32 lg:w-32 lg:h-44 rounded-t-full bg-gradient-to-b from-[#d4a57b] to-[#c49060] mb-0" />
                  </div>
                  <div className="absolute bottom-3 right-3 rounded-md bg-background/80 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                    After
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
