import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  MessageSquarePlus, 
  Star, 
  Send, 
  CheckCircle2, 
  Clock, 
  Bug, 
  Sparkles, 
  Layout, 
  UserX, 
  ShieldCheck,
  MessageCircle
} from "lucide-react";
import { FeedbackItem } from "../types";

const INITIAL_FEEDBACKS: FeedbackItem[] = [
  {
    id: "fb-1",
    userName: "Rahul Varma",
    category: "Feature Request",
    title: "Add Dark/Light Mode Preference Memory across Devices",
    description: "The dark mode toggle is great! Would love if it syncs across multiple browser sessions automatically.",
    rating: 5,
    isAnonymous: false,
    submittedAt: "2 days ago",
    status: "Implemented",
    adminReply: "Thanks Rahul! We have persisted theme preferences into local state."
  },
  {
    id: "fb-2",
    userName: "Anonymous Student",
    category: "UI Feedback",
    title: "PDF Rental Timer Visual Notification Bar",
    description: "Adding countdown timers in profile for rented semester books makes it super clear when access expires.",
    rating: 5,
    isAnonymous: true,
    submittedAt: "Yesterday",
    status: "In Progress",
    adminReply: "Great suggestion! Active rentals now highlight remaining days in My Profile."
  }
];

export default function FeedbackHub() {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>(INITIAL_FEEDBACKS);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<FeedbackItem["category"]>("Feature Request");
  const [rating, setRating] = useState(5);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newFb: FeedbackItem = {
      id: `fb-${Date.now()}`,
      userName: isAnonymous ? "Anonymous Student" : "Alex Mercer",
      category,
      title,
      description,
      rating,
      isAnonymous,
      submittedAt: "Just Now",
      status: "Under Review"
    };

    setFeedbacks([newFb, ...feedbacks]);
    setTitle("");
    setDescription("");
    alert("🎉 Thank you! Your feedback has been submitted for Admin Review.");
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="feedback-hub">
      {/* Top Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-950 via-slate-900 to-fuchsia-950 p-6 sm:p-8 border border-violet-900/60 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-400 text-xs font-mono font-bold uppercase tracking-wider border border-violet-500/30">
              Student Community Voice
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
              <MessageSquarePlus className="text-violet-400" /> Feedback & Suggestions Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Help us shape Student Nation! Report bugs, request new features, rate campus services, or leave anonymous feedback.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Feedback Submission Form */}
        <div className="lg:col-span-1 bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-5">
          <h2 className="text-lg font-black text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <Sparkles className="text-violet-400" size={18} /> Submit Feedback
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Feedback Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-violet-500"
              >
                <option value="Feature Request">💡 Feature Request</option>
                <option value="Bug Report">🐛 Bug Report</option>
                <option value="UI Feedback">🎨 UI & Design Feedback</option>
                <option value="Service Feedback">🧺 Service & Hostel Feedback</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Add dark mode preference memory"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Detailed Description</label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Explain what you noticed or what feature would make your campus life easier..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Overall Rating</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer text-amber-400"
                  >
                    <Star size={20} className={star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-700"} />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
              <input
                type="checkbox"
                id="anon"
                checked={isAnonymous}
                onChange={e => setIsAnonymous(e.target.checked)}
                className="rounded text-violet-500 focus:ring-0 cursor-pointer"
              />
              <label htmlFor="anon" className="text-slate-300 font-semibold cursor-pointer flex items-center gap-1.5">
                <UserX size={14} className="text-slate-400" /> Submit Anonymously
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-extrabold text-xs py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <Send size={14} />
              <span>Submit Suggestion</span>
            </button>
          </form>
        </div>

        {/* Feedback Tracker List */}
        <div className="lg:col-span-2 bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-black text-white">Submitted Suggestions & Status</h2>
              <p className="text-xs text-slate-400">Track real-time admin responses & development progress.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-400 text-xs font-mono font-bold">
              {feedbacks.length} Feedback Records
            </span>
          </div>

          <div className="space-y-4">
            {feedbacks.map(fb => (
              <div key={fb.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-violet-500/10 text-violet-400 text-[10px] font-mono font-bold border border-violet-500/20">
                    {fb.category}
                  </span>

                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${
                    fb.status === "Implemented" || fb.status === "Resolved"
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : fb.status === "In Progress"
                      ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                      : "bg-slate-800 text-slate-300 border-slate-700"
                  }`}>
                    {fb.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-white">{fb.title}</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{fb.description}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
                  <span>By: <strong className="text-slate-300">{fb.userName}</strong> • {fb.submittedAt}</span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(fb.rating)].map((_, i) => (
                      <Star key={i} size={11} className="fill-amber-400" />
                    ))}
                  </div>
                </div>

                {fb.adminReply && (
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
                    <p className="font-bold text-violet-400 flex items-center gap-1.5">
                      <ShieldCheck size={13} /> Admin Response:
                    </p>
                    <p className="text-slate-300">{fb.adminReply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
