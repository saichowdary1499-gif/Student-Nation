import React, { useState } from "react";
import { MapPin, Navigation, Check, ChevronDown, Compass } from "lucide-react";
import { UserLocation } from "../types";

export const CAMPUS_LOCATIONS: UserLocation[] = [
  { name: "Gachibowli Tech Campus, Hyderabad", lat: 17.4401, lng: 78.3489 },
  { name: "Madhapur Student Hub, Hyderabad", lat: 17.4483, lng: 78.3915 },
  { name: "Velagapudi University Zone, Vijayawada", lat: 16.5167, lng: 80.5167 },
  { name: "Koramangala College Street, Bengaluru", lat: 12.9352, lng: 77.6245 },
  { name: "Noida Sector 62 Education Hub, NCR", lat: 28.6280, lng: 77.3649 },
  { name: "Kalyan Student District, Mumbai", lat: 19.2403, lng: 73.1305 }
];

interface Props {
  currentLocation: UserLocation;
  onLocationChange: (loc: UserLocation) => void;
  compact?: boolean;
}

export default function LocationSelectorBar({ currentLocation, onLocationChange, compact = false }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);

  const handleDetectGPS = () => {
    setIsDetecting(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsDetecting(false);
          const detectedLoc: UserLocation = {
            name: `Detected GPS Location (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            isCustomGPS: true
          };
          onLocationChange(detectedLoc);
          setIsOpen(false);
        },
        (error) => {
          setIsDetecting(false);
          // Fallback to first location
          alert("Geolocation permission denied or unavailable. Set to default Campus Hub.");
          onLocationChange(CAMPUS_LOCATIONS[0]);
          setIsOpen(false);
        },
        { timeout: 8000 }
      );
    } else {
      setIsDetecting(false);
      alert("Browser Geolocation API is not supported in this browser.");
    }
  };

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-bold text-emerald-300 shadow-sm transition-all hover:bg-emerald-900/60 hover:border-emerald-400 cursor-pointer ${
          compact ? "text-[11px] py-1 px-2.5" : ""
        }`}
        title="Click to detect or change current location"
      >
        <MapPin size={14} className="text-emerald-400 animate-pulse shrink-0" />
        <span className="max-w-[180px] sm:max-w-[240px] truncate">
          {currentLocation.name}
        </span>
        <ChevronDown size={12} className="text-emerald-400/70 shrink-0" />
      </button>

      {isOpen && (
        <>
          {/* Overlay to close */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

          <div className="absolute right-0 sm:left-0 z-50 mt-2 w-72 sm:w-80 rounded-2xl bg-slate-900 border border-slate-700/80 p-3 shadow-2xl text-slate-100 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 px-1">
              <span className="text-xs font-extrabold uppercase tracking-wider font-mono text-emerald-400 flex items-center gap-1.5">
                <Compass size={13} /> Location Detection API
              </span>
              <span className="text-[10px] text-slate-400">GPS Enabled</span>
            </div>

            <button
              onClick={handleDetectGPS}
              disabled={isDetecting}
              className="w-full bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Navigation size={14} className={isDetecting ? "animate-spin" : ""} />
              <span>{isDetecting ? "Detecting Live GPS..." : "Auto-Detect My GPS Location"}</span>
            </button>

            <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider pt-1 px-1">
              Select Campus Hub Manually
            </div>

            <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
              {CAMPUS_LOCATIONS.map((loc, idx) => {
                const isSelected = loc.name === currentLocation.name;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onLocationChange(loc);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left text-xs p-2 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30"
                        : "hover:bg-slate-800 text-slate-300"
                    }`}
                  >
                    <span className="truncate pr-2">{loc.name}</span>
                    {isSelected && <Check size={14} className="text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
