import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Heart } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center space-y-8">
          <div className="flex justify-center space-x-4 mb-8">
            <Shield className="h-12 w-12 text-purple-400" />
            <Heart className="h-12 w-12 text-pink-400" />
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold font-serif leading-tight">
            Living Justice
            <span className="block text-purple-300">Tracker</span>
          </h1>

          <p className="text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Document, track, and transform social justice incidents through the power of spiritual activism and ritual
            integration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
              <Link href="/auth/signin">
                Access Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
            >
              <Link href="#features">Learn More</Link>
            </Button>
          </div>

          <div className="pt-8">
            <p className="text-sm text-slate-400">Powered by SoulCraft Collective • Secure • Encrypted • Sacred</p>
          </div>
        </div>
      </div>
    </section>
  )
}
