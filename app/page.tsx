"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Settings, Users, MessageCircle, Mic } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { TypewriterText } from "@/components/typewriter-texts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <AnimatedSection animation="fadeInUp" delay={0}>
        <Header />
      </AnimatedSection>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fadeInUp" delay={200}>
            <TypewriterText
              text="KODIS is a niche logistics provider that is expert in coordinating the movement of what a maker creates, what a builder erects, and what a buyer sources."
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight mb-12"
              speed={30}
              delay={800}
            />
          </AnimatedSection>

          <AnimatedSection animation="scaleIn" delay={3000}>
            <div className="inline-flex items-center bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 hover:scale-105 transition-all duration-300 cursor-pointer">
              <MessageCircle className="w-5 h-5 mr-2" />
              {"You've got questions, I've got answers (about logistics)"}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* New Large Image Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <AnimatedSection animation="fadeInUp" delay={0}>
          <div className="relative group">
            <div className="w-full h-[600px] rounded-lg overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
              <Image
                src="/re.jpg" // Replace with your actual image path
                alt="Large showcase image for KODIS logistics services"
                fill
                className="object-cover"
                sizes="100vw"
                priority // Optional: Prioritize loading for above-the-fold content
              />
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Transportation Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection animation="flipIn" delay={0}>
            <div className="relative group">
              <div className="w-full h-96 rounded-lg overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                <Image
                  src="/wrs.jpg"
                  alt="Abstract transportation artwork with vibrant colors"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInRight" delay={200}>
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Worries Forgotten.
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Time and distance,{" "}
                  <span className="font-semibold">conquered</span>. From across
                  the street to across the globe, we weave your supply chain
                  tight, shrinking timelines and expanding possibilities.
                </p>
              </div>
              <Button
                variant="outline"
                className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300 bg-transparent"
              >
                Learn More About Our Transportation
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Logistics Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="fadeInLeft" delay={0}>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                    Incredibly Reliable. Impossibly Cost-Effective.
                  </h1>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    More than a logistics partner
                    <span className="font-semibold">
                      we’re your strategic wingman
                    </span>
                    . We listen, we strategize, we deliver. Consider us your
                    secret weapon, silently propelling you towards logistical
                    domination.
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300 bg-transparent"
                >
                  Learn More About Our Transportation
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="flipIn" delay={0}>
              <div className="relative group">
                <div className="w-full h-96 rounded-lg overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/re.jpg"
                    alt="Abstract logistics artwork with vibrant colors"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Technology (Reliability) Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection animation="flipIn" delay={0}>
            <div className="relative group">
              <div className="w-full h-96 rounded-lg overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                <Image
                  src="/strong.jpg"
                  alt="Abstract reliability artwork with vibrant colors"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInRight" delay={200}>
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="text-gray-900">Never Worry.</span>
                  <br />
                  <span className="text-pink-600">
                    Unbreakable Reliability.
                  </span>
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  From whispers to roars,{" "}
                  <span className="font-semibold">
                    communication reimagined
                  </span>
                  . Real-time alerts, proactive updates, and seamless data
                  exchange keep you in the loop, always, everywhere.
                </p>
              </div>
              <Button
                variant="outline"
                className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300 bg-transparent"
              >
                Learn More About Our Technology
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="fadeInLeft" delay={0}>
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-gray-600 text-lg">Analytics</p>
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-400 leading-tight">
                    Optimize Operations,
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Leverage data-driven insights to streamline your logistics,
                    reduce costs, and enhance efficiency with our advanced
                    analytics solutions.
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300 bg-transparent"
                >
                  Learn More About Our Analytics
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="flipIn" delay={200}>
              <div className="relative group">
                <div className="w-full h-96 rounded-lg overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/ana.jpg"
                    alt="Abstract analytics artwork with vibrant colors"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Questions Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              have questions?
            </h2>
            <p className="text-xl text-gray-600 mb-12">Just ask.</p>

            <div className="w-24 h-1 bg-pink-500 mx-auto mb-12"></div>

            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              At KODIS, we know that the logistics industry can be complex and
              challenging to navigate.
              {"That's why we're here to guide you every step of the way."}
            </p>

            <Button className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full text-lg hover:scale-105 transition-all duration-300">
              <Link href="/contact"> Start A Conversation</Link>
            </Button>
          </div>
        </section>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="w-24 h-1 bg-pink-500 mx-auto mb-16"></div>

            <div className="grid md:grid-cols-3 gap-12">
              <AnimatedSection animation="fadeInUp" delay={0}>
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                    <Settings className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Organizing a fragmented market.
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {
                      "Whether you're looking for efficient freight management, streamlined supply chain solutions, or transparent reporting, we've got you covered."
                    }
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fadeInUp" delay={200}>
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Optimizing your operations.
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We specialize in understanding the intricate world of
                    logistics, offering comprehensive solutions tailored to your
                    business.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fadeInUp" delay={400}>
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors duration-300">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Your trusted logistics advisor.
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {
                      "We're committed to delivering efficiency, transparency, and reliability in all aspects of logistics."
                    }
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection animation="fadeInUp">
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Button
                variant="outline"
                className="text-sm py-2 px-4 rounded-full bg-transparent hover:scale-105 transition-transform duration-200"
              >
                What does your company do?
              </Button>
              <Button
                variant="outline"
                className="text-sm py-2 px-4 rounded-full bg-transparent hover:scale-105 transition-transform duration-200"
              >
                How do I track a load?
              </Button>
              <Button
                variant="outline"
                className="text-sm py-2 px-4 rounded-full bg-transparent hover:scale-105 transition-transform duration-200"
              >
                What industries do you service?
              </Button>
              <Button
                variant="outline"
                className="text-sm py-2 px-4 rounded-full bg-transparent hover:scale-105 transition-transform duration-200"
              >
                How do I get in touch with someone?
              </Button>
            </div>

            <div className="relative">
              <Input
                placeholder="Write your message"
                className="pr-12 py-4 text-lg rounded-full border-gray-300 focus:scale-105 transition-transform duration-200"
              />
              <Button
                size="icon"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black hover:bg-gray-800 rounded-full hover:scale-110 transition-all duration-200"
              >
                <Mic className="w-4 h-4" />
              </Button>
            </div>

            <p className="text-center text-sm text-gray-500 mt-4">
              This feature is in BETA
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* Footer */}
      <AnimatedSection animation="fadeInUp">
        <Footer />
      </AnimatedSection>
    </div>
  );
}
