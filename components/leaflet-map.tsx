"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

// Dynamically import map components to avoid SSR issues
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
});

const Polyline = dynamic(
  () => import("react-leaflet").then((mod) => mod.Polyline),
  { ssr: false }
);

export function LeafletMap() {
  const [isClient, setIsClient] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Load Leaflet CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    // Load Leaflet and set up custom icons
    import("leaflet").then((L) => {
      // Fix for default markers
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });
      setLeafletLoaded(true);
    });

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const locations = [
    {
      id: "headquarters",
      name: "KODIS Headquarters",
      address: "1138 Prospect Avenue East, Cleveland, Ohio 44115",
      phone: "216.394.0192",
      hours: "Mon-Fri: 8:00 AM - 6:00 PM EST",
      coordinates: [41.5025, -81.6934] as [number, number],
    },
    {
      id: "warehouse",
      name: "Distribution Center",
      address: "2500 Industrial Blvd, Cleveland, Ohio 44135",
      phone: "216.394.0193",
      hours: "24/7 Operations",
      coordinates: [41.4619, -81.7081] as [number, number],
    },
    {
      id: "port",
      name: "Port Facility",
      address: "1001 E 9th St, Cleveland, Ohio 44114",
      phone: "216.394.0194",
      hours: "Mon-Sat: 6:00 AM - 10:00 PM EST",
      coordinates: [41.5051, -81.6934] as [number, number],
    },
  ];

  const routeCoordinates = locations.map((loc) => loc.coordinates);

  if (!isClient || !leafletLoaded) {
    return (
      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
        <div className="p-6">
          <div className="text-center py-4">
            <Navigation className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-gray-600">Loading interactive map...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
      <div className="relative h-96">
        <MapContainer
          center={[41.4993, -81.6944]}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
          className="z-0"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {/* Route line */}
          <Polyline
            positions={routeCoordinates}
            color="#8B5CF6"
            weight={3}
            opacity={0.8}
            dashArray="10, 10"
          />

          {/* Location markers */}
          {locations.map((location) => (
            <Marker
              key={location.id}
              position={location.coordinates}
              eventHandlers={{
                click: () => setSelectedLocation(location.id),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-gray-900 mb-2">
                    {location.name}
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{location.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-purple-600 flex-shrink-0" />
                      <span className="text-gray-600">{location.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-purple-600 flex-shrink-0" />
                      <span className="text-gray-600">{location.hours}</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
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
