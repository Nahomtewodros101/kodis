import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AnimatedSection } from "@/components/animated-section"
import { Cpu, Smartphone, BarChart3, Zap } from "lucide-react"

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Technology & Innovation</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge technology solutions that power modern logistics and drive efficiency across your supply
              chain.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <AnimatedSection animation="fadeInLeft">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Smart Logistics Platform</h2>
              <p className="text-gray-600 text-lg">
                Our proprietary platform integrates AI, machine learning, and real-time data analytics to optimize
                routes, predict delays, and automate decision-making processes.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Cpu, title: "AI-Powered", description: "Machine learning algorithms" },
                  { icon: Smartphone, title: "Mobile First", description: "iOS and Android apps" },
                  { icon: BarChart3, title: "Analytics", description: "Real-time insights" },
                  { icon: Zap, title: "Automation", description: "Streamlined processes" },
                ].map((tech, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <tech.icon className="w-8 h-8 text-purple-600 mb-2" />
                    <h3 className="font-semibold">{tech.title}</h3>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInRight">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-8 rounded-lg text-white">
              <h3 className="text-2xl font-bold mb-4">Digital Transformation</h3>
              <p className="mb-6 opacity-90">
                Transform your logistics operations with our comprehensive digital solutions designed for the modern
                supply chain.
              </p>
              <ul className="space-y-2">
                <li>• Real-time tracking and visibility</li>
                <li>• Predictive analytics and forecasting</li>
                <li>• Automated workflow management</li>
                <li>• Integration with existing systems</li>
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  )
}
