import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bell, 
  X, 
  CheckCheck, 
  FileText, 
  Calendar, 
  ShoppingBag, 
  Home, 
  Shirt, 
  Briefcase, 
  Trophy, 
  Award, 
  Coins,
  Filter
} from "lucide-react";
import { NotificationItem } from "../types";

interface Props {
  isOpen?: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigateTab?: (tabId: string) => void;
  onNavigate?: (tabId: string) => void;
}

export default function NotificationsCenterModal({
  isOpen = true,
  onClose,
  notifications,
  onMarkRead,
  onMarkAllRead,
  onNavigateTab,
  onNavigate
}: Props) {
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const handleNav = (tabId: string) => {
    if (onNavigate) onNavigate(tabId);
    if (onNavigateTab) onNavigateTab(tabId);
  };

  if (!isOpen) return null;

  const getCategoryIcon = (category: NotificationItem["category"]) => {
    switch (category) {
      case "academic": return <FileText size={16} className="text-blue-400" />;
      case "social": return <Calendar size={16} className="text-pink-400" />;
      case "marketplace": return <ShoppingBag size={16} className="text-emerald-400" />;
      case "pg": return <Home size={16} className="text-teal-400" />;
      case "laundry": return <Shirt size={16} className="text-cyan-400" />;
      case "jobs": return <Briefcase size={16} className="text-indigo-400" />;
      case "quiz": return <Trophy size={16} className="text-amber-400" />;
      case "rewards": return <Coins size={16} className="text-yellow-400" />;
      default: return <Bell size={16} className="text-purple-400" />;
    }
  };

  const filtered = filterCategory === "all"
    ? notifications
    : notifications.filter(n => n.category === filterCategory);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-end p-2 sm:p-4">
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 300, opacity: 0 }}
        className="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-md h-[90vh] shadow-2xl flex flex-col text-slate-100 relative overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Bell className="text-blue-400" size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Notifications Center</h3>
              <p className="text-[11px] text-slate-400">{unreadCount} unread announcements</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllRead}
                className="text-[11px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20 cursor-pointer"
                title="Mark all as read"
              >
                <CheckCheck size={12} /> Mark All Read
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-3 border-b border-slate-800 bg-slate-900/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {["all", "academic", "jobs", "quiz", "marketplace", "laundry", "pg", "rewards"].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all ${
                filterCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800/80 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No notifications found in this category.
            </div>
          ) : (
            filtered.map(item => (
              <div
                key={item.id}
                onClick={() => {
                  onMarkRead(item.id);
                  if (item.hubTarget) {
                    onNavigateTab(item.hubTarget);
                    onClose();
                  }
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-3 ${
                  item.read
                    ? "bg-slate-950/60 border-slate-800/60 opacity-80 hover:opacity-100"
                    : "bg-slate-950 border-blue-500/30 shadow-md shadow-blue-500/5 hover:border-blue-500/60"
                }`}
              >
                <div className="shrink-0 pt-0.5">{getCategoryIcon(item.category)}</div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{item.title}</span>
                    {!item.read && <span className="h-2 w-2 rounded-full bg-red-500 shrink-0" />}
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed">{item.desc}</p>

                  <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                    <span>{item.time}</span>
                    {item.hubTarget && (
                      <span className="text-blue-400 font-bold hover:underline">Open Hub →</span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
