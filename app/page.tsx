import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { CallToAction } from "@/components/sections/call-to-action"
import { Navigation } from "@/components/layout/navigation"
import { Footer } from "@/components/layout/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
