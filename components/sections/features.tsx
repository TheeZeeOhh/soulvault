import { Shield, Heart, Upload, Tag, FileText, Lock } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Incident Documentation",
    description: "Securely document and track social justice incidents with detailed metadata and context.",
  },
  {
    icon: Tag,
    title: "Ritual Integration",
    description: "Connect incidents with spiritual practices and ceremonial responses for holistic activism.",
  },
  {
    icon: Upload,
    title: "Sacred Media Upload",
    description: "Upload sigils, altar cards, and ritual documentation to enhance spiritual tracking.",
  },
  {
    icon: Shield,
    title: "Secure & Encrypted",
    description: "All data is encrypted and stored securely with enterprise-grade protection.",
  },
  {
    icon: Heart,
    title: "Community Healing",
    description: "Foster collective healing through shared ritual practices and community support.",
  },
  {
    icon: Lock,
    title: "Admin Dashboard",
    description: "Comprehensive management interface for tracking, analysis, and ritual coordination.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif text-slate-900">Spiritual Activism Tools</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Combine traditional documentation with sacred practices for transformative justice work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center space-y-4 p-6 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="flex justify-center">
                <feature.icon className="h-12 w-12 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
