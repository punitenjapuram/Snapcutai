"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/landing/hero-section"
import { UploadSection } from "@/components/landing/upload-section"
import { HowItWorks } from "@/components/landing/how-it-works"
import { FeaturesGrid } from "@/components/landing/features-grid"
import { BeforeAfterShowcase } from "@/components/landing/before-after-showcase"
import { PricingSection } from "@/components/landing/pricing-section"
import { FAQSection } from "@/components/landing/faq-section"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <UploadSection />
      <HowItWorks />
      <FeaturesGrid />
      <BeforeAfterShowcase />
      <PricingSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
