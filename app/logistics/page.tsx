import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AnimatedSection } from "@/components/animated-section"
import { DraggableServiceCard } from "@/components/draggable-service-card"

export default function LogisticsPage() {
  const services = [
    {
      title: "FTL",
      description:
        "Full Truckload (FTL), dedicated truck services offers your company faster transit times, and a cost-effective solution for bulk freight transportation.",
      backgroundColor: "bg-white border border-gray-200",
      textColor: "text-gray-900",
    },
    {
      title: "PTL",
      description:
        "Partial Truckload (PTL) shared truck space services provide your company with a cost-efficient and flexible solution for smaller shipments.",
      backgroundColor: "bg-orange-400",
      textColor: "text-white",
    },
    {
      title: "LTL",
      description:
        "Less Than Truckload (LTL) shipments, ideal for shipments that are 1-6 pallets, is the most cost-effective solution for most companies.",
      backgroundColor: "bg-gray-100",
      textColor: "text-gray-900",
    },
    {
      title: "Parcel",
      description: "Individual package transport for small items, ensures efficient and reliable delivery.",
      backgroundColor: "bg-indigo-900",
      textColor: "text-white",
    },
    {
      title: "3PL Services",
      description:
        "Outsource your logistics management through 3PL services, optimizing your supply chain for enhanced efficiency and productivity.",
      backgroundColor: "bg-gray-100",
      textColor: "text-gray-900",
    },
    {
      title: "4PL Services",
      description:
        "Outsourcing end-to-end supply chain management to an external logistics partner with 4PL services boosts your efficiency, reduces costs, and improves overall operations.",
      backgroundColor: "bg-indigo-900",
      textColor: "text-white",
    },
    {
      title: "Time-sensitive",
      description:
        "Time-sensitive logistics transportation ensures on-time deliveries, meeting strict deadlines and enhancing customer satisfaction when speed is critical to delivery.",
      backgroundColor: "bg-gray-100",
      textColor: "text-gray-900",
    },
    {
      title: "Heavy Equipment",
      description:
        "Specialized heavy equipment transport ensures safe, damage-free delivery of heavy machinery or equipment, helping you meet project deadlines.",
      backgroundColor: "bg-orange-400",
      textColor: "text-white",
    },
    {
      title: "Crane-load",
      description:
        "Crane-load services provide safety protocols, reducing risks, reducing costs, and ensuring efficient movement.",
      backgroundColor: "bg-indigo-900",
      textColor: "text-white",
    },
    {
      title: "Renewable Energy Logistics",
      description:
        "Transport of renewable energy components in support of sustainability goals, contributing to a greener future through specialized logistics solutions.",
      backgroundColor: "bg-yellow-400",
      textColor: "text-gray-900",
    },
    {
      title: "High-value Cargo Handling",
      description:
        "Specialized high-value cargo handling ensures precise tracking, reducing theft risks and enhancing insurance compliance, safeguarding your valuable shipments.",
      backgroundColor: "bg-indigo-900",
      textColor: "text-white",
    },
    {
      title: "Oversize & Overweight Cargo",
      description:
        "Ensure your ability to transport oversized or overweight goods that other require permits, specialized equipment, knowledge and capacity for safe transport.",
      backgroundColor: "bg-gray-100",
      textColor: "text-gray-900",
    },
    {
      title: "International",
      description:
        "Expand your global reach with international logistics to streamline customs, ensure smooth border crossings, minimize delays, and reduce costs.",
      backgroundColor: "bg-orange-400",
      textColor: "text-white",
    },
    {
      title: "Cross-border Transportation",
      description:
        "Cross-border transportation streamlines efficient and legal movement through regional and international borders.",
      backgroundColor: "bg-gray-100",
      textColor: "text-gray-900",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <AnimatedSection animation="scaleIn" delay={200}>
            <div className="relative h-32 md:h-40 lg:h-48 rounded-lg overflow-hidden mb-16">
              <div className="w-full h-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 rounded-lg">
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex space-x-4">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 bg-white bg-opacity-30 rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 200}ms` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <AnimatedSection animation="fadeInUp" delay={0}>
            <p className="text-gray-600 text-lg mb-4">Transportation Services</p>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Incredibly Reliable.
              <br />
              <span className="text-purple-600">Impossibly Cost-Effective.</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={400}>
            <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
              With your specific needs in mind, we craft seamless logistics transportation solutions that go above and
              beyond. Experience{" "}
              <span className="font-semibold">
                enhanced efficiency, reliability, on-time deliveries, and peace of mind with cost-effective solutions
              </span>{" "}
              for all your logistics transportation needs.
            </p>
          </AnimatedSection>
        </div>

        {/* Draggable Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} animation="fadeInUp" delay={index * 100}>
              <DraggableServiceCard
                title={service.title}
                description={service.description}
                backgroundColor={service.backgroundColor}
                textColor={service.textColor}
                delay={index * 50}
              />
            </AnimatedSection>
          ))}
        </div>

        {/* Call to Action */}
        <AnimatedSection animation="scaleIn" delay={800}>
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Logistics?</h2>
              <p className="text-lg mb-6 opacity-90">
                Let our experts craft a customized solution for your transportation needs.
              </p>
              <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-200">
                Get Started Today
              </button>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  )
}
