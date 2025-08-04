import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnimatedSection } from "@/components/animated-section";
import { TrendingUp, PieChart, Activity, Target } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Analytics & Insights
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Data-driven insights that help you make informed decisions and
              optimize your logistics operations.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: TrendingUp,
              title: "Performance Metrics",
              description: "Track KPIs and performance indicators in real-time",
              color: "bg-blue-500",
            },
            {
              icon: PieChart,
              title: "Cost Analysis",
              description:
                "Detailed breakdown of logistics costs and savings opportunities",
              color: "bg-green-500",
            },
            {
              icon: Activity,
              title: "Operational Insights",
              description:
                "Monitor efficiency and identify bottlenecks in your supply chain",
              color: "bg-purple-500",
            },
          ].map((analytic, index) => (
            <AnimatedSection
              key={index}
              animation="scaleIn"
              delay={index * 200}
            >
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div
                  className={`w-12 h-12 ${analytic.color} rounded-lg flex items-center justify-center mb-4`}
                >
                  <analytic.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{analytic.title}</h3>
                <p className="text-gray-600">{analytic.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fadeInUp" delay={600}>
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Actionable Intelligence
                </h2>
                <p className="text-gray-600 mb-6">
                  Our analytics platform transforms raw data into actionable
                  insights, helping you optimize routes, reduce costs, and
                  improve customer satisfaction.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Target className="w-5 h-5 text-purple-600" />
                    <span>Predictive analytics for demand forecasting</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="w-5 h-5 text-purple-600" />
                    <span>Route optimization algorithms</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="w-5 h-5 text-purple-600" />
                    <span>Real-time performance monitoring</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Key Benefits</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Cost Reduction</span>
                    <span className="font-semibold text-green-600">
                      Up to 25%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Efficiency Improvement</span>
                    <span className="font-semibold text-blue-600">
                      Up to 40%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>On-time Delivery</span>
                    <span className="font-semibold text-purple-600">99.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
