"use client";

import React, { useState, useEffect } from "react";
import { Icon } from "./Icon";

export interface OfficeLocation {
  id: string;
  name: string;
  shortName: string;
  badge: "Head Office" | "Branch Office" | "Campus Hub" | "Global Node";
  role: string;
  fullAddress: string;
  addressLines: string[];
  pincode?: string;
  phone?: string;
  email?: string;
  query: string;
  lat: number;
  lng: number;
  zoom: number;
  focusTags: string[];
  timezone: string;
  hours: string;
  category: "india" | "global";
}

export const officeLocationsList: OfficeLocation[] = [
  {
    id: "kanyakumari",
    name: "Tamil Nadu (Kanyakumari HQ)",
    shortName: "Kanyakumari HQ",
    badge: "Head Office",
    role: "Global Headquarters & Engineering Center",
    fullAddress: "3rd Floor, Pillars Gate, Vadasery, Kanyakumari District, Tamil Nadu, 629001, India",
    addressLines: [
      "3rd Floor, Pillars Gate",
      "Vadasery, Kanyakumari District",
      "Tamil Nadu, India",
      "Pin: 629001",
    ],
    pincode: "629001",
    phone: "+91 7305197833",
    email: "info@mattengineeringsolutions.com",
    query: "Pillars Gate, Vadasery, Nagercoil, Kanyakumari, Tamil Nadu 629001",
    lat: 8.1888,
    lng: 77.4292,
    zoom: 16,
    focusTags: ["Core Software Architecture", "Hardware & Embedded Labs", "Executive HQ"],
    timezone: "IST (UTC+5:30)",
    hours: "09:00 AM - 07:00 PM IST",
    category: "india",
  },
  {
    id: "ernakulam",
    name: "Kerala (Ernakulam Branch)",
    shortName: "Kerala (Kochi)",
    badge: "Branch Office",
    role: "Cloud Infrastructure & Software Hub",
    fullAddress: "1st Floor, Quality Bakers, HMT Junction, Kalamassery, Kerala, 683104, India",
    addressLines: [
      "1st Floor, Quality Bakers",
      "HMT Junction, Kalamassery",
      "Kerala, India",
      "Pin: 683104",
    ],
    pincode: "683104",
    phone: "+91 9486178103",
    email: "info@mattengineeringsolutions.com",
    query: "Quality Bakers, HMT Junction, Kalamassery, Kochi, Kerala 683104",
    lat: 10.0489,
    lng: 76.3264,
    zoom: 16,
    focusTags: ["Cloud DevOps & CI/CD", "Web Applications", "High-Availability Systems"],
    timezone: "IST (UTC+5:30)",
    hours: "09:00 AM - 06:30 PM IST",
    category: "india",
  },
  {
    id: "thuckalay",
    name: "Tamil Nadu (Thuckalay Branch)",
    shortName: "Thuckalay Branch",
    badge: "Branch Office",
    role: "Regional Development & Client Support",
    fullAddress: "IOB Bank Building, Near Bus Stand, Thuckalay, Tamil Nadu, 629175, India",
    addressLines: [
      "IOB Bank Building",
      "Near Bus Stand, Thuckalay",
      "Tamil Nadu, India",
      "Pin: 629175",
    ],
    pincode: "629175",
    phone: "+91 9486178103",
    email: "info@mattengineeringsolutions.com",
    query: "IOB Bank, Near Bus Stand, Thuckalay, Tamil Nadu 629175",
    lat: 8.2483,
    lng: 77.3206,
    zoom: 16,
    focusTags: ["Client Solutions", "Technical Support", "Rapid Prototyping"],
    timezone: "IST (UTC+5:30)",
    hours: "09:00 AM - 06:30 PM IST",
    category: "india",
  },
  {
    id: "aralvoimozhi",
    name: "DMI Engineering College Campus",
    shortName: "DMI Campus Hub",
    badge: "Campus Hub",
    role: "Engineering Incubation & Student Research",
    fullAddress: "DMI Engineering College Campus, Aralvoimozhi, Tamil Nadu, 629301, India",
    addressLines: [
      "DMI Engineering College Campus",
      "Aralvoimozhi",
      "Tamil Nadu, India",
      "Pin: 629301",
    ],
    pincode: "629301",
    phone: "+91 9486178103",
    email: "info@mattengineeringsolutions.com",
    query: "DMI Engineering College, Aralvaimozhi, Tamil Nadu 629301",
    lat: 8.2435,
    lng: 77.5312,
    zoom: 16,
    focusTags: ["Embedded Systems Labs", "IoT Prototyping", "Academic Incubation"],
    timezone: "IST (UTC+5:30)",
    hours: "08:30 AM - 05:00 PM IST",
    category: "india",
  },
  {
    id: "joy-university",
    name: "Joy University Campus Hub",
    shortName: "Joy University Hub",
    badge: "Campus Hub",
    role: "R&D Prototyping & Academic Partnerships",
    fullAddress: "Joy University Campus, Vadakkankulam, Tirunelveli, Tamil Nadu, India",
    addressLines: [
      "Joy University Campus",
      "Vadakkankulam, Tirunelveli",
      "Tamil Nadu, India",
      "Pin: 627116",
    ],
    pincode: "627116",
    phone: "+91 9486178103",
    email: "info@mattengineeringsolutions.com",
    query: "Joy University, Vadakkankulam, Tirunelveli, Tamil Nadu",
    lat: 8.2711,
    lng: 77.6256,
    zoom: 16,
    focusTags: ["Robotics & Automation", "AI/ML Modeling", "Student Research Hub"],
    timezone: "IST (UTC+5:30)",
    hours: "08:30 AM - 05:00 PM IST",
    category: "india",
  },
];

// Backwards compatibility alias
export type MapLocation = OfficeLocation;
export const mapLocations = officeLocationsList;

interface InteractiveMapProps {
  selectedLocationId?: string;
  onSelectLocation?: (location: OfficeLocation) => void;
  hoveredLocation?: string | null;
  onHoverLocation?: (id: string | null) => void;
}

export default function InteractiveMap({
  selectedLocationId,
  onSelectLocation,
  hoveredLocation,
  onHoverLocation,
}: InteractiveMapProps) {
  const [activeLocation, setActiveLocation] = useState<OfficeLocation>(officeLocationsList[0]);
  const [mapType, setMapType] = useState<"m" | "k">("m"); // 'm' = common Google roadmap, 'k' = satellite
  const [isLoading, setIsLoading] = useState(false);

  // Sync with selectedLocationId if provided
  useEffect(() => {
    if (selectedLocationId) {
      const found = officeLocationsList.find((loc) => loc.id === selectedLocationId);
      if (found) {
        setActiveLocation(found);
      }
    }
  }, [selectedLocationId]);

  // Backward compatibility: match hoveredLocation string from parent
  useEffect(() => {
    if (!hoveredLocation) return;
    const lower = hoveredLocation.toLowerCase();

    const matched = officeLocationsList.find((loc) => {
      const nameLower = loc.name.toLowerCase();
      const idLower = loc.id.toLowerCase();
      return (
        nameLower.includes(lower) ||
        lower.includes(nameLower) ||
        idLower === lower ||
        (lower.includes("kanyakumari") && idLower === "kanyakumari") ||
        (lower.includes("ernakulam") && idLower === "ernakulam") ||
        (lower.includes("thuckalay") && idLower === "thuckalay") ||
        (lower.includes("aralvoimozhi") && idLower === "aralvoimozhi") ||
        (lower.includes("joy") && idLower === "joy-university")
      );
    });

    if (matched) {
      setActiveLocation(matched);
    }
  }, [hoveredLocation]);

  // Trigger slight load effect when switching location to give responsive visual feedback
  const handleLocationSwitch = (loc: OfficeLocation) => {
    setIsLoading(true);
    setActiveLocation(loc);
    onSelectLocation?.(loc);
    onHoverLocation?.(loc.name);
    setTimeout(() => setIsLoading(false), 300);
  };

  // Google Maps standard embed URL
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeLocation.query
  )}&t=${mapType}&z=${activeLocation.zoom}&ie=UTF8&iwloc=&output=embed`;

  // Direct Google Maps navigation link
  const googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeLocation.query
  )}`;

  return (
    <div className="w-full h-full min-h-[460px] sm:min-h-[520px] flex flex-col justify-between bg-white rounded-2xl relative overflow-hidden shadow-xs border border-[#061e43]/15">
      {/* ========================================================================= */}
      {/* TOP HEADER: Clean Google Map Telemetry & View Mode Switcher               */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex items-center justify-end gap-3 px-4 py-2.5 bg-[#061e43] text-white">
        {/* View Mode & Direct Link Controls */}
        <div className="flex items-center gap-2">
          {/* Map Style Selector: Common Roadmap vs Satellite */}
          <div className="flex items-center bg-white/10 p-0.5 rounded-lg border border-white/15 text-[11px] font-sans">
            <button
              type="button"
              onClick={() => setMapType("m")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer font-bold ${
                mapType === "m"
                  ? "bg-white text-[#061e43] shadow-xs"
                  : "text-white/75 hover:text-white"
              }`}
              title="Standard Roadmap View"
            >
              Roadmap
            </button>
            <button
              type="button"
              onClick={() => setMapType("k")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer font-bold ${
                mapType === "k"
                  ? "bg-white text-[#061e43] shadow-xs"
                  : "text-white/75 hover:text-white"
              }`}
              title="Satellite Aerial View"
            >
              Satellite
            </button>
          </div>

          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white text-[#061e43] text-xs font-sans font-bold hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
            title="Open directions in full Google Maps"
          >
            <span>Open Maps</span>
            <Icon name="ArrowUpRight" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CLEAN GOOGLE MAP CANVAS (NO OVERLAPPING CARDS OBSCURING THE MAP)         */}
      {/* ========================================================================= */}
      <div className="relative w-full flex-grow min-h-[340px] sm:min-h-[420px] bg-slate-100 overflow-hidden">
        {/* Loading overlay for smooth transition */}
        {isLoading && (
          <div className="absolute inset-0 z-10 bg-white/60 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-200">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#061e43] text-white rounded-full text-xs font-sans shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Centering Location...</span>
            </div>
          </div>
        )}

        <iframe
          key={`${activeLocation.id}-${mapType}`}
          src={mapEmbedUrl}
          title={`Google Map - ${activeLocation.name}`}
          className="w-full h-full border-0 absolute inset-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* ========================================================================= */}
      {/* BOTTOM ACTION & TELEMETRY FOOTER                                         */}
      {/* ========================================================================= */}
      <div className="relative z-10 bg-white border-t border-[#061e43]/10 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-bold text-[#061e43]">
              {activeLocation.name}
            </span>
            <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              Verified Pin
            </span>
          </div>
          <p className="text-xs text-[#061e43]/75 font-medium flex items-center gap-1.5">
            <Icon name="MapPin" className="w-3.5 h-3.5 text-[#2e5994] shrink-0" />
            <span>{activeLocation.fullAddress}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#061e43] hover:bg-[#0d2a58] text-white text-xs font-sans font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <span>Directions in Google Maps</span>
            <Icon name="ArrowUpRight" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

