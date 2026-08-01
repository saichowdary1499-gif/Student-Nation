import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  GraduationCap, 
  Sparkles, 
  Compass, 
  Trophy, 
  Home as HomeIcon, 
  Activity, 
  MessageCircle, 
  ShoppingBag, 
  Award, 
  Heart, 
  ArrowRight, 
  Search, 
  Bell, 
  Flame, 
  Coins, 
  X,
  User,
  Users,
  CheckCircle2,
  Calendar,
  Plus,
  Clock,
  Timer,
  Mic,
  Briefcase,
  FileText,
  Shirt,
  Video
} from "lucide-react";
import { UserStats } from "../types";

interface Props {
  userStats: UserStats;
  onSelectCategory: (tabId: string) => void;
  theme: "dark" | "light";
}

export default function HomeDashboard({ userStats, onSelectCategory, theme }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeNotificationTab, setActiveNotificationTab] = useState<"all" | "academic" | "social">("all");
  const [showQuickActions, setShowQuickActions] = useState(false);

  // Notifications Mock Data
  const notifications = [
    {
      id: "n1",
      category: "academic",
      title: "Scholarship Deadline Approaching",
      desc: "National Merit Fellowship registrations close in 3 days. Apply now!",
      time: "2 hrs ago",
      read: false
    },
    {
      id: "n2",
      category: "social",
      title: "Thrift Item Sold",
      desc: "Your Scientific Calculator listing has received a new purchase inquiry.",
      time: "5 hrs ago",
      read: false
    },
    {
      id: "n3",
      category: "academic",
      title: "AI Quiz Champ Battle",
      desc: "Weekly quiz challenge is live in the Arena. Earn +200 Coins & XP!",
      time: "1 day ago",
      read: true
    },
    {
      id: "n4",
      category: "social",
      title: "SNPL Cricket Cup Update",
      desc: "Hostel 4 vs Hostel 9 cricket match is scheduled for tomorrow 4:00 PM.",
      time: "2 days ago",
      read: true
    }
  ];

  // Feature cards data definition
  const categories = useMemo(() => [
    {
      id: "dashboard",
      title: "Dashboard",
      icon: LayoutDashboard,
      desc: "Track semester attendance, GPA, smart timetables, and academic goals.",
      tag: "Academic Base",
      subItems: ["Attendance Predictor", "GPA Calculator", "Timetable Planner", "Goals & Tasks"],
      stats: "Active CGPA: 8.57",
      color: "from-blue-600 to-blue-400",
      glowColor: "rgba(37, 99, 235, 0.25)",
      bgHover: "hover:border-blue-500/40"
    },
    {
      id: "education",
      title: "Education Hub",
      icon: GraduationCap,
      desc: "Access verified notes, previous year question papers, and study materials.",
      tag: "Syllabus Hub",
      subItems: ["Semester Notes", "Previous Papers", "Practical Files", "Video Lectures"],
      stats: "12 Subjects",
      color: "from-blue-600 to-blue-400",
      glowColor: "rgba(37, 99, 235, 0.25)",
      bgHover: "hover:border-blue-500/40"
    },
    {
      id: "ai",
      title: "Gemini AI Hub",
      icon: Sparkles,
      desc: "Chat with Gemini AI, compile code across languages, or generate flashcards.",
      tag: "AI Assistant",
      subItems: ["Syllabus AI Chat", "Multi-Language Compiler", "Flashcard Maker", "Exam Prep Guide"],
      stats: "Gemini 1.5 Flash",
      color: "from-purple-600 to-violet-400",
      glowColor: "rgba(139, 92, 246, 0.3)",
      bgHover: "hover:border-purple-500/40",
      accent: true
    },
    {
      id: "career",
      title: "Career & Study Planner",
      icon: Compass,
      desc: "Build standard career roadmaps, track skills, and access placement guides.",
      tag: "Career Prep",
      subItems: ["Interactive Roadmaps", "Placement Guide", "Skill Progress Tracker", "Salary Predictions"],
      stats: "6 Career Paths",
      color: "from-purple-600 to-purple-400",
      glowColor: "rgba(124, 58, 237, 0.3)",
      bgHover: "hover:border-purple-500/40"
    },
    {
      id: "arena",
      title: "Student Arena (Play)",
      icon: Trophy,
      desc: "Participate in real-time quiz battles, play campus mini-games, and win coins.",
      tag: "Play & Earn",
      subItems: ["Live Quiz Battle", "Campus Memory Game", "Daily Word Connect", "XP Leaderboard"],
      stats: "Weekly Contest",
      color: "from-orange-600 to-orange-400",
      glowColor: "rgba(234, 88, 12, 0.3)",
      bgHover: "hover:border-orange-500/40"
    },
    {
      id: "life",
      title: "Student Life & PGs",
      icon: HomeIcon,
      desc: "Find vetted off-campus PGs, hostel rooms, roommate matches, or local dining spots.",
      tag: "Housing Hub",
      subItems: ["Vetted PGs & Hostels", "Roommate Finder", "Campus Food Spots", "Laundry & Services"],
      stats: "24 Nearby Spots",
      color: "from-teal-700 to-teal-400",
      glowColor: "rgba(15, 118, 110, 0.3)",
      bgHover: "hover:border-teal-500/40"
    },
    {
      id: "clubs",
      title: "Student Clubs & Activities",
      icon: Users,
      desc: "Join technical chapters, social NSS/NCC service units, cultural dance/music societies, and sports teams.",
      tag: "Campus Clubs",
      subItems: ["Coding & AI Clubs", "NSS & NCC Service", "Dance & Music Societies", "Sports Teams"],
      stats: "24 Active Clubs",
      color: "from-blue-600 to-indigo-500",
      glowColor: "rgba(59, 130, 246, 0.3)",
      bgHover: "hover:border-blue-500/40"
    },
    {
      id: "sports",
      title: "Sports Club & Fixtures",
      icon: Activity,
      desc: "Join sports clubs, keep track of tournament schedules, and check live league scores.",
      tag: "Campus Sports",
      subItems: ["Tournament Fixtures", "Team Registration", "Live Score Updates", "Active Club Chats"],
      stats: "3 Active Cups",
      color: "from-red-600 to-red-400",
      glowColor: "rgba(220, 38, 38, 0.3)",
      bgHover: "hover:border-red-500/40"
    },
    {
      id: "marketplace",
      title: "Thrift Marketplace",
      icon: ShoppingBag,
      desc: "Buy or sell second-hand textbooks, electronics, and room accessories securely.",
      tag: "Buy/Sell",
      subItems: ["Textbooks & Notes", "Engineering Calculators", "Hostel Accessories", "Bicycle Rentals"],
      stats: "48 Live Items",
      color: "from-emerald-600 to-emerald-400",
      glowColor: "rgba(5, 150, 105, 0.3)",
      bgHover: "hover:border-emerald-500/40"
    },
    {
      id: "parttime",
      title: "Part-time Opportunities & Gigs",
      icon: Briefcase,
      desc: "Earn stipends, build real experience, and work flexible hours with verified campus employers & startups.",
      tag: "Earn & Learn",
      subItems: ["Student Internships", "Tuition Gigs", "Campus Ambassadors", "Freelance Code"],
      stats: "Location GPS Enabled",
      color: "from-blue-600 to-indigo-500",
      glowColor: "rgba(37, 99, 235, 0.3)",
      bgHover: "hover:border-blue-500/40",
      badgeCount: 3
    },
    {
      id: "resume",
      title: "Resume Creation Hub",
      icon: FileText,
      desc: "Design ATS-friendly resumes, generate AI summary points, and download formatted PDFs instantly.",
      tag: "ATS Builder",
      subItems: ["ATS Templates", "AI Summary Generator", "PDF Export", "Version Control"],
      stats: "PDF Download Ready",
      color: "from-emerald-600 to-teal-400",
      glowColor: "rgba(5, 150, 105, 0.3)",
      bgHover: "hover:border-emerald-500/40",
      badgeCount: 1
    },
    {
      id: "laundry",
      title: "Laundry Club Services",
      icon: Shirt,
      desc: "Compare prices, check doorstep pickup availability, and book express laundry & steam iron near hostel.",
      tag: "Hostel Utility",
      subItems: ["Price/kg Comparison", "Free Doorstep Pickup", "Express Delivery", "Steam Ironing"],
      stats: "3 Nearby Services",
      color: "from-cyan-600 to-teal-500",
      glowColor: "rgba(6, 182, 212, 0.3)",
      bgHover: "hover:border-cyan-500/40"
    },
    {
      id: "videos",
      title: "Reference Videos Study Hub",
      icon: Video,
      desc: "Branch & Semester-wise YouTube lecture breakdown with instant AI concept explanations.",
      tag: "Video Vault",
      subItems: ["Semester Video Vault", "YouTube Integration", "AI Concept Explainer", "Watch Progress"],
      stats: "AI Explanations",
      color: "from-red-600 to-rose-400",
      glowColor: "rgba(225, 29, 72, 0.3)",
      bgHover: "hover:border-red-500/40",
      badgeCount: 2
    },
    {
      id: "challenges",
      title: "Quests & Challenges",
      icon: Trophy,
      desc: "Complete daily, weekly, and monthly campus quests to earn coins, unlock XP levels, and climb leaderboards.",
      tag: "Gamification",
      subItems: ["Daily Quests", "Weekly Mega Quiz", "Monthly Challenges", "XP & Coin Rewards"],
      stats: "+500 XP Rewards",
      color: "from-amber-600 to-orange-400",
      glowColor: "rgba(217, 119, 6, 0.3)",
      bgHover: "hover:border-amber-500/40",
      badgeCount: 2
    },
    {
      id: "feedback",
      title: "Feedback & Suggestions Hub",
      icon: MessageCircle,
      desc: "Submit feature requests, report bugs, rate campus services, or leave anonymous feedback.",
      tag: "Community Voice",
      subItems: ["Bug Reports", "Feature Requests", "UI Ratings", "Admin Status Tracker"],
      stats: "Admin Reviewed",
      color: "from-violet-600 to-fuchsia-400",
      glowColor: "rgba(124, 58, 237, 0.3)",
      bgHover: "hover:border-violet-500/40"
    },
    {
      id: "scholarships",
      title: "College Events & Opportunities",
      icon: Award,
      desc: "Register for state-level hackathons, tech fests, expert seminars, and career workshops.",
      tag: "Events Hub",
      subItems: ["College Fests", "Tech Hackathons", "Workshops", "Career Seminars"],
      stats: "15+ Active Events",
      color: "from-pink-600 to-pink-400",
      glowColor: "rgba(219, 39, 119, 0.3)",
      bgHover: "hover:border-pink-500/40"
    },
    {
      id: "wellness",
      title: "Wellness & Budgets",
      icon: Heart,
      desc: "Log daily expenses, analyze budgets, and take guided study-break meditations.",
      tag: "Self Care",
      subItems: ["Expense Tracker", "Study Break Guides", "Student Budgets", "Wellness Advice"],
      stats: "Active Streak",
      color: "from-indigo-600 to-indigo-400",
      glowColor: "rgba(79, 70, 229, 0.3)",
      bgHover: "hover:border-indigo-500/40"
    }
  ], []);

  // Filter categories based on search query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categories;
    const term = searchQuery.toLowerCase();
    return categories.filter(cat => 
      cat.title.toLowerCase().includes(term) ||
      cat.desc.toLowerCase().includes(term) ||
      cat.tag.toLowerCase().includes(term) ||
      cat.subItems.some(sub => sub.toLowerCase().includes(term))
    );
  }, [searchQuery, categories]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-8 animate-fade-in" id="homepage-dashboard">
      {/* Top Banner Hero & Greetings Block with 3D Cyber Styling */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D162B] via-[#090E1A] to-[#160B2E] text-white p-6 sm:p-8 shadow-[0_15px_40px_-15px_rgba(0,240,255,0.18)] border border-cyan-500/30">
        {/* Ambient glow effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/15 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.25)] flex items-center gap-1.5">
                <Sparkles size={12} className="text-cyan-300" /> Premium Student Member
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <span>Welcome back, Student</span>
              <span className="animate-bounce inline-block">👋</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl font-medium leading-relaxed">
              Your academic workspace is synced. Access your courses, ask Gemini AI, track daily budgets, or play quizzes to gain rewards.
            </p>

            {/* Quick Challenge Alert */}
            <div className="flex items-center gap-2 text-xs text-amber-300 font-mono mt-3 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20 w-fit">
              <Flame size={14} fill="currentColor" className="text-amber-400 animate-pulse" />
              <span>Streak Goal Active: Complete 1 mini-game or quiz to secure your 6-day streak!</span>
            </div>
          </div>

          {/* Quick Metrics & Badges */}
          <div className="flex flex-wrap gap-4 shrink-0 bg-[#0F172A]/90 backdrop-blur-md p-4 rounded-2xl border border-cyan-500/30 md:self-stretch items-center justify-between shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-2xl shadow-inner">
                  🎓
                </div>
                <div>
                  <p className="text-[10px] text-cyan-400 font-bold uppercase font-mono tracking-wider">Academic Profile</p>
                  <p className="text-xs font-bold text-white">B.Tech Engineering — Sem 4</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs font-mono font-bold pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase">Global Level</span>
                  <span className="text-emerald-400 text-sm">Level {userStats.level}</span>
                </div>
                <div className="h-6 w-px bg-slate-800"></div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase">XP Progress</span>
                  <span className="text-cyan-400 text-sm">{userStats.xp} XP</span>
                </div>
                <div className="h-6 w-px bg-slate-800"></div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase">Streak Duration</span>
                  <span className="text-rose-400 text-sm">5 Days left</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =============================================
          ORBITAL CIRCLE CARDS — Animated Stats Section
          ============================================= */}
      <div className="relative overflow-hidden rounded-3xl gradient-mesh-bg border border-slate-800/40 p-6 sm:p-8">
        {/* Decorative Orbital Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="orbital-ring orbital-ring-inner">
            <div className="orbital-dot" />
          </div>
          <div className="orbital-ring orbital-ring-outer" style={{ top: '-50px', left: '-50px' }} />
          <div className="orbital-ring orbital-ring-glow" style={{ top: '-25px', left: '-25px' }} />
        </div>

        <div className="relative z-10">
          {/* Section Header */}
          <div className="text-center mb-6">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[10px] uppercase tracking-[0.2em] font-mono font-bold text-cyan-400 mb-1"
            >
              ◈ Real-Time Performance Dashboard
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-lg sm:text-xl font-black text-white"
            >
              Your Academic Universe
            </motion.h2>
          </div>

          {/* Circle Cards Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6 place-items-center">
            {[
              { label: "GPA", value: String(userStats.gpa), icon: "📊", color: "from-cyan-500 to-blue-600", glowColor: "rgba(0, 240, 255, 0.3)" },
              { label: "Streak", value: "5d", icon: "🔥", color: "from-orange-500 to-red-500", glowColor: "rgba(234, 88, 12, 0.3)" },
              { label: "Courses", value: "12", icon: "📚", color: "from-emerald-500 to-teal-600", glowColor: "rgba(16, 185, 129, 0.3)" },
              { label: "Badges", value: String(userStats.badges.length), icon: "🏅", color: "from-amber-500 to-yellow-500", glowColor: "rgba(245, 158, 11, 0.3)" },
              { label: "Coins", value: String(userStats.coins), icon: "💰", color: "from-violet-500 to-purple-600", glowColor: "rgba(139, 92, 246, 0.3)" },
              { label: "Rank", value: "#4", icon: "🏆", color: "from-rose-500 to-pink-600", glowColor: "rgba(244, 63, 94, 0.3)" }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 300, damping: 20 }}
                className="circle-card-3d group"
                title={`${stat.label}: ${stat.value}`}
              >
                {/* Inner glow gradient */}
                <div
                  className={`absolute inset-0 rounded-full bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                />

                {/* Icon */}
                <span className="text-2xl mb-0.5 relative z-10 transition-transform group-hover:scale-110 duration-200">
                  {stat.icon}
                </span>

                {/* Value */}
                <span className="text-base font-black text-white relative z-10 leading-none">
                  {stat.value}
                </span>

                {/* Label */}
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 relative z-10 mt-0.5">
                  {stat.label}
                </span>

                {/* Hover ring pulse */}
                <div
                  className="absolute inset-[-4px] rounded-full border-2 border-transparent group-hover:border-cyan-400/40 transition-all duration-500"
                  style={{ boxShadow: `0 0 0 0 ${stat.glowColor}` }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Controls: Search bar & Notifications pill */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search Input with Voice & AI Search */}
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-500 shrink-0" size={18} />
          <input
            type="text"
            placeholder="Search notes, AI tools, PGs, sports, events..."
            className="w-full pl-11 pr-24 py-3 text-sm bg-slate-900/60 dark:bg-slate-900/60 light:bg-white backdrop-blur-md border border-slate-700/50 light:border-slate-200 rounded-[18px] shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-slate-100 placeholder-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {searchQuery ? (
              <button 
                onClick={() => setSearchQuery("")}
                className="p-1 text-slate-400 hover:text-white rounded-lg cursor-pointer transition-colors"
                title="Clear Search"
              >
                <X size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSearchQuery("AI")}
                className="p-1.5 text-slate-400 hover:text-blue-400 rounded-lg cursor-pointer transition-colors"
                title="Voice Search"
              >
                <Mic size={16} />
              </button>
            )}
            <button
              onClick={() => onSelectCategory("ai")}
              className="px-2.5 py-1 text-[11px] font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-xs hover:shadow-purple-500/25 flex items-center gap-1 transition-all"
            >
              <Sparkles size={12} />
              <span>AI</span>
            </button>
          </div>
        </div>

        {/* Notifications and Stats Info */}
        <div className="flex items-center justify-end gap-3">
          {/* Active stats display info */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-2 bg-slate-50 border border-gray-100 rounded-xl text-xs text-gray-500 font-mono font-bold">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span>All Sync Systems Operational</span>
          </div>

          {/* Interactive Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative p-3 rounded-2xl border transition-all flex items-center justify-center cursor-pointer ${
                showNotifications 
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/20" 
                  : "bg-white border-gray-100 text-gray-600 hover:bg-slate-50 shadow-2xs"
              }`}
            >
              <Bell size={18} className={unreadCount > 0 ? "animate-swing" : ""} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-rose-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Drawer */}
            <AnimatePresence>
              {showNotifications && (
                <>
                  {/* Backdrop to close click */}
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl border border-gray-100 shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-100 bg-linear-to-b from-slate-50 to-white flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-indigo-600">🔔</span>
                        <h3 className="font-bold text-gray-800 text-sm">Student Alerts</h3>
                      </div>
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full font-mono">
                        {unreadCount} New
                      </span>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex border-b border-gray-100 bg-slate-50/50 p-1">
                      {(["all", "academic", "social"] as const).map(tab => (
                        <button
                          key={tab}
                          onClick={() => setActiveNotificationTab(tab)}
                          className={`flex-1 text-center py-1.5 text-[10px] font-extrabold capitalize rounded-lg transition-all cursor-pointer ${
                            activeNotificationTab === tab 
                              ? "bg-white text-gray-800 shadow-2xs" 
                              : "text-gray-400 hover:text-gray-600"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    {/* Notifications list */}
                    <div className="divide-y divide-gray-100 max-h-72 overflow-y-auto">
                      {notifications
                        .filter(n => activeNotificationTab === "all" || n.category === activeNotificationTab)
                        .map(item => (
                          <div 
                            key={item.id} 
                            className={`p-3.5 transition-colors text-xs space-y-1 ${item.read ? "bg-white" : "bg-indigo-50/20"}`}
                          >
                            <div className="flex justify-between items-start gap-2">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                                item.category === "academic" ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"
                              }`}>
                                {item.category}
                              </span>
                              <span className="text-[9px] font-mono text-gray-400">{item.time}</span>
                            </div>
                            <h4 className="font-bold text-gray-800 leading-tight">{item.title}</h4>
                            <p className="text-gray-500 leading-relaxed text-[11px]">{item.desc}</p>
                          </div>
                        ))}
                    </div>

                    <div className="p-2 border-t border-gray-100 bg-slate-50 text-center">
                      <button 
                        onClick={() => setShowNotifications(false)}
                        className="text-[10px] font-extrabold text-indigo-600 hover:text-indigo-800 py-1 cursor-pointer"
                      >
                        Dismiss Alerts Pane
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Grid of feature cards - Responsive mapping */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-gray-800 tracking-tight">
              {searchQuery ? `Search Results (${filteredCategories.length})` : "Student Workspaces & Categories"}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Select any hub to explore resources, play trivia games, or compile code.
            </p>
          </div>

          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              Clear Filter
            </button>
          )}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-3xl p-8 space-y-3">
            <div className="text-4xl text-gray-300">🔍</div>
            <h3 className="font-bold text-gray-700">No category matched "{searchQuery}"</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Try looking for "Gemini", "Marketplace", "PGs", "Attendance", or "Quizzes" to open the corresponding hub module.
            </p>
            <button 
              onClick={() => setSearchQuery("")}
              className="mt-2 bg-indigo-600 text-white font-semibold text-xs px-4 py-2 rounded-xl hover:bg-indigo-700 cursor-pointer"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredCategories.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.3 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectCategory(item.id)}
                  style={{
                    // Dynamic glow shadow on hover
                    boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
                  }}
                  className={`relative group p-5 rounded-[18px] border border-slate-700/40 dark:border-slate-700/40 light:border-slate-200 bg-[var(--bg-card)]/90 backdrop-blur-md shadow-lg transition-all cursor-pointer overflow-hidden flex flex-col justify-between min-h-[240px] ${item.bgHover} ${
                    item.accent ? "ring-2 ring-purple-500/20 border-purple-500/40" : ""
                  }`}
                  id={`feature-card-${item.id}`}
                >
                  {/* Backdrop glowing gradient aura */}
                  <div className={`absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br ${item.color} opacity-10 group-hover:opacity-25 rounded-full blur-xl transition-all duration-300`}></div>

                  {/* CUSTOM VECTOR BACKGROUND ILLUSTRATION */}
                  {item.id === "dashboard" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-blue-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <rect x="10" y="20" width="30" height="30" rx="4" />
                      <rect x="50" y="20" width="40" height="20" rx="4" />
                      <rect x="10" y="60" width="30" height="20" rx="4" />
                      <rect x="50" y="50" width="40" height="30" rx="4" />
                    </svg>
                  )}
                  {item.id === "education" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-blue-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M10,80 L90,80 L90,65 L10,65 Z M15,65 L85,65 L85,50 L15,50 Z M25,50 L75,50 L75,35 L25,35 Z M35,35 L65,35 L65,20 L35,20 Z" />
                    </svg>
                  )}
                  {item.id === "ai" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-purple-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <circle cx="50" cy="50" r="12" />
                      <circle cx="20" cy="20" r="6" />
                      <circle cx="80" cy="20" r="6" />
                      <circle cx="20" cy="80" r="6" />
                      <circle cx="80" cy="80" r="6" />
                      <line x1="50" y1="50" x2="20" y2="20" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3" />
                      <line x1="50" y1="50" x2="80" y2="20" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3" />
                      <line x1="50" y1="50" x2="20" y2="80" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3" />
                      <line x1="50" y1="50" x2="80" y2="80" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3" />
                    </svg>
                  )}
                  {item.id === "career" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-purple-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3">
                      <circle cx="20" cy="80" r="6" fill="currentColor" />
                      <circle cx="50" cy="50" r="6" fill="currentColor" />
                      <circle cx="80" cy="20" r="6" fill="currentColor" />
                      <path d="M20,80 L50,50 L80,20" strokeLinecap="round" />
                      <path d="M50,50 L80,65" strokeLinecap="round" />
                      <circle cx="80" cy="65" r="4" fill="currentColor" strokeWidth="1" />
                    </svg>
                  )}
                  {item.id === "arena" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-orange-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M50,12 L63,38 L90,43 L70,61 L76,88 L50,75 L24,88 L30,61 L10,43 L37,38 Z" />
                    </svg>
                  )}
                  {item.id === "life" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-teal-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M50,10 L15,45 L25,45 L25,85 L42,85 L42,60 L58,60 L58,85 L75,85 L75,45 L85,45 Z" />
                    </svg>
                  )}
                  {item.id === "sports" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-red-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3.5">
                      <rect x="15" y="15" width="70" height="70" rx="10" />
                      <line x1="15" y1="50" x2="85" y2="50" />
                      <circle cx="50" cy="50" r="16" />
                    </svg>
                  )}
                  {item.id === "marketplace" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-emerald-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3.5">
                      <path d="M25,35 L75,35 L82,85 L18,85 Z" strokeLinejoin="round" />
                      <path d="M35,35 C35,18 65,18 65,35" strokeLinecap="round" />
                    </svg>
                  )}
                  {item.id === "scholarships" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-pink-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M20,20 L80,20 L80,52 L50,82 L20,52 Z" />
                      <circle cx="50" cy="42" r="10" fill="white" />
                    </svg>
                  )}
                  {item.id === "wellness" && (
                    <svg className="absolute right-2 bottom-2 w-20 h-20 text-indigo-500/10 pointer-events-none transition-transform group-hover:scale-110" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M12,38 C12,18 40,12 50,32 C60,12 88,18 88,38 C88,64 50,85 50,85 C50,85 12,64 12,38 Z" />
                    </svg>
                  )}

                  <div className="relative z-10">
                    {/* Header: Icon & Tags */}
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="relative">
                        <div className={`h-12 w-12 rounded-[14px] bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-lg transition-transform group-hover:rotate-6 group-hover:scale-105`}>
                          <Icon size={22} className="shrink-0" />
                        </div>
                        {item.badgeCount && item.badgeCount > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-slate-900 shadow-md animate-pulse">
                            {item.badgeCount}
                          </span>
                        )}
                      </div>
                      
                      <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full tracking-wider border ${
                        item.accent 
                          ? "bg-purple-500/10 text-purple-400 border-purple-500/30 animate-pulse" 
                          : "bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-600 border-slate-700/40"
                      }`}>
                        {item.tag}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-100 dark:text-slate-100 light:text-slate-800 group-hover:text-blue-400 transition-colors tracking-tight flex items-center gap-1.5">
                      {item.title}
                      {item.accent && (
                        <span className="text-xs" title="Smart AI Feature">✨</span>
                      )}
                    </h3>
                    
                    <p className="text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1.5 line-clamp-2 leading-relaxed font-medium pr-4">
                      {item.desc}
                    </p>
                  </div>

                  {/* Footer & Expandable bullet preview */}
                  <div className="relative z-10 mt-4 pt-3 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 flex items-center justify-between text-xs font-bold text-slate-400">
                    <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                      {item.stats}
                    </span>

                    <span className="text-blue-400 font-extrabold group-hover:translate-x-1.5 transition-transform flex items-center gap-1 text-[11px] bg-slate-800/80 group-hover:bg-blue-600 group-hover:text-white px-2.5 py-1 rounded-xl border border-slate-700/50">
                      <span>Explore</span>
                      <ArrowRight size={12} strokeWidth={3} />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Helpful Hint banner */}
      <div className="bg-linear-to-r from-emerald-500/10 to-indigo-500/10 border border-emerald-500/15 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="text-lg">💡</span>
          <p className="text-gray-600 font-medium leading-relaxed">
            Did you know? Completing challenges in the <strong className="text-gray-800">Student Arena</strong> earns you free <strong>Coins</strong> which unlock certification pathways!
          </p>
        </div>
        <button 
          onClick={() => onSelectCategory("arena")}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-3.5 py-1.5 rounded-xl transition-colors shadow-2xs cursor-pointer shrink-0"
        >
          Go to Arena
        </button>
      </div>

      {/* Floating Quick Action Menu */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {showQuickActions && (
            <>
              {/* Overlay Backdrop to close on click */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowQuickActions(false)}
                className="fixed inset-0 bg-black cursor-default"
              />

              {/* Action Menu Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 15 }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                className="absolute bottom-16 right-0 mb-2 w-72 bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden text-left"
              >
                {/* Header */}
                <div className="bg-slate-50/80 px-4 py-3 border-b border-gray-100/60 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 font-mono flex items-center gap-1">
                    <span>⚡ Quick Actions</span>
                  </span>
                  <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md">
                    Student Nation
                  </span>
                </div>

                {/* Actions List */}
                <div className="p-2 space-y-1">
                  {/* Action 1: Publish College Event */}
                  <button
                    onClick={() => {
                      localStorage.setItem("auto-open-events-add", "true");
                      onSelectCategory("scholarships");
                      setShowQuickActions(false);
                    }}
                    className="w-full text-left p-2.5 rounded-2xl hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer group"
                  >
                    <div className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Calendar size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-extrabold text-gray-800 group-hover:text-indigo-600 transition-colors">
                        Publish College Event
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium leading-normal">
                        Add a hackathon, workshop, or tech fest opportunity.
                      </p>
                    </div>
                  </button>

                  {/* Action 2: Add Marketplace Listing */}
                  <button
                    onClick={() => {
                      localStorage.setItem("auto-open-marketplace-sell", "true");
                      onSelectCategory("marketplace");
                      setShowQuickActions(false);
                    }}
                    className="w-full text-left p-2.5 rounded-2xl hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer group"
                  >
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <ShoppingBag size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-extrabold text-gray-800 group-hover:text-indigo-600 transition-colors">
                        Add Marketplace Listing
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium leading-normal">
                        List used books, calculators, notes, or room furniture.
                      </p>
                    </div>
                  </button>

                  {/* Action 3: Start Study Timer */}
                  <button
                    onClick={() => {
                      localStorage.setItem("auto-start-study-timer", "true");
                      onSelectCategory("wellness");
                      setShowQuickActions(false);
                    }}
                    className="w-full text-left p-2.5 rounded-2xl hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer group"
                  >
                    <div className="h-9 w-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Timer size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-extrabold text-gray-800 group-hover:text-indigo-600 transition-colors">
                        Start Study Timer
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium leading-normal">
                        Launch a 25-minute Pomodoro study tracker.
                      </p>
                    </div>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Floating Toggle Button */}
        <button
          onClick={() => setShowQuickActions(!showQuickActions)}
          className={`relative h-14 w-14 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-700 text-white flex items-center justify-center shadow-lg hover:shadow-xl cursor-pointer select-none transition-all duration-300 hover:scale-105 ${
            showQuickActions ? "rotate-45" : ""
          }`}
          title="Quick Student Actions"
          id="quick-actions-fab"
        >
          {/* Pulsing Backlight when closed */}
          {!showQuickActions && (
            <span className="absolute inset-0 rounded-full bg-indigo-500/30 animate-ping -z-10" />
          )}
          
          <AnimatePresence mode="wait">
            <motion.div
              key={showQuickActions ? "open" : "closed"}
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              {showQuickActions ? (
                <X size={24} strokeWidth={2.5} />
              ) : (
                <Plus size={24} strokeWidth={2.5} />
              )}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
