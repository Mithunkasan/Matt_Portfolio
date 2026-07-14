"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveMapProps {
  onHoverLocation: (id: string | null) => void;
  hoveredLocation: string | null;
}

export default function InteractiveMap({ onHoverLocation, hoveredLocation }: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<Record<string, any>>({});

  const locations = [
    { id: "India", name: "India (Headquarters)", lat: 8.0883, lng: 77.5385 },
    { id: "UAE", name: "UAE (Branch)", lat: 25.2048, lng: 55.2708 },
    { id: "Libya", name: "Libya (Academic Partner)", lat: 32.8872, lng: 13.1913 },
    { id: "Finland", name: "Finland (Koti Agency)", lat: 60.1699, lng: 24.9384 },
    { id: "United Kingdom", name: "United Kingdom (Client Base)", lat: 51.5074, lng: -0.1278 }
  ];

  useEffect(() => {
    // 1. Load Leaflet CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    link.id = "leaflet-css";
    if (!document.getElementById("leaflet-css")) {
      document.head.appendChild(link);
    }

    // 2. Load Leaflet JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.id = "leaflet-js";
    
    const initializeMap = () => {
      const L = (window as any).L;
      if (!L || !mapContainerRef.current || mapInstanceRef.current) return;

      // Create Leaflet map centered globally
      const map = L.map(mapContainerRef.current, {
        center: [30, 20],
        zoom: 2,
        zoomControl: false,
        attributionControl: false,
        minZoom: 1.5,
        maxZoom: 8
      });

      mapInstanceRef.current = map;

      // Apply CartoDB Premium Dark Theme tiles to match our deep black theme
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 20,
        subdomains: "abcd"
      }).addTo(map);

      // Plot coordinates
      locations.forEach((loc) => {
        // Custom interactive glowing pulse marker
        const markerIcon = L.divIcon({
          className: "custom-div-icon",
          html: `
            <div class="relative flex items-center justify-center w-6 h-6">
              <span class="absolute inline-flex h-6 w-6 rounded-full bg-cyan-400/30 animate-ping"></span>
              <div class="w-3.5 h-3.5 rounded-full bg-cyan-400 border-2 border-slate-950 flex items-center justify-center shadow-lg transition-transform duration-300 transform hover:scale-125">
                <div class="w-1 h-1 rounded-full bg-white"></div>
              </div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        const marker = L.marker([loc.lat, loc.lng], { icon: markerIcon }).addTo(map);
        markersRef.current[loc.id] = marker;

        // Custom Popup
        marker.bindPopup(`
          <div class="p-1 text-[11px] font-sans font-medium text-slate-100 leading-tight">
            <h4 class="font-bold text-cyan-400">${loc.name}</h4>
            <p class="text-[9px] text-slate-400 mt-0.5">Lat: ${loc.lat.toFixed(4)}°, Lng: ${loc.lng.toFixed(4)}°</p>
          </div>
        `, {
          closeButton: false,
          offset: [0, -5],
          className: "custom-leaflet-popup"
        });

        // Hover bindings
        marker.on("mouseover", () => {
          marker.openPopup();
          onHoverLocation(loc.id);
        });

        marker.on("mouseout", () => {
          marker.closePopup();
          onHoverLocation(null);
        });
      });
    };

    if (!(window as any).L) {
      script.onload = initializeMap;
      document.body.appendChild(script);
    } else {
      initializeMap();
    }

    return () => {
      // Cleanup map instance on component unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      // Remove stylesheet and scripts
      const loadedLink = document.getElementById("leaflet-css");
      const loadedScript = document.getElementById("leaflet-js");
      if (loadedLink) loadedLink.remove();
      if (loadedScript) loadedScript.remove();
    };
  }, []);

  // Sync hovering from external elements (e.g. office list cards)
  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapInstanceRef.current) return;

    locations.forEach((loc) => {
      const marker = markersRef.current[loc.id];
      if (!marker) return;

      if (hoveredLocation === loc.id) {
        marker.openPopup();
        // Pan dynamically to focus
        mapInstanceRef.current.panTo([loc.lat, loc.lng], { animate: true });
      } else {
        marker.closePopup();
      }
    });
  }, [hoveredLocation]);

  return (
    <div className="w-full h-full relative z-10">
      <div 
        ref={mapContainerRef} 
        className="w-full h-full min-h-[350px] sm:min-h-[450px] rounded-2xl overflow-hidden shadow-2xl relative"
        style={{ background: "#030712" }}
      />
    </div>
  );
}
