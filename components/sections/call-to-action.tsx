import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-r from-purple-900 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="flex justify-center">
          <Sparkles className="h-16 w-16 text-purple-300" />
        </div>

        <h2 className="text-3xl lg:text-4xl font-bold font-serif">Ready to Transform Justice Work?</h2>

        <p className="text-xl text-purple-100 leading-relaxed">
          Join the movement of spiritual activists using sacred practices to document, track, and transform social
          justice incidents into opportunities for collective healing.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-white text-purple-900 hover:bg-purple-50">
            <Link href="/auth/signin">
              Start Tracking Justice
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <p className="text-sm text-purple-200">Secure • Encrypted • Sacred • Powered by SoulCraft Collective</p>
      </div>
    </section>
  )
}
