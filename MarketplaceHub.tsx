import React, { useState } from "react";
import { MarketplaceItem } from "../types";
import { Search, ShoppingBag, PlusCircle, User, Phone, MapPin, Tag, SlidersHorizontal, Filter, ShieldCheck, Heart, Trash2, Camera } from "lucide-react";

interface Props {
  unlockBadge: (badgeId: string) => void;
  userStats?: any;
  setUserStats?: React.Dispatch<React.SetStateAction<any>>;
}

// Map prepopulated items to actual high-quality product images
const PREPOPULATED_MARKETPLACE: (MarketplaceItem & { image: string })[] = [
  {
    id: "item-1",
    title: "Standard Textbook of Engineering Physics - 8th Edition",
    category: "Books",
    price: 250,
    condition: "Good",
    description: "Used during 1st year CSE. Has minor pencil annotations but all pages are completely readable. Author: Gaur & Gupta.",
    contact: "WhatsApp +91 99887 76655",
    sellerType: "Student",
    location: "Block-B Hostel, Room 104",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80"
  },
  {
    id: "item-2",
    title: "Casio Scientific Calculator fx-991EX ClassWiz",
    category: "Calculators",
    price: 850,
    condition: "Like New",
    description: "Original dual-power calculator, essential for engineering mathematics, matrices, and integrations. Solar battery working, pristine condition.",
    contact: "Call Suresh +91 88812 34567",
    sellerType: "Student",
    location: "Day Scholar, Near College Arch",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80"
  },
  {
    id: "item-3",
    title: "Unused White Premium Lab Coat (Size L)",
    category: "Lab Coats",
    price: 180,
    condition: "New",
    description: "Standard college lab coat. High quality thick cotton with double pockets. Never worn because of size mismatch.",
    contact: "WhatsApp +91 91223 34455",
    sellerType: "Student",
    location: "Hostel Block-D, Room 302",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&q=80"
  },
  {
    id: "item-4",
    title: "Arduino Complete Uno R3 Starter Kit with Sensors",
    category: "Electronics",
    price: 750,
    condition: "Very Good",
    description: "Great for IoT or micro-controller projects. Includes Uno R3 board, breadboard, LCD 1602, ultrasonic sensor, IR remote, and jumper wires.",
    contact: "WhatsApp Rahul +91 70112 99881",
    sellerType: "Student",
    location: "Block-C Hostel, Room 112",
    image: "https://images.unsplash.com/photo-1517055720413-77a13543dd1a?w=600&q=80"
  },
  {
    id: "item-5",
    title: "BTwin Riverside 100 Hybrid Campus Cycle",
    category: "Cycles",
    price: 4200,
    condition: "Very Good",
    description: "Fitted with front and back mudguards and a bottle holder. Tires and brakes in excellent condition. Selling because I graduated.",
    contact: "Call Amit +91 94412 11002",
    sellerType: "Alumni",
    location: "Main Campus Cycle Stand",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80"
  },
  {
    id: "item-6",
    title: "Raspberry Pi 4 Model B (4GB RAM) with Case",
    category: "Electronics",
    price: 3100,
    condition: "Like New",
    description: "Includes official red/white case, 32GB MicroSD card preloaded with Raspbian OS, and heat sinks pre-installed. Excellent for final-year projects.",
    contact: "WhatsApp Rohan +91 81234 56789",
    sellerType: "Student",
    location: "Hostel Block-A, Room 415",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80"
  },
  {
    id: "item-7",
    title: "Wooden Hostel Study Table Chair Set",
    category: "Hostel Furniture",
    price: 1200,
    condition: "Good",
    description: "Sturdy wooden table and cushioned back chair. Extremely comfortable for late-night exam preparations and project sessions.",
    contact: "Call Vicky +91 75691 23450",
    sellerType: "Student",
    location: "Off-campus PG Block, Lane 2",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80"
  },
  {
    id: "item-8",
    title: "HP LaserJet Pro Black & White Laser Printer",
    category: "Printers",
    price: 3500,
    condition: "Good",
    description: "Perfect for printing assignments, lab records, and lecture handouts at home or hostel. Cartridge is 60% full.",
    contact: "WhatsApp Divya +91 90001 22334",
    sellerType: "Student",
    location: "Room 208, Girls Hostel C",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&q=80"
  },
  {
    id: "item-9",
    title: "Medical Anatomy Study Flashcards & Bone Set Model",
    category: "Scientific Instruments",
    price: 1500,
    condition: "Very Good",
    description: "Includes complete colored anatomy labeling flashcards and a mini skeleton 3D medical model for bone-identification preparation.",
    contact: "Call Preeti +91 82998 12345",
    sellerType: "Student",
    location: "Medical Girls Campus, Hostel Block 1",
    image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=600&q=80"
  }
];

// Helper to provide attractive default category images if student doesn't upload one
const getCategoryImage = (category: string) => {
  switch (category) {
    case "Books": return "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80";
    case "Calculators": return "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80";
    case "Lab Coats": return "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&q=80";
    case "Cycles": return "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80";
    case "Electronics": return "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80";
    case "Hostel Furniture": return "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80";
    case "Printers": return "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&q=80";
    default: return "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80"; // standard campus scene
  }
};

const CATEGORIES = [
  "All",
  "Books",
  "Calculators",
  "Lab Coats",
  "Scientific Instruments",
  "Electronics",
  "Cycles",
  "Hostel Furniture",
  "Printers"
];

export default function MarketplaceHub({ unlockBadge, setUserStats }: Props) {
  const [items, setItems] = useState<(MarketplaceItem & { image: string })[]>(() => {
    const saved = localStorage.getItem("sn_thrift_items");
    return saved ? JSON.parse(saved) : PREPOPULATED_MARKETPLACE;
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("sn_wishlist_items");
    return saved ? JSON.parse(saved) : [];
  });

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [conditionFilter, setConditionFilter] = useState("All");
  const [collegeFilter, setCollegeFilter] = useState("");
  const [nearbyFilter, setNearbyFilter] = useState(false);
  const [sortBy, setSortBy] = useState("latest");
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  const [showSellForm, setShowSellForm] = useState(false);
  const [requestedContactId, setRequestedContactId] = useState<string | null>(null);

  // Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCat, setNewCat] = useState("Books");
  const [newPrice, setNewPrice] = useState("");
  const [newCondition, setNewCondition] = useState("Good");
  const [newDesc, setNewDesc] = useState("");
  const [newLoc, setNewLoc] = useState("");
  const [newContact, setNewContact] = useState("");
  const [newSellerType, setNewSellerType] = useState<"Student" | "Alumni">("Student");
  const [newImgUrl, setNewImgUrl] = useState("");

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(newPrice);
    if (!newTitle.trim() || isNaN(priceNum) || !newContact.trim() || !newLoc.trim()) {
      alert("Please fill in all listing parameters!");
      return;
    }

    const newItem: (MarketplaceItem & { image: string }) = {
      id: `item-${Date.now()}`,
      title: newTitle,
      category: newCat,
      price: priceNum,
      condition: newCondition,
      description: newDesc || "No description provided.",
      contact: newContact,
      sellerType: newSellerType,
      location: newLoc,
      image: newImgUrl.trim() || getCategoryImage(newCat)
    };

    const updated = [newItem, ...items];
    setItems(updated);
    localStorage.setItem("sn_thrift_items", JSON.stringify(updated));
    unlockBadge("philanthropist");

    if (setUserStats) {
      setUserStats((s: any) => ({
        ...s,
        xp: s.xp + 80,
        coins: s.coins + 30
      }));
    }

    // Reset Form
    setNewTitle("");
    setNewPrice("");
    setNewDesc("");
    setNewLoc("");
    setNewContact("");
    setNewImgUrl("");
    setShowSellForm(false);
    alert("🎉 Your student listing has been successfully published to Student Nation! +80 XP gained.");
  };

  const handleBuySuccess = (id: string) => {
    setRequestedContactId(id);
    if (setUserStats) {
      setUserStats((s: any) => ({
        ...s,
        xp: s.xp + 10 // reward micro XP for contacting sellers
      }));
    }
  };

  const toggleWishlist = (id: string) => {
    let nextWishlist = [...wishlist];
    if (nextWishlist.includes(id)) {
      nextWishlist = nextWishlist.filter(wId => wId !== id);
    } else {
      nextWishlist.push(id);
    }
    setWishlist(nextWishlist);
    localStorage.setItem("sn_wishlist_items", JSON.stringify(nextWishlist));
  };

  const handleDeleteListing = (id: string) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      const updated = items.filter(item => item.id !== id);
      setItems(updated);
      localStorage.setItem("sn_thrift_items", JSON.stringify(updated));
    }
  };

  // Filter & Sort Logic
  const filteredItems = items.filter(item => {
    const matchesCat = activeCategory === "All" ? true : item.category === activeCategory;
    
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPrice = item.price <= maxPrice;
    
    const matchesCondition = conditionFilter === "All" ? true : item.condition === conditionFilter;
    
    const matchesCollege = collegeFilter === "" ? true : 
                           item.location.toLowerCase().includes(collegeFilter.toLowerCase()) ||
                           item.title.toLowerCase().includes(collegeFilter.toLowerCase());
    
    const matchesNearby = nearbyFilter ? (item.location.toLowerCase().includes("hostel") || item.location.toLowerCase().includes("room") || item.location.toLowerCase().includes("campus")) : true;

    const matchesWishlist = showWishlistOnly ? wishlist.includes(item.id) : true;

    return matchesCat && matchesSearch && matchesPrice && matchesCondition && matchesCollege && matchesNearby && matchesWishlist;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "low-high") {
      return a.price - b.price;
    } else if (sortBy === "high-low") {
      return b.price - a.price;
    } else {
      return b.id.localeCompare(a.id);
    }
  });

  return (
    <div className="space-y-6 animate-fade-in" id="thrift-marketplace">
      {/* Banner */}
      <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md font-mono font-bold uppercase tracking-wider">
            CAMPUS SHARING
          </span>
          <h2 className="text-xl font-black">Thrift & Second-Hand Student Marketplace</h2>
          <p className="text-xs text-gray-400">
            Buy, sell, or exchange textbooks, lab gear, bikes, and study kits with other peer students. Protect the environment and your wallet!
          </p>
        </div>
        <button
          onClick={() => setShowSellForm(!showSellForm)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-5 py-3 rounded-2xl text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
        >
          <PlusCircle size={14} /> Sell an Item
        </button>
      </div>

      {/* Seller Form Modal */}
      {showSellForm && (
        <div className="max-w-xl mx-auto bg-white p-6 rounded-3xl border border-gray-100 shadow-md space-y-4 animate-fade-in">
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <h3 className="font-extrabold text-gray-800 text-sm uppercase tracking-wide font-mono">List Second-Hand Item</h3>
            <button onClick={() => setShowSellForm(false)} className="text-gray-400 hover:text-gray-600 text-xs font-bold">Close</button>
          </div>
          <form onSubmit={handleCreateListing} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Item Title</label>
              <input
                type="text"
                required
                placeholder="E.g., Casio fx-991ES Plus Scientific Calculator"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Category</label>
                <select
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs"
                  value={newCat}
                  onChange={e => setNewCat(e.target.value)}
                >
                  {CATEGORIES.filter(c => c !== "All").map((c, idx) => (
                    <option key={idx} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Price (₹)</label>
                <input
                  type="number"
                  required
                  placeholder="350"
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                  value={newPrice}
                  onChange={e => setNewPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Condition</label>
                <select
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs"
                  value={newCondition}
                  onChange={e => setNewCondition(e.target.value)}
                >
                  <option value="New">Brand New / Sealed</option>
                  <option value="Like New">Like New / Unused</option>
                  <option value="Very Good">Very Good / Lightly Used</option>
                  <option value="Good">Good / Standard wear</option>
                  <option value="Fair">Fair / Workable</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Seller Identity</label>
                <select
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs"
                  value={newSellerType}
                  onChange={e => setNewSellerType(e.target.value as any)}
                >
                  <option value="Student">Student (Current)</option>
                  <option value="Alumni">Alumni / Graduate</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Image URL (Optional)</label>
              <div className="relative mt-1.5">
                <Camera size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="url"
                  placeholder="Paste Unsplash or direct image URL (blank for category defaults)"
                  className="w-full pl-9 pr-3.5 py-2.5 border border-gray-200 rounded-xl bg-white"
                  value={newImgUrl}
                  onChange={e => setNewImgUrl(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Location / Hostel Block / Room No</label>
              <input
                type="text"
                required
                placeholder="E.g., Hostel Block-B, Room 204"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newLoc}
                onChange={e => setNewLoc(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Seller Contact (Mobile / Whatsapp / Email)</label>
              <input
                type="text"
                required
                placeholder="E.g., Whatsapp +91 99887 71234 or email"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newContact}
                onChange={e => setNewContact(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Short Specifications & Description</label>
              <textarea
                placeholder="List specifications, year of purchase, any defects or inclusions..."
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl h-16 resize-none bg-white"
                value={newDesc}
                onChange={e => setNewDesc(e.target.value)}
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowSellForm(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl transition-all shadow-xs cursor-pointer"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Advanced Filters Panel */}
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
        <div className="flex items-center gap-1.5 border-b border-gray-100 pb-2 text-xs font-bold text-gray-800">
          <SlidersHorizontal size={14} className="text-emerald-600" /> Advanced Campus Marketplace Filters
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
          {/* Search Query */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Search Products</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={13} />
              <input
                type="text"
                placeholder="Casio, HP, textbooks..."
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl bg-white text-xs"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Max Price Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide flex justify-between">
              <span>Max Price</span>
              <strong className="text-emerald-600">₹{maxPrice >= 10000 ? "Any" : maxPrice}</strong>
            </label>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              value={maxPrice}
              onChange={e => setMaxPrice(parseInt(e.target.value))}
            />
          </div>

          {/* Condition Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Condition</label>
            <select
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs"
              value={conditionFilter}
              onChange={e => setConditionFilter(e.target.value)}
            >
              <option value="All">All Conditions</option>
              <option value="New">Brand New</option>
              <option value="Like New">Like New</option>
              <option value="Very Good">Very Good</option>
              <option value="Good">Good / Well Kept</option>
              <option value="Fair">Fair / Workable</option>
            </select>
          </div>

          {/* College Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">College/Location</label>
            <input
              type="text"
              placeholder="Hostel, Room, Main Gate..."
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs"
              value={collegeFilter}
              onChange={e => setCollegeFilter(e.target.value)}
            />
          </div>

          {/* Nearby and Sorting */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Sort By</label>
            <select
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="latest">Latest Listings</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-50">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-600 cursor-pointer select-none">
              <input
                type="checkbox"
                id="nearby-check"
                checked={nearbyFilter}
                onChange={e => setNearbyFilter(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 border-gray-300 focus:ring-emerald-500"
              />
              📍 On-Campus/Hostel residents only
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-red-600 cursor-pointer select-none">
              <input
                type="checkbox"
                id="wishlist-check"
                checked={showWishlistOnly}
                onChange={e => setShowWishlistOnly(e.target.checked)}
                className="w-4 h-4 rounded text-red-600 border-gray-300 focus:ring-red-500"
              />
              ❤️ Show Wishlisted Only
            </label>
          </div>

          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">
            Showing {sortedItems.length} student items
          </span>
        </div>

        {/* Categories Tab Row */}
        <div className="flex gap-1.5 overflow-x-auto pb-1.5 border-t border-gray-50 pt-3">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 text-[11px] font-extrabold rounded-lg shrink-0 transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-slate-50 text-gray-500 hover:text-gray-900 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedItems.map(item => {
          const isWishlisted = wishlist.includes(item.id);
          const isCustomItem = item.id.startsWith("item-1") === false && 
                               item.id.startsWith("item-2") === false &&
                               item.id.startsWith("item-3") === false &&
                               item.id.startsWith("item-4") === false &&
                               item.id.startsWith("item-5") === false &&
                               item.id.startsWith("item-6") === false &&
                               item.id.startsWith("item-7") === false &&
                               item.id.startsWith("item-8") === false &&
                               item.id.startsWith("item-9") === false;

          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-100 shadow-2xs hover:shadow-xs hover:scale-[1.01] transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Image Container with Floating Labels */}
              <div className="relative h-48 w-full bg-slate-100">
                <img
                  src={item.image || undefined}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(item.id)}
                  className="absolute top-3.5 right-3.5 h-8 w-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-xs flex items-center justify-center text-red-500 transition-colors shadow-xs cursor-pointer"
                >
                  <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                </button>

                {/* Category Badge */}
                <span className="absolute top-3.5 left-3.5 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded-md">
                  {item.category}
                </span>

                {/* Condition Tag */}
                <span className="absolute bottom-3.5 left-3.5 bg-emerald-500/90 text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded-md shadow-xs">
                  {item.condition}
                </span>

                {/* Trash Delete button for user created listings */}
                {isCustomItem && (
                  <button
                    onClick={() => handleDeleteListing(item.id)}
                    className="absolute bottom-3.5 right-3.5 h-8 w-8 rounded-full bg-red-50/90 text-red-600 hover:bg-red-100 flex items-center justify-center shadow-xs cursor-pointer"
                    title="Delete your listing"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              {/* Product Body Information */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="font-extrabold text-gray-800 text-sm leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-semibold leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Detailed Spec box */}
                <div className="p-3 bg-slate-50/60 rounded-2xl border border-gray-100 space-y-1.5 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-emerald-500 shrink-0" />
                    <span className="font-medium truncate">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User size={12} className="text-emerald-500 shrink-0" />
                    <span className="font-medium">
                      Seller: <strong className="text-gray-700">{item.sellerType}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Price and Transaction Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-gray-50 bg-slate-50/30 flex items-center justify-between">
                <span className="text-base font-black text-gray-800 font-mono">₹{item.price}</span>
                {requestedContactId === item.id ? (
                  <div className="text-right">
                    <span className="text-[8px] font-bold block text-emerald-600 font-mono uppercase">CONTACT:</span>
                    <strong className="text-xs text-slate-800 font-mono block select-all bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-lg mt-0.5">
                      {item.contact}
                    </strong>
                  </div>
                ) : (
                  <button
                    onClick={() => handleBuySuccess(item.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4.5 py-2 rounded-xl text-xs flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
                  >
                    <ShoppingBag size={12} /> Contact Seller
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {sortedItems.length === 0 && (
          <div className="col-span-full bg-white text-center p-12 rounded-3xl border border-dashed border-gray-200">
            <span className="text-4xl">🛍️</span>
            <p className="text-gray-400 font-bold mt-2">No listings match these filters.</p>
            <p className="text-xs text-gray-500 mt-1">Try expanding the price range or resetting the category tabs.</p>
          </div>
        )}
      </div>
    </div>
  );
}
