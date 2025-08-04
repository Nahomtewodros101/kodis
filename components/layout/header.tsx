"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation"; // Import usePathname
import { AnimatedSection } from "@/components/animated-section";
import { TrackingModal } from "@/components/tracking-modal";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const pathname = usePathname(); // Get current pathname

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/logistics", label: "Logistics Services" },
    { href: "/transportation", label: "Transportation" },
    { href: "/technology", label: "Technology" },
    { href: "/analytics", label: "Analytics" },
    { href: "/company", label: "Company" },
    { href: "/contact", label: "Contact Us" },
    { href: "/articles", label: "Articles" },
  ];

  return (
    <>
      <AnimatedSection animation="fadeInUp" delay={0}>
        <header className="border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur-sm z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-8">
               
                <div className="flex items-center space-x-6">
                  <Link
                    href="/"
                    className="flex items-center space-x-1 transform hover:scale-105 transition-transform duration-200"
                  >
                    <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                    <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                    <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                    <span className="font-bold text-xl text-gray-900">
                      KODIS
                    </span>
                  </Link>
                </div>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-8">
                {navItems.slice(1, 5).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center space-x-4">
                {/* Conditionally render Track A Shipment button */}
                {pathname !== "/" && (
                  <Button
                    onClick={() => setIsTrackingOpen(true)}
                    className="bg-orange-400 text-white border-orange-400 hover:bg-orange-500 hover:scale-105 transition-all duration-200 relative overflow-hidden group"
                  >
                    <span className="relative z-10">Track A Shipment</span>
                    <span className="ml-2 bg-orange-500 text-white px-2 py-1 rounded text-xs relative z-10 group-hover:bg-orange-600 transition-colors duration-200">
                      Track
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden hover:scale-110 transition-transform duration-200"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </Button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <div className="lg:hidden border-t border-gray-200 py-4">
                <nav className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-200 px-4 py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </header>
      </AnimatedSection>

      {/* Tracking Modal */}
      <TrackingModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
      />
    </>
  );
}
