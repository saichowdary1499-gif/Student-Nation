import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Play, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  Clock, 
  GraduationCap, 
  Video, 
  Search, 
  Filter, 
  Star,
  Bot
} from "lucide-react";
import { ReferenceVideo } from "../types";

const INITIAL_VIDEOS: ReferenceVideo[] = [
  {
    id: "vid-1",
    title: "Complete Data Structures & Trees Crash Course",
    branch: "Computer Science & Engineering",
    semester: 3,
    subject: "Data Structures & Algorithms",
    chapter: "Trees & Binary Search Trees",
    concept: "BST Traversal & Balance Operations",
    youtubeUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
    youtubeId: "RBSGKlAvoiM",
    duration: "42 mins",
    instructor: "Prof. N. K. Sharma (IIT Delhi Faculty)",
    rating: 4.9,
    bookmarked: false,
    watchProgress: 75,
    aiSummary: "Explains Binary Search Trees (BST), AVL rotations, In-order, Pre-order, and Post-order tree traversals with visual memory diagrams."
  },
  {
    id: "vid-2",
    title: "Neural Networks & Backpropagation In-Depth",
    branch: "AI & Machine Learning",
    semester: 5,
    subject: "Deep Learning & Neural Networks",
    chapter: "Gradient Descent & Backpropagation",
    concept: "Chain Rule & Weight Updates",
    youtubeUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
    youtubeId: "aircAruvnKk",
    duration: "35 mins",
    instructor: "Dr. Ananya Roy (AI Research Director)",
    rating: 4.8,
    bookmarked: true,
    watchProgress: 40,
    aiSummary: "Step-by-step mathematical derivation of backpropagation error computation using vector calculus and activation derivatives."
  },
  {
    id: "vid-3",
    title: "Operating Systems - Deadlocks & Banker's Algorithm",
    branch: "Computer Science & Engineering",
    semester: 4,
    subject: "Operating Systems",
    chapter: "Process Synchronization & Deadlocks",
    concept: "Banker's Safety Algorithm",
    youtubeUrl: "https://www.youtube.com/watch?v=7g1A-7A-8z4",
    youtubeId: "7g1A-7A-8z4",
    duration: "28 mins",
    instructor: "Prof. S. R. Varma",
    rating: 4.7,
    bookmarked: false,
    watchProgress: 10,
    aiSummary: "Interactive simulation of process deadlock prevention, resource allocation graph cycles, and Banker's algorithm safe sequence checks."
  },
  {
    id: "vid-4",
    title: "Digital Electronics - Microprocessor 8085 Architecture",
    branch: "Electronics & Communication",
    semester: 4,
    subject: "Microprocessors & Microcontrollers",
    chapter: "8085 Architecture",
    concept: "ALU, Registers & Bus Timings",
    youtubeUrl: "https://www.youtube.com/watch?v=iiBC-m4m-5A",
    youtubeId: "iiBC-m4m-5A",
    duration: "50 mins",
    instructor: "Prof. V. K. Reddy (ECE Dept)",
    rating: 4.6,
    bookmarked: false,
    watchProgress: 0,
    aiSummary: "Pin configuration, accumulator logic, flag registers, and instruction execution cycle timings for Intel 8085."
  }
];

export default function ReferenceVideosHub() {
  const [videos, setVideos] = useState<ReferenceVideo[]>(INITIAL_VIDEOS);
  const [selectedBranch, setSelectedBranch] = useState("Computer Science & Engineering");
  const [selectedSem, setSelectedSem] = useState<number>(3);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAiVideo, setSelectedAiVideo] = useState<ReferenceVideo | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const toggleBookmark = (id: string) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, bookmarked: !v.bookmarked } : v));
  };

  const filteredVideos = videos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="reference-videos-hub">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-red-950 via-slate-900 to-rose-950 p-6 sm:p-8 border border-red-900/60 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-mono font-bold uppercase tracking-wider border border-red-500/30">
              Curated Video Study Vault
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
              <Video className="text-red-400" /> Reference Videos Study Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Curated lectures, faculty recommendations, chapter-wise video breakdowns, and instant AI concept explanations.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search topic, concept, subject..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs w-full md:w-auto">
          <select
            value={selectedBranch}
            onChange={e => setSelectedBranch(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-200 font-bold rounded-xl p-2 focus:outline-none"
          >
            <option value="Computer Science & Engineering">Computer Science & Engineering</option>
            <option value="AI & Machine Learning">AI & Machine Learning</option>
            <option value="Electronics & Communication">Electronics & Communication</option>
          </select>

          <select
            value={selectedSem}
            onChange={e => setSelectedSem(Number(e.target.value))}
            className="bg-slate-950 border border-slate-800 text-slate-200 font-bold rounded-xl p-2 focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
              <option key={s} value={s}>Semester {s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredVideos.map(vid => (
          <motion.div
            key={vid.id}
            whileHover={{ y: -3 }}
            className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4 hover:border-red-500/50 transition-all group relative overflow-hidden"
          >
            {/* Embedded YouTube or Thumbnail Preview */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-video flex items-center justify-center">
              {activeVideoId === vid.id ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${vid.youtubeId}?autoplay=1`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div 
                  onClick={() => setActiveVideoId(vid.id)}
                  className="relative w-full h-full bg-cover bg-center cursor-pointer flex items-center justify-center group/play"
                  style={{ backgroundImage: `url(https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg)` }}
                >
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs group-hover/play:bg-slate-950/40 transition-all" />
                  <div className="relative z-10 h-14 w-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl shadow-red-600/40 group-hover/play:scale-110 transition-transform">
                    <Play size={24} className="fill-white ml-1" />
                  </div>
                  <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono font-bold text-white">
                    {vid.duration}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-red-400 font-mono font-bold text-[11px] uppercase">{vid.subject}</span>
                <button
                  onClick={() => toggleBookmark(vid.id)}
                  className="text-slate-400 hover:text-amber-400 p-1 cursor-pointer"
                  title="Bookmark Video"
                >
                  {vid.bookmarked ? <BookmarkCheck size={18} className="text-amber-400 fill-amber-400" /> : <Bookmark size={18} />}
                </button>
              </div>

              <h3 className="text-base font-extrabold text-white group-hover:text-red-400 transition-colors">
                {vid.title}
              </h3>
              <p className="text-xs text-slate-400 font-semibold">{vid.chapter} • <span className="text-slate-300">{vid.concept}</span></p>

              {/* Progress Bar */}
              <div className="pt-2 space-y-1">
                <div className="flex justify-between text-[10px] font-mono font-bold text-slate-400">
                  <span>Watch Progress: {vid.watchProgress}%</span>
                  <span>{vid.instructor}</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: `${vid.watchProgress}%` }} />
                </div>
              </div>

              {/* AI Explanation Button */}
              <div className="pt-3 flex justify-between items-center border-t border-slate-800/80">
                <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Star size={13} className="fill-amber-400" /> {vid.rating} Rating
                </span>

                <button
                  onClick={() => setSelectedAiVideo(vid)}
                  className="bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30 text-xs font-extrabold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Sparkles size={13} />
                  <span>Explain Concept with AI</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Concept Explanation Modal */}
      {selectedAiVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-lg w-full text-slate-100 space-y-4 shadow-2xl relative"
          >
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="text-purple-400" size={20} />
                <div>
                  <h3 className="text-base font-black text-white">AI Concept Breakdown</h3>
                  <p className="text-xs text-slate-400">{selectedAiVideo.concept}</p>
                </div>
              </div>
              <button onClick={() => setSelectedAiVideo(null)} className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 cursor-pointer">
                ✕
              </button>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs leading-relaxed text-slate-200 space-y-2">
              <p className="font-bold text-purple-300">Summary & Key Takeaways:</p>
              <p>{selectedAiVideo.aiSummary}</p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedAiVideo(null)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-md cursor-pointer"
              >
                Got It, Thanks!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
