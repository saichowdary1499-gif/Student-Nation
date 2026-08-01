import React, { useState } from "react";
import { 
  Users, 
  Code, 
  Cpu, 
  Sparkles, 
  Globe, 
  Lightbulb, 
  Heart, 
  Shield, 
  Trees, 
  Music, 
  Camera, 
  Palette, 
  BookOpen, 
  MessageSquare, 
  Trophy, 
  Calendar, 
  CheckCircle2, 
  Search, 
  Filter, 
  UserCheck, 
  ExternalLink,
  ChevronRight,
  Flame,
  Award
} from "lucide-react";

export interface Club {
  id: string;
  name: string;
  category: "Technical" | "Social" | "Cultural" | "Sports";
  icon: string;
  image: string;
  description: string;
  facultyCoordinator: string;
  studentLeads: string;
  membersCount: number;
  upcomingEvents: {
    title: string;
    date: string;
    venue: string;
  }[];
}

const CLUBS_DATA: Club[] = [
  // Technical Clubs
  {
    id: "coding-club",
    name: "Coding Club",
    category: "Technical",
    icon: "💻",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
    description: "Hub for algorithms, competitive programming, web dev, open-source hackathons, and LeetCode sprints.",
    facultyCoordinator: "Dr. K. V. Rama Rao (CSE Dept)",
    studentLeads: "Rahul Verma (4th Yr) & Priya Sharma (3th Yr)",
    membersCount: 420,
    upcomingEvents: [
      { title: "24-Hour CodeSprint Hackathon", date: "Oct 28, 2026 • 09:00 AM", venue: "Lab 4, Tech Block" },
      { title: "DSA Bootcamp: Dynamic Programming", date: "Nov 02, 2026 • 04:00 PM", venue: "Seminar Hall B" }
    ]
  },
  {
    id: "robotics-club",
    name: "Robotics & Automation Club",
    category: "Technical",
    icon: "🤖",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    description: "Design autonomous bots, microcontrollers, IoT devices, line-followers, and battlebots for national fests.",
    facultyCoordinator: "Prof. S. N. Murthy (ECE Dept)",
    studentLeads: "Arjun Reddy & Sneha Patel",
    membersCount: 280,
    upcomingEvents: [
      { title: "RoboWars 2026 Arena Qualifier", date: "Nov 05, 2026 • 10:00 AM", venue: "Central Indoor Stadium" },
      { title: "Arduino & ESP32 Hands-on Workshop", date: "Nov 12, 2026 • 02:00 PM", venue: "Robotics Innovation Lab" }
    ]
  },
  {
    id: "aiml-club",
    name: "AI & ML Club",
    category: "Technical",
    icon: "🧠",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=600&q=80",
    description: "Deep dive into PyTorch, Generative AI models, Computer Vision, and Kaggle competition strategy.",
    facultyCoordinator: "Dr. Anita Desai (AI Dept)",
    studentLeads: "Karthik Raja & Neha Gupta",
    membersCount: 350,
    upcomingEvents: [
      { title: "Generative AI Hackathon with Gemini API", date: "Nov 08, 2026 • 10:00 AM", venue: "Auditorium 2" },
      { title: "Neural Networks from Scratch", date: "Nov 15, 2026 • 03:00 PM", venue: "AI Center of Excellence" }
    ]
  },
  {
    id: "ieee-branch",
    name: "IEEE Student Branch",
    category: "Technical",
    icon: "⚡",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    description: "International engineering chapter offering research paper guidance, IEEE Xplore access, and global networking.",
    facultyCoordinator: "Dr. M. Srinivasan (IEEE Counselor)",
    studentLeads: "Vikram Joshi & Divya Nair",
    membersCount: 510,
    upcomingEvents: [
      { title: "IEEE International Tech Symposium", date: "Nov 20, 2026 • 09:30 AM", venue: "Main University Auditorium" }
    ]
  },
  {
    id: "csi-chapter",
    name: "CSI Student Chapter",
    category: "Technical",
    icon: "🌐",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80",
    description: "Computer Society of India student division organizing industry webinars, certification courses, and software expos.",
    facultyCoordinator: "Prof. R. L. Shastri",
    studentLeads: "Ananya Roy & Rohan Mehra",
    membersCount: 310,
    upcomingEvents: [
      { title: "Cloud Computing & AWS Architect Masterclass", date: "Nov 14, 2026 • 11:00 AM", venue: "CS Conference Room" }
    ]
  },
  {
    id: "iste-chapter",
    name: "ISTE Student Chapter",
    category: "Technical",
    icon: "📐",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
    description: "Indian Society for Technical Education empowering hands-on engineering, CAD design, and technical writing.",
    facultyCoordinator: "Dr. P. V. Ramana",
    studentLeads: "Siddharth Rao & Meera Menon",
    membersCount: 230,
    upcomingEvents: [
      { title: "3D CAD Modeling Challenge", date: "Nov 18, 2026 • 02:00 PM", venue: "CAD/CAM Lab" }
    ]
  },
  {
    id: "ecell",
    name: "Entrepreneurship Cell (E-Cell)",
    category: "Technical",
    icon: "🚀",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80",
    description: "Incubating student startups, pitch competitions, VC angel networking, and business model canvas mentorship.",
    facultyCoordinator: "Prof. Vikram Malhotra (E-Cell Head)",
    studentLeads: "Aakash Mehta & Tarun Chawla",
    membersCount: 390,
    upcomingEvents: [
      { title: "Campus Shark Tank: Pitch for ₹1 Lakh Seed Grant", date: "Nov 22, 2026 • 10:00 AM", venue: "Incubation Center" }
    ]
  },

  // Social Clubs
  {
    id: "nss-club",
    name: "National Service Scheme (NSS)",
    category: "Social",
    icon: "🎗️",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80",
    description: "Government-accredited community service unit: blood donation drives, village education camps, and environmental awareness.",
    facultyCoordinator: "Dr. B. R. Ambedkar (NSS Officer)",
    studentLeads: "Suresh Kumar & Kavita Devi",
    membersCount: 650,
    upcomingEvents: [
      { title: "Mega Campus Blood Donation Camp", date: "Oct 30, 2026 • 08:30 AM", venue: "Health Center Lawn" },
      { title: "Rural Village Literacy Drive", date: "Nov 06, 2026 • 07:00 AM", venue: "Adopted Village Rampur" }
    ]
  },
  {
    id: "ncc-unit",
    name: "National Cadet Corps (NCC)",
    category: "Social",
    icon: "🎖️",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&q=80",
    description: "Discipline, drill training, disaster response, adventure camps, and national defense service orientation.",
    facultyCoordinator: "Lt. Col. P. S. Thapa (ANO)",
    studentLeads: "Cadet Senior Under Officer Amit Singh",
    membersCount: 200,
    upcomingEvents: [
      { title: "Republic Day Parade Drill Selection", date: "Nov 03, 2026 • 06:00 AM", venue: "Parade Ground" }
    ]
  },
  {
    id: "red-cross",
    name: "Youth Red Cross",
    category: "Social",
    icon: "➕",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600&q=80",
    description: "First aid certification, emergency medical response, disaster relief training, and healthcare awareness.",
    facultyCoordinator: "Dr. Sunita Kapoor",
    studentLeads: "Manish Sharma & Swati Reddy",
    membersCount: 310,
    upcomingEvents: [
      { title: "Certified First Aid & CPR Masterclass", date: "Nov 10, 2026 • 10:00 AM", venue: "Medical Hall" }
    ]
  },
  {
    id: "environment-club",
    name: "Green Earth & Environment Club",
    category: "Social",
    icon: "🌱",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80",
    description: "Tree plantation drives, zero-plastic campus initiatives, solar energy audits, and e-waste recycling.",
    facultyCoordinator: "Dr. Ramesh Chandra (Env Science)",
    studentLeads: "Pooja Hegde & Chirag Shah",
    membersCount: 410,
    upcomingEvents: [
      { title: "Campus Cleanliness & Tree Plantation Drive", date: "Nov 07, 2026 • 07:30 AM", venue: "Botany Garden" }
    ]
  },

  // Cultural Clubs
  {
    id: "dance-club",
    name: "Footloose Dance Club",
    category: "Cultural",
    icon: "💃",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=80",
    description: "Classical, Western, Hip-Hop, Folk, and Bollywood dance teams representing the university at inter-college fests.",
    facultyCoordinator: "Prof. Swarna Latha",
    studentLeads: "Varun Kapoor & Natasha Paul",
    membersCount: 290,
    upcomingEvents: [
      { title: "Inter-Department Dance Battle", date: "Nov 11, 2026 • 05:00 PM", venue: "Open Air Theatre" }
    ]
  },
  {
    id: "music-club",
    name: "Harmonics Music Club",
    category: "Cultural",
    icon: "🎵",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
    description: "Campus rock band, Indian classical vocalists, instrumental jam sessions, and acoustic unplugged nights.",
    facultyCoordinator: "Prof. K. R. Shastri",
    studentLeads: "Aditya Roy & Simran Kaur",
    membersCount: 320,
    upcomingEvents: [
      { title: "Unplugged Acoustic Sunset Session", date: "Nov 04, 2026 • 05:30 PM", venue: "Amphitheatre Lawn" }
    ]
  },
  {
    id: "drama-club",
    name: "Nautanki Drama & Theatre Club",
    category: "Cultural",
    icon: "🎭",
    image: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=600&q=80",
    description: "Nukkad Natak (street plays), stage dramas, mime acts, scriptwriting, and theatrical performances.",
    facultyCoordinator: "Dr. Mahesh Elkunchwar",
    studentLeads: "Kabir Das & Ritu Saxena",
    membersCount: 210,
    upcomingEvents: [
      { title: "Street Play: Digital Well-being & Social Media", date: "Nov 09, 2026 • 01:00 PM", venue: "Central Canteen Plaza" }
    ]
  },
  {
    id: "photography-club",
    name: "Shutterbugs Photography Club",
    category: "Cultural",
    icon: "📸",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    description: "DSLR photo walks, photojournalism, Lightroom editing tutorials, and annual campus photo exhibitions.",
    facultyCoordinator: "Prof. A. K. Varma",
    studentLeads: "Siddharth Sen & Riya Verma",
    membersCount: 260,
    upcomingEvents: [
      { title: "Golden Hour Campus Photo Walk", date: "Nov 13, 2026 • 04:30 PM", venue: "University Clock Tower" }
    ]
  },
  {
    id: "finearts-club",
    name: "Fine Arts & Canvas Society",
    category: "Cultural",
    icon: "🎨",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
    description: "Painting, sketching, digital illustration, rangoli competitions, and wall mural projects.",
    facultyCoordinator: "Prof. Geeta Sen",
    studentLeads: "Nisha Patel & Akash Bose",
    membersCount: 190,
    upcomingEvents: [
      { title: "Live Canvas Mural Painting Competition", date: "Nov 16, 2026 • 10:00 AM", venue: "Arts Block Corridor" }
    ]
  },
  {
    id: "literary-debate-club",
    name: "Literary & Debate Society",
    category: "Cultural",
    icon: "🗣️",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80",
    description: "Parliamentary debates, Model UN (MUN), creative writing, slam poetry, and elocution contests.",
    facultyCoordinator: "Dr. S. Radhakrishnan (English Dept)",
    studentLeads: "Gaurav Malhotra & Sanjana Rao",
    membersCount: 340,
    upcomingEvents: [
      { title: "Annual Inter-University Parliamentary Debate", date: "Nov 19, 2026 • 09:00 AM", venue: "Senate Hall" }
    ]
  },

  // Sports Clubs
  {
    id: "cricket-club",
    name: "Cricket Club & SNPL",
    category: "Sports",
    icon: "🏏",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80",
    description: "University cricket team, net practice sessions, inter-hostel league (SNPL), and T20 tournaments.",
    facultyCoordinator: "Coach R. P. Singh (Sports Officer)",
    studentLeads: "Captain Yuvraj Sharma & Rohit Varma",
    membersCount: 480,
    upcomingEvents: [
      { title: "SNPL T20 League: Hostel 4 vs Hostel 9", date: "Oct 29, 2026 • 04:00 PM", venue: "Main Cricket Stadium" }
    ]
  },
  {
    id: "football-club",
    name: "Football Club (Red Strikers)",
    category: "Sports",
    icon: "⚽",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80",
    description: "7-a-side and 11-a-side university football squad, futsal cups, and fitness drills.",
    facultyCoordinator: "Coach Thomas Kurien",
    studentLeads: "Daniel D'Souza & Sameer Khan",
    membersCount: 410,
    upcomingEvents: [
      { title: "Chancellor's Football Cup Quarter-Finals", date: "Nov 01, 2026 • 03:30 PM", venue: "Turf Ground A" }
    ]
  },
  {
    id: "volleyball-club",
    name: "Volleyball & Spike Club",
    category: "Sports",
    icon: "🏐",
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&q=80",
    description: "Smash sessions, beach volleyball events, and state championship preparation.",
    facultyCoordinator: "Prof. K. B. Naik",
    studentLeads: "Bhanu Prakash & Swetha Mohan",
    membersCount: 220,
    upcomingEvents: [
      { title: "Inter-Branch Volleyball Night League", date: "Nov 05, 2026 • 06:00 PM", venue: "Floodlight Court 2" }
    ]
  },
  {
    id: "basketball-club",
    name: "Hoopers Basketball Club",
    category: "Sports",
    icon: "🏀",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80",
    description: "3v3 streetball tournaments, full court university league, and dunk showcases.",
    facultyCoordinator: "Coach S. Anthony",
    studentLeads: "Kevin Peter & Rahul Nair",
    membersCount: 270,
    upcomingEvents: [
      { title: "3v3 Streetball Showdown", date: "Nov 10, 2026 • 05:00 PM", venue: "Indoor Basketball Complex" }
    ]
  },
  {
    id: "badminton-club",
    name: "Smashers Badminton Club",
    category: "Sports",
    icon: "🏸",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80",
    description: "Singles & doubles badminton ladder, indoor wooden court training, and inter-college tournaments.",
    facultyCoordinator: "Prof. V. L. Narayana",
    studentLeads: "Pranav Anand & Deepika S.",
    membersCount: 380,
    upcomingEvents: [
      { title: "Annual Shuttle Masters Singles Championship", date: "Nov 14, 2026 • 09:00 AM", venue: "Indoor Sports Complex" }
    ]
  },
  {
    id: "athletics-chess-tt",
    name: "Chess, TT & Athletics Club",
    category: "Sports",
    icon: "♟️",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600&q=80",
    description: "FIDE rated chess blitz, table tennis singles ladder, and track & field sprint events.",
    facultyCoordinator: "Dr. Anand Kumar (Chess Master)",
    studentLeads: "Grandmaster Aspirant Nihal S. & Anika V.",
    membersCount: 310,
    upcomingEvents: [
      { title: "Rapid Chess Blitz Tournament (10+0)", date: "Nov 17, 2026 • 02:00 PM", venue: "Student Activity Center" }
    ]
  }
];

export default function StudentClubsHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [joinedClubIds, setJoinedClubIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("sn_joined_clubs");
    return saved ? JSON.parse(saved) : ["coding-club", "nss-club"];
  });
  const [toastMsg, setToastMsg] = useState("");

  const handleToggleJoin = (club: Club) => {
    let updated: string[];
    if (joinedClubIds.includes(club.id)) {
      updated = joinedClubIds.filter(id => id !== club.id);
      setToastMsg(`You have left ${club.name}.`);
    } else {
      updated = [...joinedClubIds, club.id];
      setToastMsg(`🎉 Welcome to ${club.name}! +50 XP Added to your profile.`);
    }
    setJoinedClubIds(updated);
    localStorage.setItem("sn_joined_clubs", JSON.stringify(updated));
    setTimeout(() => setToastMsg(""), 4000);
  };

  const filteredClubs = CLUBS_DATA.filter(club => {
    const matchesCat = selectedCategory === "All" ? true : club.category === selectedCategory;
    const matchesSearch = club.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          club.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          club.facultyCoordinator.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in text-slate-800 dark:text-slate-100">
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-blue-500/30 flex items-center gap-3 animate-bounce">
          <Sparkles className="text-amber-400 shrink-0" size={18} />
          <span className="text-xs font-bold">{toastMsg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-mono font-bold">
            <Users size={14} />
            <span>STUDENT CLUBS & CO-CURRICULAR ACTIVITIES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
            Explore Campus Clubs & Student Societies
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Join technical chapters, social service groups, cultural art societies, and sports clubs. Network with peers, attend weekend workshops, and earn XP badges.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono">
            <div className="bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800 text-emerald-400 font-bold flex items-center gap-2">
              <CheckCircle2 size={14} />
              <span>Joined Clubs: {joinedClubIds.length}</span>
            </div>
            <div className="bg-slate-900/80 px-3.5 py-1.5 rounded-xl border border-slate-800 text-blue-400 font-bold flex items-center gap-2">
              <Award size={14} />
              <span>Total Recognized Clubs: {CLUBS_DATA.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white dark:bg-[#111827] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {["All", "Technical", "Social", "Cultural", "Sports"].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {cat === "All" && "🌐 All Clubs"}
              {cat === "Technical" && "💻 Technical"}
              {cat === "Social" && "🎗️ Social & NSS"}
              {cat === "Cultural" && "🎭 Cultural & Arts"}
              {cat === "Sports" && "⚽ Sports & Games"}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search clubs, lead, or coordinator..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClubs.map(club => {
          const isJoined = joinedClubIds.includes(club.id);

          return (
            <div 
              key={club.id}
              className={`bg-white dark:bg-[#111827] rounded-2xl border transition-all hover:shadow-xl duration-300 overflow-hidden flex flex-col justify-between ${
                isJoined 
                  ? "border-emerald-500/50 dark:border-emerald-500/40 ring-1 ring-emerald-500/20" 
                  : "border-slate-200 dark:border-slate-800 hover:border-blue-500/40"
              }`}
            >
              {/* Image Banner Header */}
              <div className="relative h-44 overflow-hidden group">
                <img 
                  src={club.image} 
                  alt={club.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                
                {/* Category Badge & Icon */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="text-2xl drop-shadow-md bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/60">
                    {club.icon}
                  </span>
                  <span className={`text-[10px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-full border shadow-sm ${
                    club.category === "Technical" ? "bg-blue-500/20 border-blue-400/40 text-blue-300" :
                    club.category === "Social" ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300" :
                    club.category === "Cultural" ? "bg-purple-500/20 border-purple-400/40 text-purple-300" :
                    "bg-amber-500/20 border-amber-400/40 text-amber-300"
                  }`}>
                    {club.category}
                  </span>
                </div>

                {/* Joined Badge */}
                {isJoined && (
                  <div className="absolute top-3 right-3 bg-emerald-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <CheckCircle2 size={12} />
                    <span>Active Member</span>
                  </div>
                )}

                {/* Title overlay */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-lg font-black text-white tracking-tight drop-shadow-sm">
                    {club.name}
                  </h3>
                  <p className="text-[11px] text-slate-300 font-mono">
                    👥 {club.membersCount} Active Student Members
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {club.description}
                  </p>

                  <div className="bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] space-y-1">
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">
                      🎓 <span className="text-slate-700 dark:text-slate-200">Faculty Coordinator:</span> {club.facultyCoordinator}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">
                      👑 <span className="text-slate-700 dark:text-slate-200">Student Leads:</span> {club.studentLeads}
                    </p>
                  </div>

                  {/* Upcoming Events */}
                  {club.upcomingEvents.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        <Calendar size={12} className="text-blue-500" />
                        <span>Upcoming Club Events</span>
                      </p>
                      {club.upcomingEvents.map((event, idx) => (
                        <div key={idx} className="bg-blue-50/50 dark:bg-blue-950/30 p-2.5 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs">
                          <p className="font-bold text-blue-900 dark:text-blue-300">{event.title}</p>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono">
                            <span>📅 {event.date}</span>
                            <span>📍 {event.venue}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Action Button */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => handleToggleJoin(club)}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                      isJoined 
                        ? "bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/50 text-slate-600 hover:text-red-500 dark:text-slate-300 border border-slate-200 dark:border-slate-700" 
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20"
                    }`}
                  >
                    {isJoined ? (
                      <>
                        <UserCheck size={14} className="text-emerald-500" />
                        <span>Member (Click to Leave)</span>
                      </>
                    ) : (
                      <>
                        <Users size={14} />
                        <span>Join {club.name} (+50 XP)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredClubs.length === 0 && (
        <div className="bg-white dark:bg-[#111827] rounded-2xl p-12 text-center space-y-3 border border-slate-200 dark:border-slate-800">
          <span className="text-4xl">🔍</span>
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">No student clubs matched your search.</h3>
          <p className="text-xs text-slate-500">Try searching for keywords like 'Coding', 'Dance', 'Cricket', or select another category.</p>
        </div>
      )}
    </div>
  );
}
