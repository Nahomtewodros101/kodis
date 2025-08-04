import { AnimatedSection } from "@/components/animated-section";
import Link from "next/link";

export function Footer() {
  return (
    <AnimatedSection animation="fadeInUp">
      <footer className="border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              {[{ color: "bg-purple-600", name: "KODIS" }].map(
                (company, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-1 mb-6 hover:scale-105 transition-transform duration-200 cursor-pointer"
                  >
                    <div
                      className={`w-3 h-3 ${company.color} rounded-full`}
                    ></div>
                    <span className="font-bold text-lg">{company.name}</span>
                  </div>
                )
              )}
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <nav className="space-y-2">
                  {[
                    { href: "/", label: "Home" },
                    { href: "/logistics", label: "Logistics Services" },
                    { href: "/transportation", label: "Transportation" },
                    { href: "/technology", label: "Technology" },
                    { href: "/analytics", label: "Analytics" },
                    { href: "/company", label: "Company" },
                    { href: "/contact", label: "Contact Us" },
                    { href: "/articles", label: "Articles" },
                  ].map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      className="block text-gray-600 hover:text-gray-900 hover:translate-x-1 transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="text-right space-y-2">
                <div className="font-bold text-gray-900">KODIS</div>
                <div className="text-gray-600">1138 Prospect Avenue East</div>
                <div className="text-gray-600">Cleveland, Ohio 44115</div>
                <div className="text-gray-600 mt-4">216.394.0192</div>
                <div className="text-gray-600">
                  <Link
                    href="mailto:info@kodistransportation.com"
                    className="hover:text-purple-600 transition-colors duration-200"
                  >
                    info@kodistransportation.com
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </AnimatedSection>
  );
}
