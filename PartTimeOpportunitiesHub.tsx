import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  Bookmark, 
  BookmarkCheck, 
  Search, 
  Filter, 
  Send, 
  Building2, 
  Award, 
  Sparkles, 
  FileText, 
  ChevronRight,
  ShieldCheck,
  UserCheck
} from "lucide-react";
import { PartTimeJob, JobApplication, UserLocation } from "../types";
import LocationSelectorBar, { CAMPUS_LOCATIONS } from "./LocationSelectorBar";

const INITIAL_JOBS: PartTimeJob[] = [
  {
    id: "job-1",
    title: "AI & Data Science Student Intern",
    company: "InnoTech Labs Hyderabad",
    category: "Internship",
    stipend: "₹18,000 / month",
    monthlyPay: 18000,
    location: "Gachibowli Tech Campus, Hyderabad",
    distanceKm: 1.2,
    workType: "Hybrid",
    verifiedEmployer: true,
    postedTime: "2 hours ago",
    description: "Assist our machine learning team in building custom NLP models and dataset pipeline processing. Ideal for CSE/AI-ML students.",
    requirements: ["Python Basics", "Pandas & NumPy", "Good problem solving"],
    duration: "3 Months",
    saved: false
  },
  {
    id: "job-2",
    title: "Mathematics & Physics Home Tutor",
    company: "BrightMind Tuitions",
    category: "Tuition",
    stipend: "₹12,000 / month",
    monthlyPay: 12000,
    location: "Madhapur Student Hub, Hyderabad",
    distanceKm: 2.5,
    workType: "On-site",
    verifiedEmployer: true,
    postedTime: "5 hours ago",
    description: "Teach Grade 9-10 CBSE students Mathematics and Science 3 days a week (6 PM to 7:30 PM).",
    requirements: ["Strong High School Maths", "Patience", "Local resident"],
    duration: "6 Months",
    saved: false
  },
  {
    id: "job-3",
    title: "Campus Lead Ambassador",
    company: "Unstop / GeeksforGeeks",
    category: "Campus Ambassador",
    stipend: "₹8,000 / month + Perks",
    monthlyPay: 8000,
    location: "Velagapudi University Zone, Vijayawada",
    distanceKm: 0.8,
    workType: "Remote",
    verifiedEmployer: true,
    postedTime: "1 day ago",
    description: "Promote campus hackathons, distribute event passes, and organize student coding workshops across departments.",
    requirements: ["Good communication", "Active in college clubs", "Social media presence"],
    duration: "4 Months",
    saved: false
  },
  {
    id: "job-4",
    title: "React Frontend Freelance Developer",
    company: "Starlight Digital Studio",
    category: "Freelance",
    stipend: "₹25,000 / project",
    monthlyPay: 25000,
    location: "Koramangala College Street, Bengaluru",
    distanceKm: 3.1,
    workType: "Remote",
    verifiedEmployer: true,
    postedTime: "1 day ago",
    description: "Build 5 responsive landing pages using React 18, Tailwind CSS, and Framer Motion for client web portals.",
    requirements: ["React & TypeScript", "Tailwind CSS", "GitHub portfolio"],
    duration: "2 Weeks",
    saved: false
  },
  {
    id: "job-5",
    title: "Campus Fest Event Volunteer Manager",
    company: "Student Nation Annual Fest",
    category: "Volunteer",
    stipend: "₹5,000 Certificate + Food Pass",
    monthlyPay: 5000,
    location: "Gachibowli Tech Campus, Hyderabad",
    distanceKm: 0.4,
    workType: "On-site",
    verifiedEmployer: true,
    postedTime: "3 hours ago",
    description: "Manage guest welcome desks, stage scheduling, and participant registration during the national tech fest.",
    requirements: ["Leadership", "Teamwork", "Punctuality"],
    duration: "3 Days",
    saved: false
  },
  {
    id: "job-6",
    title: "Reels & YouTube Content Creator",
    company: "Campus Vibe Media",
    category: "Content Creation",
    stipend: "₹15,000 / month",
    monthlyPay: 15000,
    location: "Madhapur Student Hub, Hyderabad",
    distanceKm: 1.9,
    workType: "Hybrid",
    verifiedEmployer: false,
    postedTime: "4 hours ago",
    description: "Script and edit short 30-sec educational reels and campus life videos for YouTube Shorts & Instagram.",
    requirements: ["CapCut / Premiere Pro", "Creative scriptwriting", "On-camera confidence"],
    duration: "Ongoing",
    saved: false
  }
];

export default function PartTimeOpportunitiesHub() {
  const [jobs, setJobs] = useState<PartTimeJob[]>(INITIAL_JOBS);
  const [activeTab, setActiveTab] = useState<"explore" | "applications">("explore");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"distance" | "salary">("distance");
  const [currentLocation, setCurrentLocation] = useState<UserLocation>(CAMPUS_LOCATIONS[0]);
  
  // Modal Apply States
  const [selectedJob, setSelectedJob] = useState<PartTimeJob | null>(null);
  const [applicantNote, setApplicantNote] = useState("");
  const [resumeName, setResumeName] = useState("Alex_Mercer_Tech_Resume_2026.pdf");
  const [applications, setApplications] = useState<JobApplication[]>([
    {
      id: "app-1",
      jobId: "job-1",
      jobTitle: "AI & Data Science Student Intern",
      company: "InnoTech Labs Hyderabad",
      appliedDate: "Yesterday",
      status: "Shortlisted",
      resumeName: "Alex_Mercer_Tech_Resume_2026.pdf"
    }
  ]);

  const toggleSave = (jobId: string) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, saved: !j.saved } : j));
  };

  const filteredJobs = useMemo(() => {
    return jobs
      .filter(j => {
        const matchesCategory = categoryFilter === "All" || j.category === categoryFilter;
        const matchesSearch = j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          j.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "distance") return a.distanceKm - b.distanceKm;
        return b.monthlyPay - a.monthlyPay;
      });
  }, [jobs, categoryFilter, searchQuery, sortBy]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      appliedDate: "Just Now",
      status: "Applied",
      resumeName
    };

    setApplications([newApp, ...applications]);
    setSelectedJob(null);
    setApplicantNote("");
    alert(`🎉 Application successfully submitted to ${selectedJob.company}! Check 'My Applications' tab for status.`);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="parttime-hub">
      {/* Top Header Card with 3D Glass Cyber Styling */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D162B] via-[#0A0F1D] to-[#120B2E] p-6 sm:p-8 border border-cyan-500/30 shadow-[0_15px_40px_-15px_rgba(0,240,255,0.18)]">
        {/* 3D Glowing Ambient Lights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3.5 py-1 rounded-full bg-cyan-500/15 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider border border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.25)] flex items-center gap-1.5">
                <Sparkles size={13} className="text-cyan-400 animate-spin-slow" /> Verified Student Gigs
              </span>
              <span className="text-xs text-slate-300 font-mono flex items-center gap-1 bg-slate-800/80 px-2.5 py-0.5 rounded-full border border-slate-700">
                ⚡ Real-time GPS Location
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white flex items-center gap-3 tracking-tight">
              <Briefcase className="text-cyan-400 drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]" size={32} />
              <span>Part-time Opportunities & Gigs</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed font-medium">
              Earn stipends, build real experience, and work flexible hours with verified campus employers, local startups, and freelance clients.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-[#0F172A]/90 p-4 rounded-2xl border border-cyan-500/30 shadow-lg backdrop-blur-md">
            <span className="text-xs font-bold text-cyan-400 font-mono flex items-center gap-1">
              <MapPin size={14} /> Location:
            </span>
            <LocationSelectorBar currentLocation={currentLocation} onLocationChange={setCurrentLocation} />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex items-center gap-3 border-t border-slate-800/80 pt-5">
          <button
            onClick={() => setActiveTab("explore")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "explore"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-extrabold shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105"
                : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700/80"
            }`}
          >
            <Briefcase size={15} />
            <span>Explore Opportunities ({filteredJobs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("applications")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "applications"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-extrabold shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105"
                : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700/80"
            }`}
          >
            <FileText size={15} />
            <span>My Applications ({applications.length})</span>
          </button>
        </div>
      </div>

      {activeTab === "explore" && (
        <div className="space-y-6">
          {/* Controls & Filter Bar */}
          <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search job title, company, or skills..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {["All", "Internship", "Tuition", "Campus Ambassador", "Freelance", "Volunteer", "Content Creation"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800/80 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Toggle */}
            <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Sort By:</span>
              <button
                onClick={() => setSortBy(sortBy === "distance" ? "salary" : "distance")}
                className="bg-slate-800 border border-slate-700/80 text-blue-400 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
              >
                <Filter size={12} />
                <span>{sortBy === "distance" ? "Nearest First (GPS)" : "Highest Stipend"}</span>
              </button>
            </div>
          </div>

          {/* Job Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <motion.div
                key={job.id}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/80 shadow-xl flex flex-col justify-between hover:border-blue-500/50 transition-all group"
              >
                <div className="space-y-4">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 text-[10px] font-mono font-bold uppercase border border-blue-500/20">
                      {job.category}
                    </span>

                    <div className="flex items-center gap-2">
                      {job.verifiedEmployer && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20" title="Employer background verified by Student Nation">
                          <ShieldCheck size={12} /> Verified
                        </span>
                      )}
                      <button
                        onClick={() => toggleSave(job.id)}
                        className="text-slate-400 hover:text-amber-400 transition-colors p-1"
                        title="Save Job"
                      >
                        {job.saved ? <BookmarkCheck size={18} className="text-amber-400 fill-amber-400" /> : <Bookmark size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Title & Company */}
                  <div>
                    <h3 className="text-base font-extrabold text-white group-hover:text-blue-400 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1 font-semibold">
                      <Building2 size={13} className="text-slate-500" /> {job.company}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {job.description}
                  </p>

                  {/* Key Info Pills */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/60">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                      <DollarSign size={14} />
                      <span className="truncate">{job.stipend}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                      <MapPin size={13} className="text-blue-400" />
                      <span>{job.distanceKm} km away</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Clock size={12} />
                      <span>{job.postedTime}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Briefcase size={12} />
                      <span>{job.workType} • {job.duration}</span>
                    </div>
                  </div>

                  {/* Requirements tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.requirements.map((req, idx) => (
                      <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-md">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <div className="pt-5 mt-4 border-t border-slate-800">
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20 active:scale-95 cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Applications Tracking Tab */}
      {activeTab === "applications" && (
        <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-black text-white">Tracked Applications</h2>
              <p className="text-xs text-slate-400">Real-time status updates from campus recruiters & clients.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-mono font-bold">
              {applications.length} Total Applied
            </span>
          </div>

          <div className="space-y-4">
            {applications.map(app => (
              <div key={app.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-white">{app.jobTitle}</span>
                    <span className="text-xs text-slate-400">• {app.company}</span>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-2">
                    <span>Applied: {app.appliedDate}</span>
                    <span>• Resume used: <strong className="text-slate-300">{app.resumeName}</strong></span>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${
                    app.status === "Shortlisted" || app.status === "Accepted"
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : app.status === "Interview Scheduled"
                      ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                      : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                  }`}>
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 max-w-lg w-full text-slate-100 space-y-5 shadow-2xl relative"
          >
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-blue-400 uppercase">Submit Application</span>
                <h3 className="text-lg font-black text-white">{selectedJob.title}</h3>
                <p className="text-xs text-slate-400">{selectedJob.company} • {selectedJob.stipend}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Select Resume Version</label>
                <select
                  value={resumeName}
                  onChange={e => setResumeName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
                >
                  <option value="Alex_Mercer_Tech_Resume_2026.pdf">Alex_Mercer_Tech_Resume_2026.pdf (ATS Verified)</option>
                  <option value="Alex_Mercer_Fresher_Academic.pdf">Alex_Mercer_Fresher_Academic.pdf</option>
                  <option value="Alex_Mercer_Internship_Specialist.pdf">Alex_Mercer_Internship_Specialist.pdf</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Why are you a good fit? (Optional Note)</label>
                <textarea
                  rows={3}
                  value={applicantNote}
                  onChange={e => setApplicantNote(e.target.value)}
                  placeholder="Mention your relevant skill sets, availability hours, or past projects..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>Distance from current location:</span>
                <span className="font-mono font-bold text-emerald-400">{selectedJob.distanceKm} km (~5 mins away)</span>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-slate-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Submit Application</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
