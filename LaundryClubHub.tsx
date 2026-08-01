import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Shirt, 
  MapPin, 
  Star, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Sparkles, 
  DollarSign, 
  Calendar,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import { LaundryService, UserLocation } from "../types";
import LocationSelectorBar, { CAMPUS_LOCATIONS } from "./LocationSelectorBar";

const MOCK_LAUNDRY_SERVICES: LaundryService[] = [
  {
    id: "ls-1",
    name: "Express Campus Laundry & Dry Cleaners",
    address: "Opposite Hostel Block 3, Gachibowli Tech Campus",
    distanceKm: 0.4,
    rating: 4.8,
    reviewCount: 340,
    pricePerKg: 35,
    steamIronPricePerCloth: 10,
    expressDeliveryHours: 4,
    pickupAvailable: true,
    deliveryAvailable: true,
    phone: "+91 98765 11223",
    timings: "8:00 AM - 9:00 PM",
    popularPackages: [
      { name: "Regular Student Bundle (10 kg)", price: "₹300", items: "Wash + Fold + Doorstep Delivery" },
      { name: "Exam Week Express (5 kg)", price: "₹200", items: "4-Hour Express Wash & Steam Iron" }
    ]
  },
  {
    id: "ls-2",
    name: "CleanWave Eco Wash Club",
    address: "Near University South Gate, Madhapur",
    distanceKm: 1.1,
    rating: 4.6,
    reviewCount: 215,
    pricePerKg: 30,
    steamIronPricePerCloth: 8,
    expressDeliveryHours: 6,
    pickupAvailable: true,
    deliveryAvailable: true,
    phone: "+91 98765 44556",
    timings: "7:30 AM - 10:00 PM",
    popularPackages: [
      { name: "Weekly Hostel Saver (15 kg)", price: "₹420", items: "Wash + Disinfectant + Steam Iron" }
    ]
  },
  {
    id: "ls-3",
    name: "Fresh & Fold Self-Service Laundromat",
    address: "Main Road Market, Velagapudi",
    distanceKm: 1.8,
    rating: 4.5,
    reviewCount: 180,
    pricePerKg: 25,
    steamIronPricePerCloth: 7,
    expressDeliveryHours: 2,
    pickupAvailable: false,
    deliveryAvailable: false,
    phone: "+91 98765 77889",
    timings: "24/7 Open",
    popularPackages: [
      { name: "Self-Service Wash Machine Token", price: "₹80", items: "1 Load (7 kg) - 45 min Wash & Dry" }
    ]
  }
];

export default function LaundryClubHub() {
  const [currentLocation, setCurrentLocation] = useState<UserLocation>(CAMPUS_LOCATIONS[0]);
  const [selectedService, setSelectedService] = useState<LaundryService | null>(null);
  const [bookingClothWeight, setBookingClothWeight] = useState("5 kg");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("Today, 5:00 PM");
  const [steamIronChecked, setSteamIronChecked] = useState(true);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    alert(`🧺 Pickup Booked with ${selectedService.name}! Driver will arrive at your hostel for pickup at ${selectedTimeSlot}.`);
    setSelectedService(null);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="laundry-hub">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-teal-950 via-slate-900 to-cyan-950 p-6 sm:p-8 border border-teal-900/60 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-mono font-bold uppercase tracking-wider border border-teal-500/30">
              Campus Laundry & Dry Clean Club
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
              <Shirt className="text-teal-400" /> Laundry Services Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Compare prices, check doorstep pickup availability, and book express laundry & steam iron services near your hostel.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800">
            <span className="text-xs font-bold text-slate-400 font-mono">Current Location:</span>
            <LocationSelectorBar currentLocation={currentLocation} onLocationChange={setCurrentLocation} />
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_LAUNDRY_SERVICES.map(service => (
          <motion.div
            key={service.id}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800/80 shadow-xl flex flex-col justify-between hover:border-teal-500/50 transition-all group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                  <Star size={13} className="fill-amber-400" /> {service.rating} ({service.reviewCount})
                </span>
                <span className="text-xs font-mono font-bold text-teal-400">
                  {service.distanceKm} km away
                </span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-white group-hover:text-teal-400 transition-colors">
                  {service.name}
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin size={12} className="text-slate-500" /> {service.address}
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 text-[11px]">
                {service.pickupAvailable && (
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md flex items-center gap-1 font-bold">
                    <Truck size={12} /> Free Doorstep Pickup
                  </span>
                )}
                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock size={12} /> {service.expressDeliveryHours}-Hr Express
                </span>
              </div>

              {/* Price Details */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/80 space-y-1.5 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-400">Wash & Fold:</span>
                  <span className="text-teal-400">₹{service.pricePerKg} / kg</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span className="text-slate-400">Steam Iron:</span>
                  <span className="text-slate-200">₹{service.steamIronPricePerCloth} / piece</span>
                </div>
              </div>

              {/* Popular Packages */}
              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Popular Student Bundle</span>
                {service.popularPackages.map((pkg, idx) => (
                  <div key={idx} className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-200">{pkg.name}</p>
                      <p className="text-[10px] text-slate-400">{pkg.items}</p>
                    </div>
                    <span className="font-mono font-black text-emerald-400">{pkg.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-4 border-t border-slate-800">
              <button
                onClick={() => setSelectedService(service)}
                className="w-full bg-linear-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-teal-500/20 active:scale-95 cursor-pointer"
              >
                <span>Book Doorstep Pickup</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 max-w-md w-full text-slate-100 space-y-5 shadow-2xl relative"
          >
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-teal-400 uppercase">Schedule Pickup</span>
                <h3 className="text-lg font-black text-white">{selectedService.name}</h3>
                <p className="text-xs text-slate-400">{selectedService.phone}</p>
              </div>
              <button onClick={() => setSelectedService(null)} className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 cursor-pointer">
                ✕
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Approximate Clothes Weight</label>
                <select
                  value={bookingClothWeight}
                  onChange={e => setBookingClothWeight(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-teal-500"
                >
                  <option value="3 kg">Small Load (~3 kg) - ₹105</option>
                  <option value="5 kg">Medium Load (~5 kg) - ₹175</option>
                  <option value="10 kg">Large Student Bundle (~10 kg) - ₹300</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Preferred Pickup Time Slot</label>
                <select
                  value={selectedTimeSlot}
                  onChange={e => setSelectedTimeSlot(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-teal-500"
                >
                  <option value="Today, 5:00 PM">Today, 5:00 PM - 6:00 PM</option>
                  <option value="Today, 7:30 PM">Today, 7:30 PM - 8:30 PM</option>
                  <option value="Tomorrow, 8:00 AM">Tomorrow, 8:00 AM - 9:00 AM</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="steam-iron"
                  checked={steamIronChecked}
                  onChange={e => setSteamIronChecked(e.target.checked)}
                  className="rounded text-teal-500 focus:ring-0"
                />
                <label htmlFor="steam-iron" className="text-slate-300 font-semibold cursor-pointer">
                  Include Steam Ironing for formal shirts / pants (+₹10 / piece)
                </label>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-slate-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  <Truck size={14} />
                  <span>Confirm Pickup Booking</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
