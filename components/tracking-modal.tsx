"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Truck, User, Phone, CheckCircle, AlertCircle } from "lucide-react";

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrackingModal({ isOpen, onClose }: TrackingModalProps) {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const [trackingData, setTrackingData] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const mockTrackingData = {
    trackingNumber: "KDS-2024-789456",
    status: "In Transit",
    estimatedDelivery: "March 18, 2024 - 2:30 PM",
    currentLocation: "Chicago, IL Distribution Center",
    driver: {
      name: "Michael Rodriguez",
      phone: "+1 (555) 123-4567",
      rating: 4.9,
      vehicle: "Freightliner Cascadia - Unit #4521",
    },
    route: [
      {
        location: "Cleveland, OH - Origin",
        time: "Mar 15, 8:00 AM",
        status: "completed",
      },
      {
        location: "Toledo, OH - Checkpoint",
        time: "Mar 15, 11:30 AM",
        status: "completed",
      },
      {
        location: "Chicago, IL - Distribution",
        time: "Mar 16, 2:15 PM",
        status: "current",
      },
      {
        location: "Milwaukee, WI - Checkpoint",
        time: "Mar 17, 10:00 AM",
        status: "pending",
      },
      {
        location: "Minneapolis, MN - Destination",
        time: "Mar 18, 2:30 PM",
        status: "pending",
      },
    ],
    cargo: {
      weight: "15,420 lbs",
      dimensions: "48' x 8.5' x 9.5'",
      type: "Industrial Equipment",
      value: "$125,000",
    },
  };

  const handleTrack = async () => {
    if (!trackingNumber.trim()) return;

    setIsTracking(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setTrackingData(mockTrackingData);
    setIsTracking(false);

    // Animate through route steps
    let step = 0;
    const interval = setInterval(() => {
      if (step < mockTrackingData.route.length) {
        setCurrentStep(step);
        step++;
      } else {
        clearInterval(interval);
      }
    }, 500);
  };

  const generateRandomTracking = () => {
    const randomNum = Math.floor(Math.random() * 900000) + 100000;
    setTrackingNumber(`KDS-2024-${randomNum}`);
  };

  const handleClose = () => {
    setTrackingData(null);
    setTrackingNumber("");
    setIsTracking(false);
    setCurrentStep(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop - Higher z-index than header */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
        onClick={handleClose}
      />

      {/* Modal - Highest z-index */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
        <div
          className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Truck className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Track Your Shipment</h2>
                <p className="text-purple-100">
                  Real-time tracking and updates
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="text-white hover:bg-white/20 rounded-full"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
            {/* Tracking Input */}
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Enter tracking number (e.g., KDS-2024-789456)"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="text-lg py-3 border-2 border-gray-300 focus:border-purple-500 rounded-lg"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleTrack}
                    disabled={isTracking || !trackingNumber.trim()}
                    className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold"
                  >
                    {isTracking ? "Tracking..." : "Track"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={generateRandomTracking}
                    className="px-6 py-3 border-2 border-purple-600 text-purple-600 hover:bg-purple-50 rounded-lg font-semibold bg-transparent"
                  >
                    Demo
                  </Button>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {isTracking && (
              <div className="p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-600 border-t-transparent mx-auto mb-4"></div>
                <p className="text-gray-600 text-lg">
                  Locating your shipment...
                </p>
              </div>
            )}

            {/* Tracking Results */}
            {trackingData && !isTracking && (
              <div className="p-6 space-y-6">
                {/* Status Overview */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-xl">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Tracking Number
                      </h3>
                      <p className="text-purple-100 font-mono text-lg">
                        {trackingData.trackingNumber}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Status</h3>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <p className="text-lg font-semibold">
                          {trackingData.status}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Estimated Delivery
                      </h3>
                      <p className="text-purple-100 text-lg">
                        {trackingData.estimatedDelivery}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Route Timeline */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                      Route Progress
                    </h3>
                    <div className="space-y-4">
                      {trackingData.route.map((stop: any, index: number) => (
                        <div
                          key={index}
                          className={`flex items-start space-x-4 p-4 rounded-lg transition-all duration-500 ${
                            index <= currentStep
                              ? "bg-green-50 border-2 border-green-200 shadow-sm"
                              : "bg-gray-50 border-2 border-gray-200"
                          }`}
                        >
                          <div className="flex-shrink-0 mt-1">
                            {stop.status === "completed" ? (
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            ) : stop.status === "current" ? (
                              <div className="w-6 h-6 bg-purple-600 rounded-full animate-pulse flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                              </div>
                            ) : (
                              <div className="w-6 h-6 border-2 border-gray-300 rounded-full bg-white"></div>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 text-lg">
                              {stop.location}
                            </h4>
                            <p className="text-gray-600">{stop.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Driver & Vehicle Info */}
                  <div className="space-y-6">
                    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-sm">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Driver Information
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center">
                            <User className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-lg">
                              {trackingData.driver.name}
                            </p>
                            <div className="flex items-center space-x-1">
                              <span className="text-yellow-500 text-lg">★</span>
                              <span className="text-gray-600">
                                {trackingData.driver.rating} rating
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-600">
                          <Phone className="w-5 h-5" />
                          <span className="text-lg">
                            {trackingData.driver.phone}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-600">
                          <Truck className="w-5 h-5" />
                          <span>{trackingData.driver.vehicle}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-sm">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Cargo Details
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-600 font-medium">Weight</p>
                          <p className="font-semibold text-lg">
                            {trackingData.cargo.weight}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">
                            Dimensions
                          </p>
                          <p className="font-semibold">
                            {trackingData.cargo.dimensions}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">Type</p>
                          <p className="font-semibold">
                            {trackingData.cargo.type}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 font-medium">Value</p>
                          <p className="font-semibold text-green-600">
                            {trackingData.cargo.value}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Live Updates */}
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertCircle className="w-5 h-5 text-blue-600" />
                        <h4 className="font-semibold text-blue-900">
                          Live Update
                        </h4>
                      </div>
                      <p className="text-blue-800">
                        Your shipment is currently at{" "}
                        {trackingData.currentLocation}. Next checkpoint in
                        approximately 18 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!trackingData && !isTracking && (
              <div className="p-12 text-center">
                <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Enter a tracking number to get started
                </h3>
                <p className="text-gray-600">
                  Track your shipment in real-time with detailed updates and
                  driver information.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
