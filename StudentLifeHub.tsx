import React, { useState } from "react";
import { INITIAL_ACCOMMODATIONS, INITIAL_FOOD_SPOTS, INITIAL_SERVICES } from "../data/mockData";
import { Home, Utensils, Scissors, Dumbbell, ShieldCheck, Phone, Check, MapPin, DollarSign } from "lucide-react";

export default function StudentLifeHub() {
  const [activeCategory, setActiveCategory] = useState<'stay' | 'food' | 'services' | 'fitness'>('stay');

  // STAY STATES
  const [stayFilter, setStayFilter] = useState("All");
  const [requestedStayContactId, setRequestedStayContactId] = useState<string | null>(null);

  // FOOD STATES
  const [foodVegFilter, setFoodVegFilter] = useState(false);
  const [bookedMessId, setBookedMessId] = useState<string | null>(null);

  // MOCK FITNESS DATA
  const fitnessSpots = [
    { name: "Gold's College Fitness Gym", type: "Gym", price: "₹800 / month", rating: 4.8, distance: "450m from Gate", offer: "Free protein-shaker bottle with quarterly membership!" },
    { name: "Serene Prana Yoga Studio", type: "Yoga", price: "₹600 / month", rating: 4.9, distance: "1.1 km away", offer: "Free trial session this Saturday morning." },
    { name: "Olympic Blue Swimming Pool", type: "Swimming", price: "₹1,200 / month", rating: 4.6, distance: "Inside Campus Gymkhana", offer: "Student discount: No registration fee" }
  ];

  // Accommodations filtering
  const filteredStays = INITIAL_ACCOMMODATIONS.filter(s => stayFilter === "All" ? true : s.type === stayFilter);

  // Food filtering
  const filteredFood = INITIAL_FOOD_SPOTS.filter(f => foodVegFilter ? f.vegOnly : true);

  return (
    <div className="space-y-6">
      {/* Category selector */}
      <div className="flex gap-2 border-b border-gray-100 overflow-x-auto pb-1.5">
        <button
          onClick={() => setActiveCategory('stay')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all flex items-center gap-1.5 ${
            activeCategory === 'stay' 
              ? "bg-indigo-600 text-white" 
              : "text-gray-500 hover:bg-slate-50 hover:text-gray-900"
          }`}
        >
          <Home size={16} /> Student Accommodations
        </button>
        <button
          onClick={() => setActiveCategory('food')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all flex items-center gap-1.5 ${
            activeCategory === 'food' 
              ? "bg-indigo-600 text-white" 
              : "text-gray-500 hover:bg-slate-50 hover:text-gray-900"
          }`}
        >
          <Utensils size={16} /> Food & Mess Facilities
        </button>
        <button
          onClick={() => setActiveCategory('services')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all flex items-center gap-1.5 ${
            activeCategory === 'services' 
              ? "bg-indigo-600 text-white" 
              : "text-gray-500 hover:bg-slate-50 hover:text-gray-900"
          }`}
        >
          <Scissors size={16} /> Laundry & Campus Services
        </button>
        <button
          onClick={() => setActiveCategory('fitness')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all flex items-center gap-1.5 ${
            activeCategory === 'fitness' 
              ? "bg-indigo-600 text-white" 
              : "text-gray-500 hover:bg-slate-50 hover:text-gray-900"
          }`}
        >
          <Dumbbell size={16} /> Sports & Fitness Gyms
        </button>
      </div>

      {/* STAY DIVISION */}
      {activeCategory === 'stay' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-base font-bold text-gray-800">Student PGs, Hostels & Room Rentals</h3>
              <p className="text-xs text-gray-500">Find safe, student-friendly environments with verified safety ratings</p>
            </div>
            <div className="flex gap-1 bg-slate-50 p-1 rounded-lg">
              {["All", "PG", "Hostel", "Shared Room"].map(t => (
                <button
                  key={t}
                  onClick={() => setStayFilter(t)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    stayFilter === t ? "bg-white text-indigo-700 shadow-2xs" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredStays.map(stay => (
              <div key={stay.id} className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden flex flex-col justify-between">
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-indigo-50 text-indigo-700 font-bold font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full">
                      {stay.type}
                    </span>
                    <span className="text-sm font-extrabold text-indigo-900">{stay.rent}</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-extrabold text-gray-800 text-base flex items-center gap-1.5">
                      {stay.name}
                      {stay.verified && (
                        <span className="text-green-600 bg-green-50 text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5" title="Owner Identity Verified">
                          <ShieldCheck size={12} /> VERIFIED
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin size={12} className="text-indigo-500" /> {stay.distance}
                    </p>
                  </div>

                  {/* Safety & Rating Metrics */}
                  <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-gray-100 text-xs">
                    <div>
                      <span className="text-gray-400 font-medium">User Rating</span>
                      <p className="font-bold text-gray-800 mt-0.5">⭐ {stay.rating} / 5</p>
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium">Safety Rating</span>
                      <p className="font-bold text-green-700 mt-0.5">🛡️ {stay.safetyRating} / 5</p>
                    </div>
                  </div>

                  {/* Review quotes */}
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-gray-400">Student Reviews</span>
                    <p className="text-xs text-gray-600 italic bg-slate-50/50 p-2.5 rounded-lg border border-dashed border-gray-200">
                      "{stay.reviews[0]}"
                    </p>
                  </div>
                </div>

                {/* Contact Drawer bar */}
                <div className="bg-slate-50 border-t border-gray-100 p-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium">Room layout: AC/Non-AC shared beds</span>
                  {requestedStayContactId === stay.id ? (
                    <a
                      href={`tel:${stay.contact}`}
                      className="bg-green-600 text-white font-bold px-4 py-1.5 rounded-xl text-xs flex items-center gap-1"
                    >
                      <Phone size={12} /> {stay.contact}
                    </a>
                  ) : (
                    <button
                      onClick={() => setRequestedStayContactId(stay.id)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-1.5 rounded-xl text-xs transition-all shadow-2xs"
                    >
                      Call Owner
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FOOD DIVISION */}
      {activeCategory === 'food' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-base font-bold text-gray-800">Student-Friendly Food & Mess Outlets</h3>
              <p className="text-xs text-gray-500">Uncover huge student discounts, tiffin rates, and quality home foods nearby</p>
            </div>
            <label className="flex items-center gap-2 cursor-pointer bg-slate-50 p-2.5 rounded-xl border border-gray-100">
              <input
                type="checkbox"
                checked={foodVegFilter}
                onChange={e => setFoodVegFilter(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-xs font-semibold text-green-700">🟢 Pure Vegetarian Only</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFood.map(food => (
              <div key={food.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-gray-800 text-base flex items-center gap-1.5">
                      {food.name}
                      <span className={`w-2.5 h-2.5 rounded-full ${food.vegOnly ? 'bg-green-500' : 'bg-red-500'}`} title={food.vegOnly ? "Veg" : "Non-Veg available"} />
                    </h4>
                    <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-bold">{food.type}</span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                    <span>⭐ {food.rating} Rating</span>
                    <span>📍 {food.distance}</span>
                    <span>💰 Average Meal: <strong>{food.costPerMeal}</strong></span>
                  </div>

                  <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium">
                    🎁 <strong>Discount offer:</strong> {food.studentDiscount}
                  </div>
                </div>

                <div className="border-t border-gray-50 pt-3 mt-2 text-right">
                  {bookedMessId === food.id ? (
                    <span className="text-green-600 bg-green-50 text-xs font-bold px-3 py-1 rounded-md inline-block">
                      ✓ Mess Card Reserved! Show ID at counter.
                    </span>
                  ) : (
                    <button
                      onClick={() => setBookedMessId(food.id)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-1.5 rounded-xl text-xs transition-colors"
                    >
                      Book Discount Mess Card
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SERVICES DIVISION */}
      {activeCategory === 'services' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INITIAL_SERVICES.map(srv => (
            <div key={srv.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-bold">
                  {srv.category}
                </span>
                <h4 className="font-extrabold text-gray-800 text-sm sm:text-base">{srv.name}</h4>
                <p className="text-xs text-gray-500">📍 {srv.location}</p>
                <p className="text-xs text-indigo-600 font-semibold mt-1">🏷️ Rate: {srv.pricing}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl text-center border border-gray-100 shrink-0">
                <span className="text-amber-500 text-sm">⭐</span>
                <p className="font-extrabold text-xs text-gray-800 mt-0.5">{srv.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FITNESS DIVISION */}
      {activeCategory === 'fitness' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fitnessSpots.map((fit, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-bold font-mono uppercase">{fit.type}</span>
                <h4 className="font-bold text-gray-800 text-sm sm:text-base leading-snug">{fit.name}</h4>
                <p className="text-xs text-gray-500">📍 {fit.distance}</p>
                <p className="text-xs text-green-700 font-semibold">💰 Rates: {fit.price}</p>
                <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-gray-100">
                  {fit.offer}
                </p>
              </div>
              <div className="text-xs text-right mt-2 font-mono text-gray-400">
                ⭐ {fit.rating} Rating
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
