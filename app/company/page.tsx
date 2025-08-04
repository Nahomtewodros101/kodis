import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Users, Award, Globe, Heart } from "lucide-react";

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About KODIS
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A thoughtfully curated collection of niche logistics companies
              dedicated to transforming the way businesses move goods around the
              world.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <AnimatedSection animation="fadeInLeft">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4">
                Founded with a vision to revolutionize logistics, KODIS has
                grown from a small transportation company to a comprehensive
                logistics solutions provider. We understand that every business
                has unique needs, and we've built our services around that
                principle.
              </p>
              <p className="text-gray-600 mb-4">
                Our portfolio includes specialized companies like STANDARD,
                SOLVR, and EMPIRE, each focusing on different aspects of the
                logistics ecosystem while maintaining our commitment to
                excellence and innovation.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInRight">
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Users, title: "500+", subtitle: "Team Members" },
                { icon: Award, title: "25+", subtitle: "Years Experience" },
                { icon: Globe, title: "50+", subtitle: "Countries Served" },
                { icon: Heart, title: "10,000+", subtitle: "Happy Clients" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-gray-50 rounded-lg"
                >
                  <stat.icon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.title}
                  </div>
                  <div className="text-sm text-gray-600">{stat.subtitle}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="fadeInUp" delay={400}>
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-lg text-center">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              To provide innovative, reliable, and cost-effective logistics
              solutions that empower businesses to focus on what they do best
              while we handle the complexities of moving their goods efficiently
              and safely.
            </p>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
