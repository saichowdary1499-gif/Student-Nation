import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Trophy, 
  Flame, 
  Coins, 
  Award, 
  CheckCircle2, 
  Clock, 
  Target, 
  Sparkles, 
  ChevronRight,
  Gift
} from "lucide-react";
import { ChallengeItem, UserStats } from "../types";

interface Props {
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  unlockBadge: (badgeId: string) => void;
}

const INITIAL_CHALLENGES: ChallengeItem[] = [
  {
    id: "ch-1",
    title: "Daily Academic Starter",
    desc: "Solve 1 quiz question or view 1 study reference video in Education Hub.",
    type: "daily",
    rewardCoins: 50,
    rewardXp: 100,
    progress: 1,
    maxProgress: 1,
    claimed: false,
    expiresIn: "14 hours remaining"
  },
  {
    id: "ch-2",
    title: "Career Hustler",
    desc: "Apply to at least 1 Part-time job or freelance opportunity.",
    type: "daily",
    rewardCoins: 80,
    rewardXp: 150,
    progress: 1,
    maxProgress: 1,
    claimed: false,
    expiresIn: "14 hours remaining"
  },
  {
    id: "ch-3",
    title: "Resume Masterclass",
    desc: "Generate or update an ATS Resume in Resume Creation Hub.",
    type: "weekly",
    rewardCoins: 150,
    rewardXp: 300,
    progress: 1,
    maxProgress: 1,
    claimed: false,
    expiresIn: "4 days remaining"
  },
  {
    id: "ch-4",
    title: "Mega Quiz Champion",
    desc: "Participate in the Twice-Weekly Mega Quiz and score 80% or higher.",
    type: "weekly",
    rewardCoins: 250,
    rewardXp: 500,
    progress: 0,
    maxProgress: 1,
    claimed: false,
    expiresIn: "5 days remaining"
  },
  {
    id: "ch-5",
    title: "Monthly Campus Ecosystem Pioneer",
    desc: "Rent 1 textbook, book 1 laundry pickup, and submit 1 feedback item.",
    type: "monthly",
    rewardCoins: 500,
    rewardXp: 1000,
    progress: 2,
    maxProgress: 3,
    claimed: false,
    expiresIn: "18 days remaining"
  }
];

export default function ChallengesHub({ userStats, setUserStats, unlockBadge }: Props) {
  const [challenges, setChallenges] = useState<ChallengeItem[]>(INITIAL_CHALLENGES);
  const [filterType, setFilterType] = useState<"all" | "daily" | "weekly" | "monthly">("all");

  const claimReward = (id: string) => {
    const item = challenges.find(c => c.id === id);
    const progress = item?.progress ?? item?.currentCount ?? 0;
    const maxProgress = item?.maxProgress ?? item?.targetCount ?? 1;
    const coins = item?.rewardCoins ?? item?.coinReward ?? 50;
    const xp = item?.rewardXp ?? item?.xpReward ?? 100;

    if (!item || item.claimed || progress < maxProgress) return;

    setChallenges(prev => prev.map(c => c.id === id ? { ...c, claimed: true } : c));
    setUserStats(prev => ({
      ...prev,
      coins: prev.coins + coins,
      xp: prev.xp + xp
    }));

    unlockBadge("challenge-hero");
    alert(`🎉 Claimed ${coins} Coins & ${xp} XP for completing '${item.title}'!`);
  };

  const filtered = filterType === "all" ? challenges : challenges.filter(c => c.type === filterType);

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="challenges-hub">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-amber-950 via-slate-900 to-orange-950 p-6 sm:p-8 border border-amber-900/60 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider border border-amber-500/30">
              Gamified Quests & Rewards Economy
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
              <Trophy className="text-amber-400" /> Student Quests & Challenges
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Complete daily, weekly, and monthly campus quests to earn coins, unlock XP levels, and climb the leaderboard!
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2">
              <Coins className="text-amber-400" size={24} />
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">My Coins</span>
                <p className="text-lg font-black text-amber-400">{userStats.coins}</p>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-800" />

            <div className="flex items-center gap-2">
              <Flame className="text-orange-400" size={24} />
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">XP Level</span>
                <p className="text-lg font-black text-orange-400">{userStats.level} ({userStats.xp} XP)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 flex items-center gap-2 border-t border-slate-800/80 pt-4">
          {["all", "daily", "weekly", "monthly"].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider font-mono cursor-pointer transition-all ${
                filterType === t
                  ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                  : "bg-slate-800/60 text-slate-400 hover:text-white"
              }`}
            >
              {t} Quests
            </button>
          ))}
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => {
          const prog = item.progress ?? item.currentCount ?? 0;
          const maxProg = item.maxProgress ?? item.targetCount ?? 1;
          const coins = item.rewardCoins ?? item.coinReward ?? 50;
          const xp = item.rewardXp ?? item.xpReward ?? 100;
          const isComplete = prog >= maxProg;
          const qType = item.type ?? item.category ?? "Daily";

          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between space-y-4 hover:border-amber-500/50 transition-all relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-mono font-bold uppercase border border-amber-500/20">
                    {qType} Quest
                  </span>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                    <Clock size={11} /> {item.expiresIn ?? "Active"}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.desc}</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1 pt-2">
                  <div className="flex justify-between text-[11px] font-mono font-bold">
                    <span className="text-slate-400">Progress</span>
                    <span className={isComplete ? "text-emerald-400" : "text-amber-400"}>
                      {prog} / {maxProg}
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${isComplete ? "bg-emerald-500" : "bg-amber-500"}`}
                      style={{ width: `${Math.min(100, (prog / maxProg) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Rewards */}
                <div className="flex items-center gap-3 text-xs font-bold pt-1">
                  <span className="flex items-center gap-1 text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg">
                    <Coins size={14} /> +{coins} Coins
                  </span>
                  <span className="flex items-center gap-1 text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-lg">
                    <Flame size={14} /> +{xp} XP
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                {item.claimed ? (
                  <button
                    disabled
                    className="w-full bg-slate-800 text-slate-500 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed"
                  >
                    <CheckCircle2 size={14} /> Claimed
                  </button>
                ) : (
                  <button
                    onClick={() => claimReward(item.id)}
                    disabled={!isComplete}
                    className={`w-full text-xs font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isComplete
                        ? "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 active:scale-95"
                        : "bg-slate-800/80 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    <Gift size={14} />
                    <span>{isComplete ? "Claim Quest Rewards!" : "In Progress"}</span>
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
