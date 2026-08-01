import React, { useState } from "react";
import { 
  Calendar, MapPin, Building2, Search, Trophy, Laptop, Users, PlusCircle, 
  CheckCircle, Tag, Clock, Sparkles, Filter, Navigation, Compass, Globe
} from "lucide-react";

interface EventItem {
  id: string;
  title: string;
  category: "College Fest" | "Technical Fest" | "Hackathon" | "Coding Competition" | "Workshop" | "Seminar" | "Guest Lecture" | "Startup Event" | "Innovation Challenge" | "Scholarship Exam" | "Competitive Exam" | "Internship Drive" | "Placement Drive" | "Cultural Event" | "Sports Event";
  college: string;
  logo: string;
  city: "Hyderabad" | "Bengaluru" | "Chennai" | "Visakhapatnam" | "Delhi" | "Mumbai";
  date: string;
  dateType: "This Week" | "Next Week" | "This Month" | "Later";
  reward: string;
  description: string;
  registered: boolean;
  mapCoordinates: string;
  poster: string;
}

const CATEGORY_POSTERS: Record<EventItem["category"], string> = {
  "College Fest": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
  "Technical Fest": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=80",
  "Hackathon": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&auto=format&fit=crop&q=80",
  "Coding Competition": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=80",
  "Workshop": "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&auto=format&fit=crop&q=80",
  "Seminar": "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=500&auto=format&fit=crop&q=80",
  "Guest Lecture": "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=500&auto=format&fit=crop&q=80",
  "Startup Event": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=80",
  "Innovation Challenge": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=80",
  "Scholarship Exam": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=80",
  "Competitive Exam": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&auto=format&fit=crop&q=80",
  "Internship Drive": "https://images.unsplash.com/photo-1521791136368-1a46827d0505?w=500&auto=format&fit=crop&q=80",
  "Placement Drive": "https://images.unsplash.com/photo-1521791136368-1a46827d0505?w=500&auto=format&fit=crop&q=80",
  "Cultural Event": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&auto=format&fit=crop&q=80",
  "Sports Event": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&auto=format&fit=crop&q=80"
};

const INITIAL_EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "Anokha Mega Cultural Fest 2026",
    category: "Cultural Event",
    college: "Nation Institute of Technology",
    logo: "🏛️",
    city: "Hyderabad",
    date: "2026-07-06",
    dateType: "This Week",
    reward: "+100 XP & Special Certificate",
    description: "The biggest annual cultural carnival featuring live concerts, dance battles, battle of bands, and dynamic drama performances.",
    registered: false,
    mapCoordinates: "17.4334° N, 78.3489° E (Main Campus Stadium)",
    poster: CATEGORY_POSTERS["Cultural Event"]
  },
  {
    id: "evt-2",
    title: "National Smart Campus Hackathon",
    category: "Hackathon",
    college: "Indian College of Information Technology",
    logo: "💻",
    city: "Bengaluru",
    date: "2026-07-12",
    dateType: "Next Week",
    reward: "+300 XP & ₹50,000 Cash Prize",
    description: "A grueling 36-hour hackathon to build state-of-the-art campus automation, safety systems, and energy monitoring web prototypes.",
    registered: false,
    mapCoordinates: "12.9716° N, 77.5946° E (Block B Seminar Hall)",
    poster: CATEGORY_POSTERS["Hackathon"]
  },
  {
    id: "evt-3",
    title: "Algorithmic Speed Coding Cup",
    category: "Coding Competition",
    college: "Guntur Engineering University",
    logo: "⚡",
    city: "Visakhapatnam",
    date: "2026-07-18",
    dateType: "This Month",
    reward: "+150 XP & Gold Coding Medal",
    description: "Solve complex data structure challenges and competitive design problems within strict time limits. Supports C++, Java, and Python.",
    registered: false,
    mapCoordinates: "17.7041° N, 83.2977° E (CSE Lab 4)",
    poster: CATEGORY_POSTERS["Coding Competition"]
  },
  {
    id: "evt-4",
    title: "Generative AI & LLM Workshop",
    category: "Workshop",
    college: "Silicon Valley Academic Campus",
    logo: "🤖",
    city: "Bengaluru",
    date: "2026-07-05",
    dateType: "This Week",
    reward: "+120 XP & GitHub Code Pack",
    description: "Hands-on masterclass on building applications using Gemini API, fine-tuning neural embeddings, and building client-side RAG workflows.",
    registered: false,
    mapCoordinates: "12.9141° N, 77.6329° E (Tech Auditorium)",
    poster: CATEGORY_POSTERS["Workshop"]
  },
  {
    id: "evt-5",
    title: "Mega Core Placement & Internship Drive",
    category: "Placement Drive",
    college: "Metro Technological Institution",
    logo: "💼",
    city: "Chennai",
    date: "2026-07-25",
    dateType: "This Month",
    reward: "+200 XP & Direct Interview Shortlist",
    description: "On-campus internship and placement recruitment drive by top multinational semiconductor, VLSI, and cloud networking enterprises.",
    registered: false,
    mapCoordinates: "13.0827° N, 80.2707° E (Placement Cells)",
    poster: CATEGORY_POSTERS["Placement Drive"]
  },
  {
    id: "evt-6",
    title: "Startup Pitch & Innovation Challenge",
    category: "Startup Event",
    college: "Deccan Management Academy",
    logo: "🚀",
    city: "Hyderabad",
    date: "2026-07-09",
    dateType: "Next Week",
    reward: "+250 XP & Seed Funding upto ₹5 Lakhs",
    description: "Pitch your revolutionary student startup prototypes to a high-profile panel of angel investors and incubation coordinators.",
    registered: false,
    mapCoordinates: "17.3850° N, 78.4867° E (Incubation Hall)",
    poster: CATEGORY_POSTERS["Startup Event"]
  },
  {
    id: "evt-7",
    title: "Quantum Computing Guest Lecture",
    category: "Guest Lecture",
    college: "Amrit Science University",
    logo: "⚛️",
    city: "Mumbai",
    date: "2026-08-10",
    dateType: "Later",
    reward: "+80 XP & Completion Credits",
    description: "Distinguished guest lecture on quantum cryptography and topological qubits by eminent lead researchers from world-class labs.",
    registered: false,
    mapCoordinates: "19.0760° N, 72.8777° E (Newton Hall)",
    poster: CATEGORY_POSTERS["Guest Lecture"]
  },
  {
    id: "evt-8",
    title: "National Level Sports Meet & Football Cup",
    category: "Sports Event",
    college: "Visakha Athletic Club",
    logo: "⚽",
    city: "Visakhapatnam",
    date: "2026-07-29",
    dateType: "This Month",
    reward: "+180 XP & Rolling Football Trophy",
    description: "Inter-collegiate multi-sport athletic tournament featuring football, basketball, cricket, and lawn tennis tournaments.",
    registered: false,
    mapCoordinates: "17.6868° N, 83.2185° E (Athletics Arena)",
    poster: CATEGORY_POSTERS["Sports Event"]
  }
];

interface Props {
  userStats?: any;
  setUserStats?: React.Dispatch<React.SetStateAction<any>>;
}

export default function CollegeEventsHub({ userStats, setUserStats }: Props) {
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedCollege, setSelectedCollege] = useState<string>("All");

  // Create Event Form States
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<EventItem["category"]>("College Fest");
  const [newCollege, setNewCollege] = useState("");
  const [newCity, setNewCity] = useState<EventItem["city"]>("Hyderabad");
  const [newDate, setNewDate] = useState("");
  const [newReward, setNewReward] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCoords, setNewCoords] = useState("");

  const handleRegisterEvent = (id: string) => {
    const eventToRegister = events.find(evt => evt.id === id);
    if (!eventToRegister || eventToRegister.registered) return;

    if (setUserStats) {
      setUserStats((s: any) => ({
        ...s,
        xp: s.xp + 50,
        coins: s.coins + 20
      }));
    }

    setEvents(prev => prev.map(evt => {
      if (evt.id === id) {
        return { ...evt, registered: true };
      }
      return evt;
    }));
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCollege.trim() || !newDate) {
      alert("Please fill in the essential event parameters!");
      return;
    }

    const newEvt: EventItem = {
      id: `evt-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      college: newCollege,
      logo: "🎓",
      city: newCity,
      date: newDate,
      dateType: "This Month",
      reward: newReward || "+100 XP & Participation Credit",
      description: newDesc || "Join us for this high-yield student opportunity.",
      registered: false,
      mapCoordinates: newCoords || "17.3850° N, 78.4867° E (Main Campus)",
      poster: CATEGORY_POSTERS[newCategory] || "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80"
    };

    setEvents([newEvt, ...events]);
    setNewTitle("");
    setNewCollege("");
    setNewReward("");
    setNewDesc("");
    setNewCoords("");
    setShowAddForm(false);
    
    if (setUserStats) {
      setUserStats((s: any) => ({
        ...s,
        xp: s.xp + 100
      }));
    }
    alert("🎉 College event published successfully! +100 XP gained for contributing.");
  };

  const filteredEvents = events.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          evt.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          evt.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === "All" ? true : evt.city === selectedCity;
    const matchesDate = selectedDateFilter === "All" ? true : evt.dateType === selectedDateFilter;
    
    let matchesCategory = true;
    if (selectedCategory !== "All") {
      if (selectedCategory === "Drives") {
        matchesCategory = evt.category === "Placement Drive" || evt.category === "Internship Drive";
      } else {
        matchesCategory = evt.category === selectedCategory;
      }
    }
    
    const matchesCollege = selectedCollege === "All" ? true : evt.college.toLowerCase().includes(selectedCollege.toLowerCase());
    
    return matchesSearch && matchesCity && matchesDate && matchesCategory && matchesCollege;
  });

  const uniqueColleges = Array.from(new Set(events.map(e => e.college)));

  return (
    <div className="space-y-8 animate-fade-in text-gray-800" id="college-events-opportunities">
      
      {/* Top Glassmorphic Title Banner */}
      <div className="bg-slate-950 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10">
          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-md font-mono font-black uppercase tracking-wider border border-emerald-500/30">
            Campus Hub & Activities
          </span>
          <h2 className="text-2xl font-black">College Events & Opportunities</h2>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            Discover Hackathons, Technical Fests, Cultural Meets, Internships, Seminars, and Placement Drives across top universities. Enroll and attend to earn credentials, XP, and high-tier achievements.
          </p>
        </div>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-5 py-3 rounded-2xl text-xs flex items-center gap-2 transition-all shadow-md shadow-emerald-600/15 cursor-pointer shrink-0 z-10"
        >
          <PlusCircle size={15} /> Publish Campus Opportunity
        </button>
      </div>

      {/* Add Event Form Modal */}
      {showAddForm && (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-3xl border border-gray-100 shadow-md space-y-4 animate-fade-in">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h3 className="font-extrabold text-gray-800 text-sm uppercase tracking-wide font-mono">Publish Campus Event</h3>
            <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600 text-xs font-bold">Close</button>
          </div>
          <form onSubmit={handleCreateEvent} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Opportunity / Event Title</label>
              <input
                type="text"
                required
                placeholder="E.g., Inter-College Web3 Hackathon 2026"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Category</label>
              <select
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newCategory}
                onChange={e => setNewCategory(e.target.value as any)}
              >
                <option value="College Fest">College Fest</option>
                <option value="Technical Fest">Technical Fest</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Coding Competition">Coding Competition</option>
                <option value="Workshop">Workshop</option>
                <option value="Seminar">Seminar</option>
                <option value="Guest Lecture">Guest Lecture</option>
                <option value="Startup Event">Startup Event</option>
                <option value="Innovation Challenge">Innovation Challenge</option>
                <option value="Scholarship Exam">Scholarship Exam</option>
                <option value="Competitive Exam">Competitive Exam</option>
                <option value="Internship Drive">Internship Drive</option>
                <option value="Placement Drive">Placement Drive</option>
                <option value="Cultural Event">Cultural Event</option>
                <option value="Sports Event">Sports Event</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Host College / University</label>
              <input
                type="text"
                required
                placeholder="E.g., NIT Hyderabad"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newCollege}
                onChange={e => setNewCollege(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase">City Location</label>
              <select
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newCity}
                onChange={e => setNewCity(e.target.value as any)}
              >
                <option value="Hyderabad">Hyderabad</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Chennai">Chennai</option>
                <option value="Visakhapatnam">Visakhapatnam</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Event Date</label>
              <input
                type="date"
                required
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newDate}
                onChange={e => setNewDate(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Event Coordinates / Map Location</label>
              <input
                type="text"
                placeholder="E.g. 17.4334° N, 78.3489° E (Block B Seminar Hall)"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white font-mono"
                value={newCoords}
                onChange={e => setNewCoords(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Reward / Prize Pool</label>
              <input
                type="text"
                placeholder="E.g., ₹25,000 Cash Prize & direct interview vouchers"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white"
                value={newReward}
                onChange={e => setNewReward(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase">Short Description</label>
              <textarea
                placeholder="Describe key guidelines, dates, who can apply, other rules..."
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl h-20 resize-none bg-white"
                value={newDesc}
                onChange={e => setNewDesc(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2 flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl transition-all cursor-pointer"
              >
                Publish Opportunity
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Interactive Filters Panel */}
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Search Input */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Search Keywords</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search fests, hackathons, drives..."
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* City Selection */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Filter City</label>
            <select
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
            >
              <option value="All">All Cities</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Chennai">Chennai</option>
              <option value="Visakhapatnam">Visakhapatnam</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
            </select>
          </div>

          {/* Date Filter Selection */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Date Filter</label>
            <select
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
              value={selectedDateFilter}
              onChange={e => setSelectedDateFilter(e.target.value)}
            >
              <option value="All">All Timings</option>
              <option value="This Week">This Week</option>
              <option value="Next Week">Next Week</option>
              <option value="This Month">This Month</option>
            </select>
          </div>

          {/* College Dropdown Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Filter College</label>
            <select
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
              value={selectedCollege}
              onChange={e => setSelectedCollege(e.target.value)}
            >
              <option value="All">All Colleges</option>
              {uniqueColleges.map((col, idx) => (
                <option key={idx} value={col}>{col}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 border-t border-gray-50 pt-3">
          {["All", "College Fest", "Technical Fest", "Hackathon", "Coding Competition", "Workshop", "Drives", "Sports Event"].map(cat => {
            const displayLabel = cat === "Drives" ? "Placements & Internships" : cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  if (cat === "Drives") setSelectedCategory("Placement Drive");
                  else setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 text-[11px] font-extrabold rounded-lg shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat || (cat === "Drives" && selectedCategory === "Placement Drive")
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-50 text-gray-500 hover:text-gray-900 hover:bg-slate-100"
                }`}
              >
                {displayLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Listings Grid - HIGH INTERACTIVE VISUAL CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map(evt => (
          <div
            key={evt.id}
            className="bg-white rounded-3xl border border-gray-100 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
          >
            {/* Visual Header Image Poster */}
            <div className="h-44 w-full relative">
              <img 
                src={evt.poster || undefined} 
                alt={evt.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Category float badge */}
              <span className="absolute top-3.5 left-3.5 text-[9px] font-black font-mono uppercase bg-emerald-500 text-white px-2.5 py-1 rounded-md shadow-xs">
                {evt.category}
              </span>

              {/* Host university float logo badge */}
              <div className="absolute top-3.5 right-3.5 h-7 w-7 rounded-full bg-black/40 backdrop-blur-xs flex items-center justify-center text-sm" title={evt.college}>
                {evt.logo}
              </div>

              {/* Float location pin */}
              <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-white text-[10px] font-bold bg-black/30 backdrop-blur-xs px-2 py-0.5 rounded-sm">
                <MapPin size={11} className="text-emerald-400" /> {evt.city}
              </div>
            </div>

            {/* Event Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="font-extrabold text-gray-800 text-base leading-snug line-clamp-2">
                  {evt.title}
                </h3>
                <p className="text-xs text-gray-400 font-medium leading-relaxed line-clamp-3">
                  {evt.description}
                </p>
              </div>

              {/* Host college & coordinates */}
              <div className="space-y-2 p-3.5 bg-slate-50/50 rounded-2xl border border-gray-100 text-xs">
                <div className="flex items-center gap-2 font-medium text-gray-600">
                  <Building2 size={13} className="text-emerald-500 shrink-0" />
                  <span className="truncate font-semibold">{evt.college}</span>
                </div>
                
                <div className="flex items-center gap-2 font-medium text-gray-600">
                  <Calendar size={13} className="text-emerald-500 shrink-0" />
                  <span>{evt.date} • <strong className="text-emerald-600">{evt.dateType}</strong></span>
                </div>

                {/* Simulated Interactive Map Pin Coordinates */}
                <div className="flex items-center gap-2 font-medium text-gray-500 font-mono text-[10px] pt-1 border-t border-gray-100/60 mt-1">
                  <Navigation size={12} className="text-indigo-500 shrink-0" />
                  <span className="truncate">{evt.mapCoordinates}</span>
                </div>

                <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50/70 px-2 py-1 rounded-lg mt-2 text-[10px] font-extrabold border border-emerald-100">
                  <Trophy size={12} className="text-emerald-600 shrink-0" />
                  <span>Reward: {evt.reward}</span>
                </div>
              </div>

              {/* Register Call to Action */}
              <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                {evt.registered ? (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-extrabold font-mono bg-emerald-50 border border-emerald-100 px-3 py-2.5 rounded-xl w-full justify-center animate-bounce">
                    <CheckCircle size={14} className="text-emerald-600" /> Registered (+50 XP Claimed)
                  </div>
                ) : (
                  <button
                    onClick={() => handleRegisterEvent(evt.id)}
                    className="w-full bg-slate-900 hover:bg-black text-white font-extrabold py-2.5 rounded-xl text-xs transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <Clock size={13} /> Secure Event Pass
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredEvents.length === 0 && (
          <div className="col-span-full bg-white text-center p-12 rounded-3xl border border-dashed border-gray-200">
            <span className="text-4xl">📅</span>
            <p className="text-gray-400 font-bold mt-2">No opportunities match your selected filter parameters.</p>
            <p className="text-xs text-gray-500 mt-1">Try toggling different keywords or categories.</p>
          </div>
        )}
      </div>
    </div>
  );
}
