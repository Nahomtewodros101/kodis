"use client";

import { useState, useEffect } from "react";
import { MapPin, Navigation, Phone, Clock } from "lucide-react";

export function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const locations = [
    {
      id: "headquarters",
      name: "KODIS Headquarters",
      address: "1138 Prospect Avenue East, Cleveland, Ohio 44115",
      phone: "216.394.0192",
      hours: "Mon-Fri: 8:00 AM - 6:00 PM EST",
      coordinates: { x: 45, y: 35 },
    },
    {
      id: "warehouse",
      name: "Distribution Center",
      address: "2500 Industrial Blvd, Cleveland, Ohio 44135",
      phone: "216.394.0193",
      hours: "24/7 Operations",
      coordinates: { x: 25, y: 55 },
    },
    {
      id: "port",
      name: "Port Facility",
      address: "1001 E 9th St, Cleveland, Ohio 44114",
      phone: "216.394.0194",
      hours: "Mon-Sat: 6:00 AM - 10:00 PM EST",
      coordinates: { x: 65, y: 25 },
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
      <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100">
        {!isLoaded ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <>
            {/* Map Background */}
            <div className="absolute inset-0">
              <div className="w-full h-full relative">
                {/* Road network */}
                <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-gray-400 opacity-60"></div>
                <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-gray-400 opacity-60"></div>
                <div className="absolute left-1/4 top-0 bottom-0 w-0.5 bg-gray-400 opacity-60"></div>
                <div className="absolute left-3/4 top-0 bottom-0 w-0.5 bg-gray-400 opacity-60"></div>

                {/* Lake Erie representation */}
                <div className="absolute top-0 left-1/2 w-1/3 h-1/4 bg-blue-300 opacity-40 rounded-full"></div>

                {/* Location markers */}
                {locations.map((location) => (
                  <div
                    key={location.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{
                      left: `${location.coordinates.x}%`,
                      top: `${location.coordinates.y}%`,
                    }}
                    onClick={() => setSelectedLocation(location.id)}
                  >
                    <div className="relative">
                      <div
                        className={`w-6 h-6 rounded-full border-2 border-white shadow-lg transition-all duration-300 ${
                          selectedLocation === location.id
                            ? "bg-purple-600 scale-125"
                            : "bg-red-500 hover:scale-110"
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-white absolute top-0.5 left-0.5" />
                      </div>
                      {/* Pulse animation */}
                      <div
                        className={`absolute inset-0 rounded-full border-2 border-purple-600 animate-ping ${
                          selectedLocation === location.id
                            ? "opacity-75"
                            : "opacity-0"
                        }`}
                      ></div>
                    </div>
                  </div>
                ))}

                {/* Route lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient
                      id="routeGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                      <stop
                        offset="100%"
                        stopColor="#EC4899"
                        stopOpacity="0.8"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d={`M ${locations[0].coordinates.x * 3.84} ${
                      locations[0].coordinates.y * 3.84
                    } 
                        Q ${locations[1].coordinates.x * 3.84} ${
                      locations[1].coordinates.y * 3.84
                    } 
                        ${locations[2].coordinates.x * 3.84} ${
                      locations[2].coordinates.y * 3.84
                    }`}
                    stroke="url(#routeGradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Location Details */}
      <div className="p-6">
        {selectedLocation ? (
          <div className="space-y-4">
            {locations
              .filter((loc) => loc.id === selectedLocation)
              .map((location) => (
                <div key={location.id} className="animate-fadeIn">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {location.name}
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-purple-600 mt-0.5" />
                      <span className="text-gray-600">{location.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-purple-600" />
                      <span className="text-gray-600">{location.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-purple-600" />
                      <span className="text-gray-600">{location.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-4">
            <Navigation className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-gray-600">
              Click on a location marker to view details
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
