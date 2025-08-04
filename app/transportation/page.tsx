import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Truck, Clock, Shield, Globe } from "lucide-react";

export default function TransportationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Transportation Solutions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive transportation services designed to move your goods
              efficiently and safely across any distance.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: Truck,
              title: "Fleet Management",
              description: "Modern fleet with real-time tracking",
            },
            {
              icon: Clock,
              title: "On-Time Delivery",
              description: "99.5% on-time delivery rate",
            },
            {
              icon: Shield,
              title: "Secure Transport",
              description: "Full insurance and security protocols",
            },
            {
              icon: Globe,
              title: "Global Reach",
              description: "Worldwide transportation network",
            },
          ].map((feature, index) => (
            <AnimatedSection
              key={index}
              animation="scaleIn"
              delay={index * 200}
            >
              <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <feature.icon className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fadeInUp" delay={400}>
          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-center mb-8">
              Why Choose Our Transportation Services?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Advanced Technology
                </h3>
                <p className="text-gray-600 mb-4">
                  Our state-of-the-art tracking systems provide real-time
                  visibility into your shipments, ensuring you always know where
                  your goods are and when they'll arrive.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Experienced Team</h3>
                <p className="text-gray-600 mb-4">
                  With decades of combined experience, our transportation
                  specialists understand the complexities of logistics and work
                  tirelessly to optimize your supply chain.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
