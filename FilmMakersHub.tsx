import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Film, Search, Filter, MessageSquare, Briefcase, Video, Award, Users, 
  CheckCircle2, Plus, Trash2, Send, Heart, UserPlus, Play, ThumbsUp, 
  DollarSign, MapPin, Calendar, BookOpen, Settings, ShieldAlert, BadgeCheck
} from "lucide-react";

// Types
interface Profile {
  id: string;
  name: string;
  username: string;
  email: string;
  mobile: string;
  age: number;
  gender: string;
  city: string;
  state: string;
  languages: string[];
  experience: number;
  bio: string;
  photo: string;
  portfolio?: string;
  instagram?: string;
  youtube?: string;
  roles: string[];
  // Dynamic fields
  height?: string;
  weight?: string;
  ageRange?: string;
  reelUrl?: string;
  directedProjects?: string;
  genres?: string[];
  teamSize?: string;
  writingGenres?: string;
  scriptSamples?: string;
  musicPortfolio?: string;
  softwareKnown?: string;
  equipmentUsed?: string;
  verified: boolean;
}

interface FilmIdea {
  id: string;
  title: string;
  genre: string;
  logline: string;
  synopsis: string;
  budget: string;
  status: string;
  rightsAvailable: "Yes" | "No";
  owner: string;
  price?: string;
  approved: boolean;
}

interface CastingCall {
  id: string;
  projectName: string;
  productionType: string;
  directorName: string;
  location: string;
  shootDates: string;
  requiredRoles: string;
  ageReq: string;
  genderReq: string;
  expReq: string;
  payment: string;
  applied: boolean;
  approved: boolean;
}

interface CrewJob {
  id: string;
  role: string;
  description: string;
  skills: string;
  budget: string;
  duration: string;
  applied: boolean;
  approved: boolean;
}

interface ForumPost {
  id: string;
  board: string;
  title: string;
  content: string;
  author: string;
  likes: number;
  comments: { author: string; text: string }[];
}

export default function FilmMakersHub() {
  const [activeTab, setActiveTab] = useState<"directory" | "register" | "ideas" | "casting" | "crew" | "student" | "forum" | "messages" | "admin">("directory");
  
  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("All");
  const [filterCity, setFilterCity] = useState("All");
  const [filterExp, setFilterExp] = useState("All");

  // Databases (persisted in LocalStorage or defaults)
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    const saved = localStorage.getItem("sn_film_profiles");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "p1", name: "Rohan Sen", username: "rohan_films", email: "rohan@gmail.com", mobile: "9876543210",
        age: 24, gender: "Male", city: "Kolkata", state: "West Bengal", languages: ["English", "Bengali", "Hindi"],
        experience: 4, bio: "Independent director with passion for neo-noir thrillers and indie documentaries.",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
        portfolio: "https://vimeo.com/rohan_director", instagram: "@rohan_cine", youtube: "Rohan Sen Films",
        roles: ["Director", "Screenplay Writer"], directedProjects: "3 Short Films, 1 Music Video",
        genres: ["Thriller", "Drama"], teamSize: "15-20 crew", verified: true
      },
      {
        id: "p2", name: "Priya Sharma", username: "priya_act", email: "priya@gmail.com", mobile: "8765432109",
        age: 22, gender: "Female", city: "Mumbai", state: "Maharashtra", languages: ["English", "Hindi", "Marathi"],
        experience: 2, bio: "Classical dancer and theatre artist aiming for meaningful cinema.",
        photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
        portfolio: "https://imdb.com/priya_sharma", instagram: "@priya_sharma_act",
        roles: ["Actress", "Choreographer"], height: "5'6\"", weight: "54 kg", ageRange: "18-25",
        reelUrl: "https://youtube.com/priya_acting_reel", verified: true
      },
      {
        id: "p3", name: "Neil D'Souza", username: "neil_cut", email: "neil@gmail.com", mobile: "7654321098",
        age: 25, gender: "Male", city: "Goa", state: "Goa", languages: ["English", "Konkani", "Hindi"],
        experience: 5, bio: "Experienced editor specializing in high-energy music videos and commercial trailers.",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
        roles: ["Editor", "VFX Artist"], softwareKnown: "DaVinci Resolve, Premiere Pro, After Effects",
        verified: false
      }
    ];
  });

  const [ideas, setIdeas] = useState<FilmIdea[]>(() => {
    const saved = localStorage.getItem("sn_film_ideas");
    if (saved) return JSON.parse(saved);
    return [
      { id: "i1", title: "Chrono-Shadow", genre: "Sci-Fi Thriller", logline: "A college student discovers his shadow exists 5 minutes in the future.", synopsis: "A gripping campus thriller where predictions lead to dangerous loops. Looking for screenplay partners.", budget: "Low Budget", status: "Script Completed", rightsAvailable: "Yes", owner: "Aarav Sinha", price: "₹15,000", approved: true },
      { id: "i2", title: "Voices of the Soil", genre: "Documentary", logline: "An exploration of disappearing folk musicians in Rajasthan.", synopsis: "Intimate interviews and music tracks of elder folk artists recorded live on location.", budget: "Micro-Budget", status: "Pre-Production", rightsAvailable: "No", owner: "Rohan Sen", approved: true }
    ];
  });

  const [castingCalls, setCastingCalls] = useState<CastingCall[]>(() => {
    const saved = localStorage.getItem("sn_film_casting");
    if (saved) return JSON.parse(saved);
    return [
      { id: "c1", projectName: "The Final Lecture", productionType: "Short Film", directorName: "Rohan Sen", location: "Pune", shootDates: "Sept 12-15, 2026", requiredRoles: "Protagonist Student (Male/Female, 18-24)", ageReq: "18-24", genderReq: "Any", expReq: "Amateur / Passionate", payment: "Food, Travel & Profit-Share", applied: false, approved: true },
      { id: "c2", projectName: "High Tide Thrills", productionType: "Web Series", directorName: "Kabir Mehta", location: "Mumbai", shootDates: "Oct 1-10, 2026", requiredRoles: "Antagonist Gang Leader (Male, 28-35)", ageReq: "28-35", genderReq: "Male", expReq: "Professional (2+ yrs)", payment: "₹8,000 / Day", applied: false, approved: true }
    ];
  });

  const [crewJobs, setCrewJobs] = useState<CrewJob[]>(() => {
    const saved = localStorage.getItem("sn_film_crew");
    if (saved) return JSON.parse(saved);
    return [
      { id: "cr1", role: "Cinematographer", description: "Need a DOP with own basic gear (Sony A7SIII or FX3 equivalent) for a cinematic moody short film.", skills: "Handheld camera control, low-light lighting setups", budget: "₹10,000 Fixed", duration: "3 Days", applied: false, approved: true },
      { id: "cr2", role: "Music Composer", description: "Looking for an electronic synth-wave soundtrack composer for background scores of an indie thriller.", skills: "FL Studio / Logic Pro, Sound design", budget: "₹8,000 Fixed", duration: "1 Week", applied: false, approved: true }
    ];
  });

  const [studentProjects, setStudentProjects] = useState(() => {
    const saved = localStorage.getItem("sn_film_student");
    if (saved) return JSON.parse(saved);
    return [
      { id: "s1", title: "National Student Short Film Challenge", type: "Competition", reward: "₹50,000 + Screening", deadline: "Aug 30, 2026", details: "Submit a 5-minute short film under the theme 'Parallel Dimensions'. Free registration." },
      { id: "s2", title: "Sony FX3 Camera Sharing", type: "Equipment Share", owner: "College Media Lab", location: "Block C, Room 102", fee: "Free for film students (ID required)" },
      { id: "s3", title: "Directing Masterclass", type: "Mentorship", mentor: "Vikramaditya Motwane (Guest Mentor)", date: "Aug 15, 2026", details: "Exclusive interactive seminar with screening and script critiques." }
    ];
  });

  const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => {
    const saved = localStorage.getItem("sn_film_forum");
    if (saved) return JSON.parse(saved);
    return [
      { id: "f1", board: "Film Making", title: "How to capture beautiful light on a low budget?", content: "Use cheap paper lanterns (China balls) with high CRI LED bulbs. It gives extremely soft and cinematic light!", author: "Rohan Sen", likes: 18, comments: [{ author: "Neil D'Souza", text: "Agreed! Add a white shower curtain as diffusion for even softer light." }] },
      { id: "f2", board: "Acting Tips", title: "Overcoming camera shyness: Best techniques", content: "Don't look at the lens. Treat the camera as an invisible observer. Focus entirely on your scene partner's eyes.", author: "Priya Sharma", likes: 12, comments: [] }
    ];
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("sn_film_messages");
    if (saved) return JSON.parse(saved);
    return [
      { id: "m1", sender: "Rohan Sen", receiver: "Alex Mercer", text: "Hey! Saw your editor portfolio. Would you be interested in editing my short film 'The Final Lecture'?", time: "10:30 AM", active: true },
      { id: "m2", sender: "Alex Mercer", receiver: "Rohan Sen", text: "Hey Rohan! Absolutely. The synopsis looks brilliant. Let's discuss the timeline.", time: "11:15 AM", active: true }
    ];
  });

  // Local storage updater helper
  const saveState = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Profile Form States
  const [regName, setRegName] = useState("");
  const [regUser, setRegUser] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regAge, setRegAge] = useState(20);
  const [regGender, setRegGender] = useState("Male");
  const [regCity, setRegCity] = useState("");
  const [regState, setRegState] = useState("");
  const [regLanguages, setRegLanguages] = useState("");
  const [regExp, setRegExp] = useState(0);
  const [regPhoto, setRegPhoto] = useState("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80");
  const [regBio, setRegBio] = useState("");
  const [regRoles, setRegRoles] = useState<string[]>([]);
  // Dynamic fields state
  const [dynHeight, setDynHeight] = useState("");
  const [dynWeight, setDynWeight] = useState("");
  const [dynAgeRange, setDynAgeRange] = useState("");
  const [dynReel, setDynReel] = useState("");
  const [dynProjects, setDynProjects] = useState("");
  const [dynGenres, setDynGenres] = useState("");
  const [dynSamples, setDynSamples] = useState("");
  const [dynMusicPort, setDynMusicPort] = useState("");
  const [dynSoftware, setDynSoftware] = useState("");
  const [dynEquipment, setDynEquipment] = useState("");

  const availableRoles = [
    "Actor", "Actress", "Director", "Assistant Director", "Script Writer", "Screenplay Writer", 
    "Dialogue Writer", "Music Director", "Singer", "Lyric Writer", "Editor", "Cinematographer", 
    "Drone Operator", "Photographer", "Graphic Designer", "VFX Artist", "Sound Designer", 
    "Makeup Artist", "Costume Designer", "Choreographer", "Producer", "Executive Producer", 
    "Production Manager", "Casting Coordinator", "Film Critic", "Film Journalist", "Student Film Maker"
  ];

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regUser || regRoles.length === 0) {
      alert("Please provide Name, Username, and select at least one Role!");
      return;
    }
    const newProfile: Profile = {
      id: "p_" + Date.now(),
      name: regName,
      username: regUser,
      email: regEmail,
      mobile: regMobile,
      age: regAge,
      gender: regGender,
      city: regCity,
      state: regState,
      languages: regLanguages.split(",").map(l => l.trim()).filter(Boolean),
      experience: regExp,
      bio: regBio,
      photo: regPhoto,
      roles: regRoles,
      height: dynHeight,
      weight: dynWeight,
      ageRange: dynAgeRange,
      reelUrl: dynReel,
      directedProjects: dynProjects,
      genres: dynGenres.split(",").map(g => g.trim()).filter(Boolean),
      scriptSamples: dynSamples,
      musicPortfolio: dynMusicPort,
      softwareKnown: dynSoftware,
      equipmentUsed: dynEquipment,
      verified: false
    };

    const updated = [...profiles, newProfile];
    setProfiles(updated);
    saveState("sn_film_profiles", updated);
    alert("🎉 Profile Registered successfully! Under Admin Review for verification badge.");
    setActiveTab("directory");
  };

  const handleRoleToggle = (role: string) => {
    setRegRoles(prev => prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]);
  };

  // Film Idea form state
  const [ideaTitle, setIdeaTitle] = useState("");
  const [ideaGenre, setIdeaGenre] = useState("");
  const [ideaLogline, setIdeaLogline] = useState("");
  const [ideaSynopsis, setIdeaSynopsis] = useState("");
  const [ideaBudget, setIdeaBudget] = useState("Low Budget");
  const [ideaRights, setIdeaRights] = useState<"Yes" | "No">("Yes");
  const [ideaPrice, setIdeaPrice] = useState("");

  const handlePostIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaTitle || !ideaLogline) return;
    const newIdea: FilmIdea = {
      id: "i_" + Date.now(),
      title: ideaTitle,
      genre: ideaGenre,
      logline: ideaLogline,
      synopsis: ideaSynopsis,
      budget: ideaBudget,
      status: "Concept Pitch",
      rightsAvailable: ideaRights,
      owner: "Alex Mercer",
      price: ideaPrice,
      approved: true
    };
    const updated = [...ideas, newIdea];
    setIdeas(updated);
    saveState("sn_film_ideas", updated);
    setIdeaTitle(""); setIdeaGenre(""); setIdeaLogline(""); setIdeaSynopsis(""); setIdeaPrice("");
    alert("🚀 Film Concept Posted successfully in the Marketplace!");
  };

  // Casting form state
  const [castProj, setCastProj] = useState("");
  const [castType, setCastType] = useState("Short Film");
  const [castDir, setCastDir] = useState("");
  const [castLoc, setCastLoc] = useState("");
  const [castDates, setCastDates] = useState("");
  const [castRoles, setCastRoles] = useState("");
  const [castAge, setCastAge] = useState("");
  const [castGender, setCastGender] = useState("Any");
  const [castExp, setCastExp] = useState("");
  const [castPay, setCastPay] = useState("");

  const handlePostCastingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!castProj || !castRoles) return;
    const newCall: CastingCall = {
      id: "c_" + Date.now(),
      projectName: castProj,
      productionType: castType,
      directorName: castDir || "Alex Mercer",
      location: castLoc,
      shootDates: castDates,
      requiredRoles: castRoles,
      ageReq: castAge,
      genderReq: castGender,
      expReq: castExp,
      payment: castPay,
      applied: false,
      approved: true
    };
    const updated = [...castingCalls, newCall];
    setCastingCalls(updated);
    saveState("sn_film_casting", updated);
    setCastProj(""); setCastRoles(""); setCastLoc(""); setCastDates(""); setCastPay("");
    alert("📢 Casting Call posted successfully!");
  };

  // Crew Hiring form state
  const [crewRoleName, setCrewRoleName] = useState("");
  const [crewDesc, setCrewDesc] = useState("");
  const [crewSkills, setCrewSkills] = useState("");
  const [crewBudget, setCrewBudget] = useState("");
  const [crewDuration, setCrewDuration] = useState("");

  const handlePostCrewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crewRoleName || !crewBudget) return;
    const newJob: CrewJob = {
      id: "cr_" + Date.now(),
      role: crewRoleName,
      description: crewDesc,
      skills: crewSkills,
      budget: crewBudget,
      duration: crewDuration,
      applied: false,
      approved: true
    };
    const updated = [...crewJobs, newJob];
    setCrewJobs(updated);
    saveState("sn_film_crew", updated);
    setCrewRoleName(""); setCrewDesc(""); setCrewSkills(""); setCrewBudget(""); setCrewDuration("");
    alert("💼 Crew Recruiting listing active!");
  };

  // Forum state
  const [forumTitle, setForumTitle] = useState("");
  const [forumBoard, setForumBoard] = useState("Film Making");
  const [forumContent, setForumContent] = useState("");

  const handlePostForumSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forumTitle || !forumContent) return;
    const newPost: ForumPost = {
      id: "f_" + Date.now(),
      board: forumBoard,
      title: forumTitle,
      content: forumContent,
      author: "Alex Mercer",
      likes: 1,
      comments: []
    };
    const updated = [newPost, ...forumPosts];
    setForumPosts(updated);
    saveState("sn_film_forum", updated);
    setForumTitle(""); setForumContent("");
    alert("💬 Forum discussion thread created!");
  };

  // Messaging state
  const [typedMessage, setTypedMessage] = useState("");
  const handleSendMessage = () => {
    if (!typedMessage.trim()) return;
    const newMsg = {
      id: "m_" + Date.now(),
      sender: "Alex Mercer",
      receiver: "Rohan Sen",
      text: typedMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      active: true
    };
    const updated = [...messages, newMsg];
    setMessages(updated);
    saveState("sn_film_messages", updated);
    setTypedMessage("");
  };

  // Filters logic
  const filteredProfiles = useMemo(() => {
    return profiles.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.roles.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchRole = filterRole === "All" || p.roles.includes(filterRole);
      const matchCity = filterCity === "All" || p.city.toLowerCase() === filterCity.toLowerCase();
      const matchExp = filterExp === "All" || 
                       (filterExp === "Junior" && p.experience <= 2) ||
                       (filterExp === "Mid" && p.experience > 2 && p.experience <= 4) ||
                       (filterExp === "Senior" && p.experience > 4);
      return matchSearch && matchRole && matchCity && matchExp;
    });
  }, [profiles, searchQuery, filterRole, filterCity, filterExp]);

  const uniqueCities = useMemo(() => {
    const list = profiles.map(p => p.city).filter(Boolean);
    return ["All", ...Array.from(new Set(list))];
  }, [profiles]);

  return (
    <div className="space-y-6 text-slate-800" id="filmmakers-hub-root">
      {/* Film Style Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-10 shadow-xl border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-slate-950/20 to-transparent pointer-events-none" />
        {/* Animated tape pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-repeating-linear bg-[linear-gradient(45deg,#000,#000_10px,#10b981_10px,#10b981_20px)] opacity-40" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-[9px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">
                🎥 CINEMATIC COLLABORATIVE
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase">
              Film Makers <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Hub</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-medium leading-relaxed">
              Step into the student studio. Sell script rights, hire production crews, apply to live casting calls, and co-create short films, web series, and music videos.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/5 shrink-0 self-start md:self-center">
            <div className="text-left font-mono">
              <div className="text-[10px] text-gray-400 uppercase font-bold">Studio Active Crews</div>
              <div className="text-xl font-black text-emerald-400">{profiles.length} Verified Creators</div>
              <div className="text-[9px] text-gray-500 mt-0.5">3 CASTING CALLS LIVE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1.5 bg-slate-900 rounded-2xl scrollbar-none border border-slate-800">
        {[
          { id: "directory", label: "Crews Directory", icon: Users },
          { id: "register", label: "Join the Studio", icon: UserPlus },
          { id: "ideas", label: "Ideas Marketplace", icon: Film },
          { id: "casting", label: "Casting Hub", icon: Video },
          { id: "crew", label: "Crew Hiring", icon: Briefcase },
          { id: "student", label: "Student Projects", icon: Award },
          { id: "forum", label: "Community Forum", icon: MessageSquare },
          { id: "messages", label: "Inbox Chat", icon: Play },
          { id: "admin", label: "Admin Console", icon: Settings },
        ].map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 transition-all cursor-pointer ${
                active 
                  ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-600/10" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon size={14} className={active ? "text-white" : "text-slate-400"} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
          >
            {/* 1. CREWS DIRECTORY & PORTFOLIO */}
            {activeTab === "directory" && (
              <div className="space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-gray-100">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                      type="text"
                      placeholder="Search crews by name, skills, roles..."
                      className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-2 py-1.5">
                      <Filter size={12} className="text-gray-400" />
                      <select
                        value={filterRole}
                        onChange={e => setFilterRole(e.target.value)}
                        className="bg-transparent font-bold focus:outline-none cursor-pointer text-[11px]"
                      >
                        <option value="All">All Professions</option>
                        {availableRoles.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>

                    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-2 py-1.5">
                      <MapPin size={12} className="text-gray-400" />
                      <select
                        value={filterCity}
                        onChange={e => setFilterCity(e.target.value)}
                        className="bg-transparent font-bold focus:outline-none cursor-pointer text-[11px]"
                      >
                        <option value="All">All Cities</option>
                        {uniqueCities.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>

                    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-2 py-1.5">
                      <Award size={12} className="text-gray-400" />
                      <select
                        value={filterExp}
                        onChange={e => setFilterExp(e.target.value)}
                        className="bg-transparent font-bold focus:outline-none cursor-pointer text-[11px]"
                      >
                        <option value="All">Any Experience</option>
                        <option value="Junior">Junior (0-2 Yrs)</option>
                        <option value="Mid">Mid-Level (2-4 Yrs)</option>
                        <option value="Senior">Senior (4+ Yrs)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProfiles.map(p => (
                    <div key={p.id} className="bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-5 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <img 
                            src={p.photo || undefined} 
                            alt={p.name} 
                            className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200" 
                          />
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-extrabold text-sm text-slate-800">{p.name}</h3>
                              {p.verified && (
                                <span title="Verified Film Maker">
                                  <BadgeCheck size={14} className="text-emerald-500" fill="rgba(16,185,129,0.1)" />
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-mono font-bold text-emerald-600">@{p.username}</p>
                            <p className="text-[10px] text-gray-400 flex items-center gap-1">
                              <MapPin size={10} /> {p.city}, {p.state}
                            </p>
                          </div>
                        </div>

                        {/* Selected Roles */}
                        <div className="flex flex-wrap gap-1">
                          {p.roles.map(role => (
                            <span key={role} className="bg-slate-100 text-slate-600 font-extrabold text-[9px] px-2 py-0.5 rounded">
                              {role}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed font-medium">
                          {p.bio}
                        </p>

                        {/* Dynamic fields display */}
                        <div className="bg-white/80 p-3 rounded-xl border border-gray-100/50 text-[10px] space-y-1 text-gray-500">
                          {p.experience > 0 && <p><strong>Years Experience:</strong> {p.experience} Yrs</p>}
                          {p.languages.length > 0 && <p><strong>Languages:</strong> {p.languages.join(", ")}</p>}
                          {p.roles.some(r => r.includes("Actor") || r.includes("Actress")) && (
                            <>
                              {p.height && <p><strong>Height:</strong> {p.height}</p>}
                              {p.ageRange && <p><strong>Age Range:</strong> {p.ageRange}</p>}
                            </>
                          )}
                          {p.softwareKnown && <p><strong>Software:</strong> {p.softwareKnown}</p>}
                          {p.equipmentUsed && <p><strong>Gear:</strong> {p.equipmentUsed}</p>}
                          {p.directedProjects && <p><strong>Directed:</strong> {p.directedProjects}</p>}
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                        {p.portfolio && (
                          <a 
                            href={p.portfolio} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[10px] font-black text-emerald-600 hover:underline"
                          >
                            🔗 Portfolio
                          </a>
                        )}
                        <button
                          onClick={() => {
                            setActiveTab("messages");
                            alert(`Starting message thread with ${p.name}...`);
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          Send Invitation
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredProfiles.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-400 text-xs">
                      No professionals found matching the selected filters.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. REGISTRATION FORM */}
            {activeTab === "register" && (
              <form onSubmit={handleRegisterSubmit} className="max-w-3xl mx-auto space-y-6">
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">Register as a Film Professional</h3>
                  <p className="text-xs text-gray-400 mt-1">Join the campus film directory to get scouted for projects, auditions, and editing contracts.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regName}
                      onChange={e => setRegName(e.target.value)}
                      placeholder="e.g. Alex Mercer"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Username *</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full p-2.5 border border-gray-200 rounded-xl font-mono"
                      value={regUser}
                      onChange={e => setRegUser(e.target.value)}
                      placeholder="e.g. alex_director"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regEmail}
                      onChange={e => setRegEmail(e.target.value)}
                      placeholder="alex@studentnation.edu"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Mobile Number</label>
                    <input 
                      type="text" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regMobile}
                      onChange={e => setRegMobile(e.target.value)}
                      placeholder="e.g. 9876543210"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Age</label>
                    <input 
                      type="number" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regAge}
                      onChange={e => setRegAge(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Gender</label>
                    <select 
                      className="w-full p-2.5 border border-gray-200 rounded-xl bg-white"
                      value={regGender}
                      onChange={e => setRegGender(e.target.value)}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">City</label>
                    <input 
                      type="text" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regCity}
                      onChange={e => setRegCity(e.target.value)}
                      placeholder="e.g. Mumbai"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">State</label>
                    <input 
                      type="text" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regState}
                      onChange={e => setRegState(e.target.value)}
                      placeholder="e.g. Maharashtra"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Languages Known (comma-separated)</label>
                    <input 
                      type="text" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regLanguages}
                      onChange={e => setRegLanguages(e.target.value)}
                      placeholder="English, Hindi, Bengali"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Years of Experience</label>
                    <input 
                      type="number" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regExp}
                      onChange={e => setRegExp(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Profile Picture URL</label>
                    <input 
                      type="text" 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regPhoto}
                      onChange={e => setRegPhoto(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Bio / About Me</label>
                    <textarea 
                      className="w-full p-2.5 border border-gray-200 rounded-xl"
                      value={regBio}
                      onChange={e => setRegBio(e.target.value)}
                      placeholder="Brief details about your cinematic background..."
                    />
                  </div>
                </div>

                {/* Profession selection */}
                <div className="space-y-2">
                  <label className="font-bold text-gray-500 block text-xs">Choose Your Professions (Select Multiple)</label>
                  <div className="flex flex-wrap gap-2">
                    {availableRoles.map(role => {
                      const selected = regRoles.includes(role);
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => handleRoleToggle(role)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                            selected 
                              ? "bg-emerald-600 border-emerald-600 text-white" 
                              : "bg-white border-gray-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {role}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic fields based on role selection */}
                <AnimatePresence>
                  {regRoles.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-5 bg-slate-50 border border-slate-100 rounded-2xl space-y-4"
                    >
                      <h4 className="font-black text-xs text-slate-700 uppercase tracking-wide">Role-Specific Information</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        {regRoles.some(r => r === "Actor" || r === "Actress") && (
                          <>
                            <div>
                              <label className="font-bold text-gray-400">Height</label>
                              <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynHeight} onChange={e => setDynHeight(e.target.value)} placeholder="e.g. 5ft 10in" />
                            </div>
                            <div>
                              <label className="font-bold text-gray-400">Weight</label>
                              <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynWeight} onChange={e => setDynWeight(e.target.value)} placeholder="e.g. 68 kg" />
                            </div>
                            <div>
                              <label className="font-bold text-gray-400">Age Casting Range</label>
                              <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynAgeRange} onChange={e => setDynAgeRange(e.target.value)} placeholder="e.g. 18-25" />
                            </div>
                            <div>
                              <label className="font-bold text-gray-400">Showreel Video Link</label>
                              <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynReel} onChange={e => setDynReel(e.target.value)} placeholder="https://youtube.com/..." />
                            </div>
                          </>
                        )}
                        {regRoles.includes("Director") && (
                          <>
                            <div>
                              <label className="font-bold text-gray-400">Directed Projects Count/Summary</label>
                              <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynProjects} onChange={e => setDynProjects(e.target.value)} placeholder="e.g. 3 Short Films" />
                            </div>
                            <div>
                              <label className="font-bold text-gray-400">Preferred Movie Genres</label>
                              <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynGenres} onChange={e => setDynGenres(e.target.value)} placeholder="Thriller, Drama" />
                            </div>
                          </>
                        )}
                        {regRoles.some(r => r.includes("Writer")) && (
                          <div>
                            <label className="font-bold text-gray-400">Script Samples Link (Google Drive / PDF)</label>
                            <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynSamples} onChange={e => setDynSamples(e.target.value)} placeholder="https://drive.google.com/..." />
                          </div>
                        )}
                        {regRoles.includes("Music Director") && (
                          <div>
                            <label className="font-bold text-gray-400">Audio Portfolio link (SoundCloud/Spotify)</label>
                            <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynMusicPort} onChange={e => setDynMusicPort(e.target.value)} placeholder="https://soundcloud.com/..." />
                          </div>
                        )}
                        {regRoles.includes("Editor") && (
                          <div>
                            <label className="font-bold text-gray-400">Editing Software Known</label>
                            <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynSoftware} onChange={e => setDynSoftware(e.target.value)} placeholder="DaVinci Resolve, Avid, Premiere" />
                          </div>
                        )}
                        {regRoles.includes("Cinematographer") && (
                          <div>
                            <label className="font-bold text-gray-400">Equipment / Camera Owned</label>
                            <input type="text" className="w-full mt-1 p-2 bg-white border border-gray-200 rounded-lg" value={dynEquipment} onChange={e => setDynEquipment(e.target.value)} placeholder="e.g. Sony FX3 + Ronin RS3" />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-black text-white font-extrabold text-xs py-3 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Create & Save Professional Portfolio
                </button>
              </form>
            )}

            {/* 3. FILM IDEAS MARKETPLACE */}
            {activeTab === "ideas" && (
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-800">Pitch & Purchase Story Concepts</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Protect your IP. List story rights or collaborate on budget-friendly scripts.</p>
                  </div>
                  <div className="bg-emerald-100/50 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-emerald-700 text-[10px] font-mono font-bold uppercase tracking-wider">
                    SECURE IP REGISTER ACTIVE
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ideas.map(idea => (
                    <div key={idea.id} className="bg-slate-50/50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase px-2.5 py-0.5 rounded">
                            {idea.genre}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono font-bold">
                            Budget: {idea.budget}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-800">{idea.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-bold">"{idea.logline}"</p>
                        <p className="text-xs text-slate-400 leading-relaxed font-medium">{idea.synopsis}</p>
                        
                        <div className="bg-white p-3 rounded-xl border border-gray-100 text-[10px] space-y-1.5">
                          <p>👤 <strong>Owner:</strong> {idea.owner}</p>
                          <p>📦 <strong>Status:</strong> {idea.status}</p>
                          <p>💳 <strong>Rights for Sale:</strong> {idea.rightsAvailable === "Yes" ? "✅ Yes, Rights negotiable" : "🔒 Collaboration Only"}</p>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                        {idea.price && (
                          <span className="text-xs font-black text-emerald-600">
                            Licensing Fee: {idea.price}
                          </span>
                        )}
                        <button
                          onClick={() => alert(`Purchase inquiry sent to ${idea.owner} for story rights of '${idea.title}'!`)}
                          className="bg-slate-900 hover:bg-black text-white text-[10px] font-extrabold px-3.5 py-2 rounded-lg cursor-pointer"
                        >
                          {idea.rightsAvailable === "Yes" ? "Inquire Purchase Rights" : "Collaborate on Script"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Story Concept Pitch Form */}
                <form onSubmit={handlePostIdeaSubmit} className="bg-slate-50 p-6 rounded-2xl border border-gray-100 space-y-4 text-xs">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wide">Pitch Your Story Concept</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Story/Film Title</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaTitle} onChange={e => setIdeaTitle(e.target.value)} placeholder="e.g. Echoes of Midnight" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Genre</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaGenre} onChange={e => setIdeaGenre(e.target.value)} placeholder="e.g. Cyberpunk Noir / Thriller" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Budget Estimate</label>
                      <select className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaBudget} onChange={e => setIdeaBudget(e.target.value)}>
                        <option value="Micro-Budget">Micro-Budget (&lt; ₹15,000)</option>
                        <option value="Low Budget">Low Budget (₹15,000 - ₹50,000)</option>
                        <option value="Mid Budget">Mid Budget (₹50,000 - ₹2,000,000)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Sale Rights Available?</label>
                      <select className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaRights} onChange={e => setIdeaRights(e.target.value as any)}>
                        <option value="Yes">Yes (Sell Story Rights / Licensing)</option>
                        <option value="No">No (Looking for Directors/Production partners only)</option>
                      </select>
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-gray-500">One-Line Logline *</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaLogline} onChange={e => setIdeaLogline(e.target.value)} placeholder="What is the story about in one hook sentence?" />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-gray-500">Full Synopsis (Optional)</label>
                      <textarea className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaSynopsis} onChange={e => setIdeaSynopsis(e.target.value)} placeholder="Detailed storyline and plot twist..." />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Licensing Price (Optional, e.g. ₹20,000)</label>
                      <input type="text" className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={ideaPrice} onChange={e => setIdeaPrice(e.target.value)} placeholder="e.g. ₹15,000" />
                    </div>
                  </div>
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl cursor-pointer">
                    Register & Pitch Concept
                  </button>
                </form>
              </div>
            )}

            {/* 4. CASTING HUB */}
            {activeTab === "casting" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-800">Casting Call Audition Board</h3>
                    <p className="text-xs text-gray-400 mt-1">Discover student & indie acting gigs. Apply directly with your directory profile portfolio.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {castingCalls.map(call => (
                    <div key={call.id} className="bg-slate-50/50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="bg-teal-50 text-teal-700 font-extrabold px-2.5 py-0.5 rounded uppercase">
                            🎬 {call.productionType}
                          </span>
                          <span className="text-gray-400 font-mono flex items-center gap-1">
                            <MapPin size={10} /> {call.location}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-800">{call.projectName}</h4>
                        <p className="text-xs text-gray-500"><strong>Director:</strong> {call.directorName}</p>
                        
                        <div className="p-3 bg-white rounded-xl border border-gray-100 text-[11px] space-y-1.5 text-slate-600">
                          <p>🎭 <strong>Required:</strong> {call.requiredRoles}</p>
                          <p>🚻 <strong>Demographics:</strong> {call.ageReq} Years • {call.genderReq}</p>
                          <p>📅 <strong>Shoot Dates:</strong> {call.shootDates}</p>
                          <p>💵 <strong>Compensation:</strong> {call.payment}</p>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-[10px] text-emerald-600 font-bold">🟢 Audition Open</span>
                        <button
                          disabled={call.applied}
                          onClick={() => {
                            const updated = castingCalls.map(c => c.id === call.id ? { ...c, applied: true } : c);
                            setCastingCalls(updated);
                            saveState("sn_film_casting", updated);
                            alert(`Applied successfully! Your actor portfolio reel was submitted to ${call.directorName}.`);
                          }}
                          className={`text-xs font-extrabold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                            call.applied 
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                              : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                          }`}
                        >
                          {call.applied ? "Applied ✓" : "Apply Audition"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Casting Call Form */}
                <form onSubmit={handlePostCastingSubmit} className="bg-slate-50 p-6 rounded-2xl border border-gray-100 space-y-4 text-xs">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wide">Post a Casting Call</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Project Name</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castProj} onChange={e => setCastProj(e.target.value)} placeholder="e.g. The Lost Code" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Production Type</label>
                      <select className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castType} onChange={e => setCastType(e.target.value)}>
                        <option value="Short Film">Short Film</option>
                        <option value="Web Series">Web Series</option>
                        <option value="Feature Film">Feature Film</option>
                        <option value="Documentary">Documentary</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Director Name</label>
                      <input type="text" className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castDir} onChange={e => setCastDir(e.target.value)} placeholder="e.g. Rohan Sen" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Location</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castLoc} onChange={e => setCastLoc(e.target.value)} placeholder="e.g. Pune" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Shoot Dates</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castDates} onChange={e => setCastDates(e.target.value)} placeholder="e.g. Aug 12-15, 2026" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Gender Requirements</label>
                      <select className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castGender} onChange={e => setCastGender(e.target.value)}>
                        <option value="Any">Any Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-gray-500">Required Roles Description *</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castRoles} onChange={e => setCastRoles(e.target.value)} placeholder="e.g. Lead Actor (18-24) with intense emotional range" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Age Range Requirements</label>
                      <input type="text" className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castAge} onChange={e => setCastAge(e.target.value)} placeholder="e.g. 18-24" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Payment Details</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={castPay} onChange={e => setCastPay(e.target.value)} placeholder="e.g. ₹5,000/day or profit-share" />
                    </div>
                  </div>
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl cursor-pointer">
                    Post Casting Call
                  </button>
                </form>
              </div>
            )}

            {/* 5. CREW HIRING */}
            {activeTab === "crew" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">Production Crew Recruitment</h3>
                  <p className="text-xs text-gray-400 mt-1">Hire specialists: Editors, Sound Designers, Camera Crews, Writers, or Production Coordinators.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {crewJobs.map(job => (
                    <div key={job.id} className="bg-slate-50/50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="bg-purple-50 text-purple-700 font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase">
                            💼 {job.role}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono">
                            Duration: {job.duration}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 font-bold leading-relaxed">{job.description}</p>
                        <div className="p-3 bg-white rounded-xl border border-gray-100 text-[11px] space-y-1 text-gray-600">
                          <p>🛠️ <strong>Skills Required:</strong> {job.skills}</p>
                          <p>💰 <strong>Budget:</strong> {job.budget}</p>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-[10px] text-purple-600 font-bold">Recruiting Active</span>
                        <button
                          disabled={job.applied}
                          onClick={() => {
                            const updated = crewJobs.map(j => j.id === job.id ? { ...j, applied: true } : j);
                            setCrewJobs(updated);
                            saveState("sn_film_crew", updated);
                            alert("Application received! Your technical resume & portfolio details are shared.");
                          }}
                          className={`text-xs font-extrabold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                            job.applied 
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                              : "bg-slate-900 hover:bg-black text-white shadow-xs"
                          }`}
                        >
                          {job.applied ? "Applied ✓" : "Apply Crew Position"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Crew job Form */}
                <form onSubmit={handlePostCrewSubmit} className="bg-slate-50 p-6 rounded-2xl border border-gray-100 space-y-4 text-xs">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wide">Recruit Production Crew</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Role Title</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={crewRoleName} onChange={e => setCrewRoleName(e.target.value)} placeholder="e.g. Editor / Sound Designer" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Compensation/Budget</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={crewBudget} onChange={e => setCrewBudget(e.target.value)} placeholder="e.g. ₹10,000 fixed / Project" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Expected Work Duration</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={crewDuration} onChange={e => setCrewDuration(e.target.value)} placeholder="e.g. 2 Weeks" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Skills Required</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={crewSkills} onChange={e => setCrewSkills(e.target.value)} placeholder="e.g. Premiere Pro, Color Grading" />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-gray-500">Job Description</label>
                      <textarea required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={crewDesc} onChange={e => setCrewDesc(e.target.value)} placeholder="Describe the scene scope, expectations and gear required..." />
                    </div>
                  </div>
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl cursor-pointer">
                    Post Recruiting Notice
                  </button>
                </form>
              </div>
            )}

            {/* 6. STUDENT FILM PROJECTS */}
            {activeTab === "student" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">Student & College Film Resources</h3>
                  <p className="text-xs text-gray-400 mt-1">Exclusive challenges, free camera-sharing databases, and guest industry mentors.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {studentProjects.map(proj => (
                    <div key={proj.id} className="bg-slate-50/50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
                      <div className="space-y-3">
                        <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase px-2 py-0.5 rounded">
                          {proj.type}
                        </span>
                        <h4 className="font-extrabold text-sm text-slate-800">{proj.title}</h4>
                        {proj.reward && <p className="text-xs text-emerald-600 font-extrabold">🎁 Award Pool: {proj.reward}</p>}
                        {proj.fee && <p className="text-xs text-indigo-600 font-extrabold">🔋 Rental Cost: {proj.fee}</p>}
                        {proj.mentor && <p className="text-xs text-indigo-600 font-extrabold">💡 Mentor: {proj.mentor}</p>}
                        <p className="text-xs text-gray-400 font-medium leading-relaxed">{proj.details || proj.location}</p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-gray-100">
                        <button
                          onClick={() => alert(`Registration confirmed for resource: ${proj.title}!`)}
                          className="w-full bg-slate-900 hover:bg-black text-white font-extrabold text-[10px] py-2 rounded-xl transition-all cursor-pointer"
                        >
                          Participate / Book Resource
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. DISCUSSION FORUM */}
            {activeTab === "forum" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-800">Campus Film Discussion Boards</h3>
                    <p className="text-xs text-gray-400 mt-1">Share tutorials, review gear, discuss writing, and share movie lists.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {forumPosts.map(post => (
                    <div key={post.id} className="bg-slate-50/50 p-5 rounded-2xl border border-gray-100 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <span className="bg-emerald-50 text-emerald-700 text-[9px] font-black uppercase px-2 py-0.5 rounded">
                            {post.board}
                          </span>
                          <h4 className="font-extrabold text-sm text-slate-800">{post.title}</h4>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-gray-400">by @{post.author}</span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">{post.content}</p>

                      <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 pt-2 border-t border-gray-100/50">
                        <button 
                          onClick={() => {
                            const updated = forumPosts.map(f => f.id === post.id ? { ...f, likes: f.likes + 1 } : f);
                            setForumPosts(updated);
                            saveState("sn_film_forum", updated);
                          }}
                          className="flex items-center gap-1 hover:text-emerald-600 cursor-pointer"
                        >
                          👍 Like ({post.likes})
                        </button>
                        <span>💬 Comments ({post.comments.length})</span>
                      </div>

                      {post.comments.length > 0 && (
                        <div className="bg-white p-3 rounded-xl border border-gray-100 space-y-2 text-[10px]">
                          {post.comments.map((comment, idx) => (
                            <p key={idx}><strong>@{comment.author}:</strong> {comment.text}</p>
                          ))}
                        </div>
                      )}

                      {/* Add comment input */}
                      <div className="flex items-center gap-2 pt-1 text-xs">
                        <input
                          type="text"
                          placeholder="Write comment..."
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              const target = e.target as HTMLInputElement;
                              if (!target.value.trim()) return;
                              const updated = forumPosts.map(f => f.id === post.id ? { 
                                ...f, 
                                comments: [...f.comments, { author: "Alex Mercer", text: target.value }] 
                              } : f);
                              setForumPosts(updated);
                              saveState("sn_film_forum", updated);
                              target.value = "";
                            }
                          }}
                          className="w-full bg-white border border-gray-200 rounded-lg p-1.5 focus:outline-none focus:border-emerald-500 text-[10px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Post on Board form */}
                <form onSubmit={handlePostForumSubmit} className="bg-slate-50 p-6 rounded-2xl border border-gray-100 space-y-4 text-xs">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wide">Create Discussion Thread</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Board Section</label>
                      <select className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={forumBoard} onChange={e => setForumBoard(e.target.value)}>
                        <option value="Film Making">Film Making & Directing</option>
                        <option value="Script Writing">Script Writing & Stories</option>
                        <option value="Acting Tips">Acting Tips & Auditions</option>
                        <option value="Editing Tutorials">Editing Tutorials & Software</option>
                        <option value="Music Production">Music Production & Instruments</option>
                        <option value="Equipment Reviews">Equipment & Camera Reviews</option>
                        <option value="Industry News">Industry News & Events</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-500">Thread Subject Title</label>
                      <input type="text" required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={forumTitle} onChange={e => setForumTitle(e.target.value)} placeholder="e.g. Best mic for capture of outdoor dialogs" />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-gray-500">Topic Message Content</label>
                      <textarea required className="w-full p-2 bg-white border border-gray-200 rounded-lg" value={forumContent} onChange={e => setForumContent(e.target.value)} placeholder="Explain your concept, question or tutorial in full details..." />
                    </div>
                  </div>
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl cursor-pointer">
                    Publish Discussion
                  </button>
                </form>
              </div>
            )}

            {/* 8. INBOX CHAT */}
            {activeTab === "messages" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">Inbox Private Chats</h3>
                  <p className="text-xs text-gray-400 mt-1">Discuss project specifics, schedules, budgets and roles with directors & actors.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border border-gray-100 rounded-2xl overflow-hidden bg-slate-50/50">
                  {/* Left contacts rail */}
                  <div className="bg-slate-50 p-4 border-r border-gray-100 space-y-2">
                    <h4 className="font-extrabold text-[10px] text-gray-400 uppercase tracking-wider mb-3">Recent Chats</h4>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-200 shadow-2xs cursor-pointer">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80" className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-slate-800">Rohan Sen</p>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </div>
                        <p className="text-[10px] text-gray-400 truncate w-32">Let's discuss timeline...</p>
                      </div>
                    </div>
                  </div>

                  {/* Conversation pane */}
                  <div className="lg:col-span-2 flex flex-col justify-between bg-white h-[400px]">
                    {/* Header */}
                    <div className="p-4 border-b border-gray-100 bg-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80" className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="text-xs font-black text-slate-800">Rohan Sen</p>
                          <p className="text-[9px] text-emerald-600 font-mono font-bold">Independent Director • Kolkata</p>
                        </div>
                      </div>
                    </div>

                    {/* Chat Bubble List */}
                    <div className="p-4 flex-1 overflow-y-auto space-y-3.5 text-xs">
                      {messages.map(msg => {
                        const isMe = msg.sender === "Alex Mercer";
                        return (
                          <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                            <div className={`p-3 rounded-2xl max-w-sm ${
                              isMe 
                                ? "bg-slate-900 text-white rounded-tr-none" 
                                : "bg-slate-100 text-slate-800 rounded-tl-none"
                            }`}>
                              <p className="font-medium leading-relaxed">{msg.text}</p>
                              <span className="block text-[8px] text-right text-gray-400 mt-1">{msg.time}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t border-gray-100 flex items-center gap-2 bg-slate-50">
                      <input
                        type="text"
                        placeholder="Write a private message or project invitation..."
                        className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500"
                        value={typedMessage}
                        onChange={e => setTypedMessage(e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter") handleSendMessage(); }}
                      />
                      <button
                        onClick={handleSendMessage}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl cursor-pointer shrink-0"
                      >
                        <Send size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 9. ADMIN PANEL */}
            {activeTab === "admin" && (
              <div className="space-y-6">
                <div className="bg-slate-950 text-white rounded-2xl p-6 border border-slate-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-base flex items-center gap-2">
                      <ShieldAlert className="text-rose-500" size={18} /> Admin Verification & Analytics Dashboard
                    </h3>
                    <p className="text-xs text-slate-400">Review project concepts, award optional verification badges, and manage reports.</p>
                  </div>
                  <span className="bg-rose-500/10 text-rose-400 text-[10px] font-black px-2.5 py-1 rounded border border-rose-500/20 font-mono">
                    SECURED ACCESS
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
                  <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Profiles Submitted</span>
                    <p className="text-2xl font-black text-slate-800 mt-1">{profiles.length}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Casting Gigs Listed</span>
                    <p className="text-2xl font-black text-emerald-600 mt-1">{castingCalls.length}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">IP Stories Registered</span>
                    <p className="text-2xl font-black text-indigo-600 mt-1">{ideas.length}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">System Spam Index</span>
                    <p className="text-2xl font-black text-teal-600 mt-1">0% (HEALTHY)</p>
                  </div>
                </div>

                {/* Moderation lists */}
                <div className="space-y-4">
                  <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-wide">Pending Badge verifications</h4>
                  <div className="border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100">
                    {profiles.map(p => (
                      <div key={p.id} className="p-4 bg-slate-50/20 flex flex-wrap items-center justify-between gap-4 text-xs">
                        <div className="flex items-center gap-3">
                          <img src={p.photo || undefined} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <p className="font-extrabold text-slate-800">{p.name} (@{p.username})</p>
                            <p className="text-[10px] text-gray-400">{p.roles.join(", ")} • Experience: {p.experience} Yrs</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                            p.verified 
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                              : "bg-amber-50 text-amber-700 border border-amber-100"
                          }`}>
                            {p.verified ? "Badge Active ✓" : "Pending Approval"}
                          </span>
                          {!p.verified && (
                            <button
                              onClick={() => {
                                const updated = profiles.map(prof => prof.id === p.id ? { ...prof, verified: true } : prof);
                                setProfiles(updated);
                                saveState("sn_film_profiles", updated);
                                alert(`Verified credentials! Badge is now active on ${p.name}'s card.`);
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer"
                            >
                              Approve Badge
                            </button>
                          )}
                          <button
                            onClick={() => {
                              const updated = profiles.filter(prof => prof.id !== p.id);
                              setProfiles(updated);
                              saveState("sn_film_profiles", updated);
                              alert("Profile removed / flagged as spam successfully.");
                            }}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 p-1.5 rounded-lg cursor-pointer"
                            title="Spam Moderation"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
