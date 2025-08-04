import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { LeafletMap } from "@/components/leaflet-map";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to transform your logistics? Get in touch with our experts
              today.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          <AnimatedSection animation="fadeInLeft">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Get In Touch
                </h2>
                <div className="space-y-4">
                  {[
                    { icon: Phone, title: "Phone", info: "216.394.0192" },
                    {
                      icon: Mail,
                      title: "Email",
                      info: "info@kodistransportation.com",
                    },
                    {
                      icon: MapPin,
                      title: "Address",
                      info: "1138 Prospect Avenue East, Cleveland, Ohio 44115",
                    },
                    {
                      icon: Clock,
                      title: "Hours",
                      info: "Monday - Friday: 8:00 AM - 6:00 PM EST",
                    },
                  ].map((contact, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <contact.icon className="w-6 h-6 text-purple-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {contact.title}
                        </h3>
                        <p className="text-gray-600">{contact.info}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">
                  Why Choose KODIS?
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• 25+ years of logistics expertise</li>
                  <li>• 99.5% on-time delivery rate</li>
                  <li>• 24/7 customer support</li>
                  <li>• Comprehensive insurance coverage</li>
                  <li>• Real-time tracking and updates</li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInRight">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <Input placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input type="email" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <Input placeholder="Your Company Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us about your logistics needs..."
                    rows={4}
                  />
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Send Message
                </Button>
              </form>
            </div>
          </AnimatedSection>
        </div>

        {/* Interactive Leaflet Map Section */}
        <AnimatedSection animation="fadeInUp" delay={600}>
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Us</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Visit our locations across Cleveland, Ohio. Click on any marker
                to view detailed information about our facilities and get
                directions.
              </p>
            </div>
            <LeafletMap />
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
