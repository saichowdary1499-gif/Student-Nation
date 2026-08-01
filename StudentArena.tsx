import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { UserStats } from "../types";
import { Sparkles, Trophy, Play, CheckCircle, XCircle, Gift, RefreshCw, Zap, Clock, Film, Award, BookOpen, AlertCircle, Grid, HelpCircle, Eye } from "lucide-react";

interface Props {
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  unlockBadge: (badgeId: string) => void;
}

// 1. GUESS MOVIE QUESTIONS WITH POSTER IMAGES
const GUESS_MOVIE_QUESTIONS = [
  {
    question: "Which high-octane 2021 blockbuster features this red sandalwood forest backdrop?",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    options: ["Pushpa: The Rise", "Rangasthalam", "Ala Vaikunthapurramuloo", "Sarkaru Vaari Paata"],
    correctAnswer: 0,
    explanation: "Pushpa: The Rise (2021) centers on red sandalwood smuggling in the Seshachalam forests of Andhra Pradesh."
  },
  {
    question: "Identify the movie showcasing this ancient royal kingdom and giant golden crown motif:",
    image: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=600&q=80",
    options: ["Bimbisara", "Baahubali: The Beginning", "Magadheera", "Rudhramadevi"],
    correctAnswer: 1,
    explanation: "Baahubali: The Beginning (2015) is S.S. Rajamouli's epic masterpiece showing the kingdom of Mahishmati."
  }
];

// 2. GUESS ACTOR QUESTIONS
const GUESS_ACTOR_QUESTIONS = [
  {
    question: "Which legendary superstar, famously known as the 'Megastar', starred in the blockbuster Indra (2002)?",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    options: ["Chiranjeevi", "Nagarjuna", "Balakrishna", "Venkatesh"],
    correctAnswer: 0,
    explanation: "Megastar Chiranjeevi is the iconic face of Indra, one of the highest-grossing Telugu films of its era."
  },
  {
    question: "Who played the dual roles of Ram and Bheem's fierce companions in the global hit RRR?",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    options: ["NTR Jr. & Ram Charan", "Prabhas & Rana", "Allu Arjun & Ram Charan", "Mahesh Babu & Pawan Kalyan"],
    correctAnswer: 0,
    explanation: "NTR Jr. (Komaram Bheem) and Ram Charan (Alluri Sitarama Raju) delivered legendary performances under S.S. Rajamouli's direction."
  }
];

// 3. GUESS SONG QUESTIONS
const GUESS_SONG_QUESTIONS = [
  {
    question: "Which Oscar-winning high-energy dance anthem is represented by this classic microphone & vintage background?",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
    options: ["Naatu Naatu", "Ramuloo Ramulaa", "Oo Antava Mava", "Dheemthana"],
    correctAnswer: 0,
    explanation: "'Naatu Naatu' from RRR won the Academy Award for Best Original Song in 2023, composed by M. M. Keeravani."
  }
];

// 4. GUESS DIALOGUE QUESTIONS
const GUESS_DIALOGUE_QUESTIONS = [
  {
    question: "Who delivered the ultimate line: 'Pushpa... Pushparaj, Thaggede Le!'?",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80",
    options: ["Allu Arjun", "Vijay Deverakonda", "Ram Charan", "Mahesh Babu"],
    correctAnswer: 0,
    explanation: "Allu Arjun's iconic shoulder-shrug dialogue 'Thaggede Le' became a nationwide pop-culture sensation."
  }
];

// 5. IMAGE PUZZLE
const IMAGE_PUZZLE_QUESTIONS = [
  {
    question: "Solve the jigsaw clue: This futuristic time wheel belongs to which 2898 AD sci-fi mythology epic?",
    image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=600&q=80",
    options: ["Kalki 2898 AD", "Saaho", "Robo 2.0", "Adipurush"],
    correctAnswer: 0,
    explanation: "Kalki 2898 AD (2024) bridges the end of Kali Yuga to a futuristic dystopian world starring Prabhas."
  }
];

// 6. POSTER PUZZLE
const POSTER_PUZZLE_QUESTIONS = [
  {
    question: "This vintage railway track clue belongs to which heartbreaking 1970s army romance drama?",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=80",
    options: ["Sita Ramam", "Radhe Shyam", "Geetha Govindam", "Dear Comrade"],
    correctAnswer: 0,
    explanation: "Sita Ramam (2022) depicts Lieutenant Ram writing letters to his beloved Sita across the borders."
  }
];

// 7. PICTURE QUIZ
const PICTURE_QUIZ_QUESTIONS = [
  {
    question: "Three Emojis Clue: 🦁🔥👑 (Lion + Fire + King) represents which Nandamuri Balakrishna high-octane action drama?",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80",
    options: ["Akhanda", "Legend", "Simha", "Veera Simha Reddy"],
    correctAnswer: 0,
    explanation: "Akhanda (2021) features Balakrishna as an intense Aghora, roaring like a lion to protect sacred assets."
  }
];

// 8. THEORY QUIZ
const THEORY_QUIZ_QUESTIONS = [
  {
    question: "Which award did M. M. Keeravani secure at the Golden Globes 2023 for 'Naatu Naatu'?",
    image: "https://images.unsplash.com/photo-1578269174936-2709b5a190f3?w=600&q=80",
    options: ["Best Original Song", "Best Background Score", "Best Editing", "Best Sound Mixing"],
    correctAnswer: 0,
    explanation: "Keeravani won the Golden Globe for Best Original Song, a historic first for Indian cinema."
  }
];

// 9. TIMER QUIZ (Rapid 5s questions)
const TIMER_QUIZ_QUESTIONS = [
  {
    question: "RAPID FIRE: Who directed the industry-shaking action thriller Arjun Reddy (2017)?",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80",
    options: ["Sandeep Reddy Vanga", "Sukumar", "Trivikram Srinivas", "Rajamouli"],
    correctAnswer: 0,
    explanation: "Sandeep Reddy Vanga directed the groundbreaking and intense cult-classic Arjun Reddy."
  },
  {
    question: "RAPID FIRE: Which film is widely known as Tollywood's first fully CGI mythological block?",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&q=80",
    options: ["Anji", "Ammoru", "Devi", "Yama Donga"],
    correctAnswer: 1,
    explanation: "Ammoru (1995) directed by Kodi Ramakrishna was a pathbreaking VFX marvel in Telugu cinema history."
  }
];

// 10. MEMORY GAME CARDS (Custom Matcher Game)
const MEMORY_CARDS_INITIAL = [
  { id: 1, name: "Pushpa", icon: "🪵", pairedId: 5, matched: false },
  { id: 2, name: "Baahubali", icon: "👑", pairedId: 6, matched: false },
  { id: 3, name: "RRR", icon: "🐯", pairedId: 7, matched: false },
  { id: 4, name: "Kalki", icon: "🛸", pairedId: 8, matched: false },
  { id: 5, name: "Pushpa Match", icon: "🪵", pairedId: 1, matched: false },
  { id: 6, name: "Baahubali Match", icon: "👑", pairedId: 2, matched: false },
  { id: 7, name: "RRR Match", icon: "🐯", pairedId: 3, matched: false },
  { id: 8, name: "Kalki Match", icon: "🛸", pairedId: 4, matched: false }
];

export default function StudentArena({ userStats, setUserStats, unlockBadge }: Props) {
  // Available Tabs
  const [activeTab, setActiveTab] = useState<"quiz" | "memory_game" | "lucky_draw">("quiz");

  // Visual Quiz Mode states
  const [selectedQuizMode, setSelectedQuizMode] = useState<string>("movie");

  // Game Engine State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Timer State
  const [timeLeft, setTimeLeft] = useState(15);
  const [timerActive, setTimerActive] = useState(false);

  // Lucky Draw State
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState("");

  // Memory Game State
  const [memoryCards, setMemoryCards] = useState(MEMORY_CARDS_INITIAL);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryMatchedCount, setMemoryMatchedCount] = useState(0);
  const [memoryIsFinished, setMemoryIsFinished] = useState(false);

  // Get active questions based on chosen quiz mode
  const getQuestionsList = () => {
    switch (selectedQuizMode) {
      case "actor": return GUESS_ACTOR_QUESTIONS;
      case "song": return GUESS_SONG_QUESTIONS;
      case "dialogue": return GUESS_DIALOGUE_QUESTIONS;
      case "image_puzzle": return IMAGE_PUZZLE_QUESTIONS;
      case "poster_puzzle": return POSTER_PUZZLE_QUESTIONS;
      case "picture_quiz": return PICTURE_QUIZ_QUESTIONS;
      case "theory_quiz": return THEORY_QUIZ_QUESTIONS;
      case "timer_quiz": return TIMER_QUIZ_QUESTIONS;
      case "movie":
      default:
        return GUESS_MOVIE_QUESTIONS;
    }
  };

  const activeQuestionsList = getQuestionsList();

  // Timer loop
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0 && !hasAnswered) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !hasAnswered) {
      // Time is up! Trigger automatic wrong answer
      setSelectedOpt(-1); 
      setHasAnswered(true);
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timeLeft, timerActive, hasAnswered]);

  const handleStartGame = () => {
    setIsPlaying(true);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setHasAnswered(false);
    setIsFinished(false);
    // Timer quiz has high-speed 5s timer!
    setTimeLeft(selectedQuizMode === "timer_quiz" ? 5 : 15);
    setTimerActive(true);
  };

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOpt(idx);
    setHasAnswered(true);
    setTimerActive(false);

    const isCorrect = idx === activeQuestionsList[currentIdx].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < activeQuestionsList.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOpt(null);
      setHasAnswered(false);
      setTimeLeft(selectedQuizMode === "timer_quiz" ? 5 : 15);
      setTimerActive(true);
    } else {
      setIsFinished(true);
      setTimerActive(false);

      // Award XP & Coins based on quiz type
      const multiplier = selectedQuizMode === "timer_quiz" ? 40 : 30; // High speed gives more!
      const gainedCoins = score * multiplier;
      const gainedXP = score * multiplier * 2;

      setUserStats(prev => ({
        ...prev,
        coins: prev.coins + gainedCoins,
        xp: prev.xp + gainedXP
      }));

      // Badges & Confetti animation
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {}

      if (score === activeQuestionsList.length) {
        unlockBadge("tollywood-king"); // Custom tollywood king badge
      }
    }
  };

  // Memory Game Logic
  const handleStartMemoryGame = () => {
    // Shuffle cards
    const shuffled = [...MEMORY_CARDS_INITIAL]
      .map(card => ({ ...card, matched: false }))
      .sort(() => Math.random() - 0.5);
    setMemoryCards(shuffled);
    setFlippedIds([]);
    setMemoryMoves(0);
    setMemoryMatchedCount(0);
    setMemoryIsFinished(false);
  };

  const handleFlipCard = (cardId: number) => {
    if (flippedIds.length >= 2) return;
    if (flippedIds.includes(cardId)) return;
    const card = memoryCards.find(c => c.id === cardId);
    if (card?.matched) return;

    const newFlipped = [...flippedIds, cardId];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMemoryMoves(prev => prev + 1);
      const firstCard = memoryCards.find(c => c.id === newFlipped[0]);
      const secondCard = memoryCards.find(c => c.id === newFlipped[1]);

      if (firstCard && secondCard && (firstCard.pairedId === secondCard.id || firstCard.id === secondCard.pairedId)) {
        // Matched!
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => {
            if (c.id === firstCard.id || c.id === secondCard.id) {
              return { ...c, matched: true };
            }
            return c;
          }));
          setMemoryMatchedCount(prev => {
            const next = prev + 1;
            if (next === 4) {
              // Completed! Award Coins and XP
              setMemoryIsFinished(true);
              setUserStats(prevStats => ({
                ...prevStats,
                coins: prevStats.coins + 100,
                xp: prevStats.xp + 200
              }));
              unlockBadge("tollywood-king");
            }
            return next;
          });
          setFlippedIds([]);
        }, 600);
      } else {
        // No match, flip back
        setTimeout(() => {
          setFlippedIds([]);
        }, 1200);
      }
    }
  };

  const handleSpinChest = () => {
    if (userStats.coins < 50) {
      alert("You need at least 50 coins to purchase a lucky draw spin chest!");
      return;
    }
    setIsSpinning(true);
    setSpinResult("");
    
    setUserStats(prev => ({ ...prev, coins: prev.coins - 50 }));

    setTimeout(() => {
      const outcomes = [
        "🎁 120 XP Boost!",
        "🎫 BookMyShow Student Movie Pass (Worth ₹150)!",
        "⭐ Student Nation Double Coins Pass",
        "🎁 Mega Wallet Refill: +150 Coins!",
        "🍕 Pizza Hut Flat 20% Student Coupon"
      ];
      const selected = outcomes[Math.floor(Math.random() * outcomes.length)];
      setSpinResult(selected);
      
      if (selected.includes("Coins!")) {
        setUserStats(prev => ({ ...prev, coins: prev.coins + 150 }));
      } else if (selected.includes("XP Boost")) {
        setUserStats(prev => ({ ...prev, xp: prev.xp + 120 }));
      }
      setIsSpinning(false);
    }, 1500);
  };

  const QUIZ_MODES_LIST = [
    { id: "movie", title: "Guess Movie", desc: "Poster clues & scenic backdrops", emoji: "🎬" },
    { id: "actor", title: "Guess Actor", desc: "Recognize stars from critical roles", emoji: "🌟" },
    { id: "song", title: "Guess Song", desc: "Lyric hints & dynamic music beats", emoji: "🎵" },
    { id: "dialogue", title: "Guess Dialogue", desc: "Identify classic punch statement quotes", emoji: "🗣️" },
    { id: "image_puzzle", title: "Image Puzzle", desc: "Unscramble cinematic puzzle details", emoji: "🧩" },
    { id: "poster_puzzle", title: "Poster Puzzle", desc: "Piece together silhouette outlines", emoji: "🖼️" },
    { id: "picture_quiz", title: "Picture Quiz", desc: "Deduce films from three funny emojis", emoji: "🦁" },
    { id: "theory_quiz", title: "Theory Quiz", desc: "Box office analytics & history stats", emoji: "📖" },
    { id: "timer_quiz", title: "Timer Quiz", desc: "High speed rapid 5s fire countdown!", emoji: "⏱️" }
  ];

  return (
    <div className="space-y-6 animate-fade-in" id="student-arena">
      {/* Top Banner */}
      <div className="bg-slate-950 text-white p-7 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md border border-slate-800">
        <div className="space-y-2">
          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md font-mono font-bold uppercase tracking-wider">
            Recreational Zone & Trivia
          </span>
          <h2 className="text-2xl font-black">Student Arena: Play & Earn Coins</h2>
          <p className="text-gray-400 text-xs max-w-2xl">
            Unwind from heavy college lectures. Test your academic logic, prove your Telugu Film Industry (Tollywood) expertise, earn rewards, and purchase physical and digital coupons!
          </p>
        </div>
        <div className="p-3 bg-emerald-950/50 border border-emerald-500/30 rounded-2xl text-emerald-400 shrink-0">
          <Trophy size={38} className="animate-pulse" />
        </div>
      </div>

      {/* Select Category Navigation Tabs */}
      {!isPlaying && (
        <div className="flex border-b border-gray-100 overflow-x-auto gap-2 pb-1 bg-white p-2 rounded-2xl border border-gray-100">
          <button
            onClick={() => setActiveTab("quiz")}
            className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer ${
              activeTab === "quiz" ? "bg-emerald-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
            }`}
          >
            <Film size={15} /> Tollywood 9-Mode Quiz Hub
          </button>
          <button
            onClick={() => {
              setActiveTab("memory_game");
              handleStartMemoryGame();
            }}
            className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer ${
              activeTab === "memory_game" ? "bg-emerald-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
            }`}
          >
            <Grid size={15} /> Tollywood Memory Matching Card Game
          </button>
          <button
            onClick={() => setActiveTab("lucky_draw")}
            className={`flex items-center gap-1.5 px-4 py-2 font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer ${
              activeTab === "lucky_draw" ? "bg-emerald-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
            }`}
          >
            <Gift size={15} /> Reward Lucky Chest
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns: Play Zone */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between min-h-[420px]">
          
          {activeTab === "lucky_draw" ? (
            // LUCKY DRAW CHEST VIEW
            <div className="space-y-6 text-center py-6 flex flex-col justify-between h-full">
              <div className="space-y-2">
                <div className="text-5xl animate-bounce">🎁</div>
                <h3 className="font-extrabold text-gray-800 text-lg">Student Nation Lucky Coupon Chest</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Redeem your study coins for amazing discounts! Each open costs <strong>50 Coins</strong>. Win BookMyShow film codes, Pizza Hut vouchers, or double-XP bundles!
                </p>
              </div>

              {spinResult && (
                <div className="max-w-md mx-auto w-full p-4 bg-green-50 border border-green-200 text-green-800 font-black text-xs rounded-2xl uppercase tracking-wider animate-bounce">
                  🎉 Winner: {spinResult}
                </div>
              )}

              <div className="max-w-xs mx-auto w-full">
                <button
                  onClick={handleSpinChest}
                  disabled={isSpinning || userStats.coins < 50}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold py-3 rounded-2xl text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSpinning ? (
                    <>
                      <RefreshCw className="animate-spin" size={15} /> Unlocking Gift Box...
                    </>
                  ) : (
                    `Open Box (50 Coins)`
                  )}
                </button>
                <span className="text-[10px] text-gray-400 font-semibold mt-2 block">
                  Your Balance: {userStats.coins} Coins
                </span>
              </div>
            </div>
          ) : activeTab === "memory_game" ? (
            // MEMORY MATCHING GAME VIEW
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-gray-100">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Tollywood Film Poster Matcher</h4>
                  <p className="text-[10px] text-gray-400">Match the pairs of actors & iconic icons!</p>
                </div>
                <div className="text-right font-mono text-xs">
                  <span className="block text-gray-400 font-bold">MOVES: {memoryMoves}</span>
                  <span className="block text-emerald-600 font-bold">MATCHED: {memoryMatchedCount} / 4</span>
                </div>
              </div>

              {memoryIsFinished ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">✓</div>
                  <h3 className="font-extrabold text-gray-800 text-lg">Fantastic Work! Pairs matched!</h3>
                  <p className="text-xs text-gray-500">You completed the matching challenge in {memoryMoves} moves!</p>
                  <div className="inline-block p-3 bg-emerald-50 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-100">
                    🪙 Wallet Credited: +100 Coins & +200 XP!
                  </div>
                  <div>
                    <button
                      onClick={handleStartMemoryGame}
                      className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      Play Again
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-3">
                  {memoryCards.map((card) => {
                    const isFlipped = flippedIds.includes(card.id) || card.matched;
                    return (
                      <button
                        key={card.id}
                        onClick={() => handleFlipCard(card.id)}
                        className={`h-24 rounded-2xl border transition-all flex flex-col items-center justify-center cursor-pointer ${
                          isFlipped 
                            ? "bg-slate-900 border-slate-800 text-white" 
                            : "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700"
                        }`}
                      >
                        {isFlipped ? (
                          <div className="text-center space-y-1 animate-fade-in">
                            <span className="text-3xl block">{card.icon}</span>
                            <span className="text-[8px] font-mono uppercase text-gray-400">{card.name}</span>
                          </div>
                        ) : (
                          <div className="text-center space-y-1">
                            <HelpCircle size={20} className="mx-auto text-emerald-400 animate-pulse" />
                            <span className="text-[8px] font-mono tracking-widest text-emerald-600">FLIP</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : !isPlaying ? (
            // SELECT QUIZ SUB-MODE HUB LOBBY (10 Modes represented visually!)
            <div className="space-y-6">
              <div>
                <h3 className="font-extrabold text-gray-800 text-lg">Choose Your Tollywood Trivia Mode</h3>
                <p className="text-xs text-gray-400 mt-0.5">Select a game mode to test specific film skills and claim multipliers.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {QUIZ_MODES_LIST.map((qm) => (
                  <button
                    key={qm.id}
                    onClick={() => setSelectedQuizMode(qm.id)}
                    className={`p-4 text-left rounded-2xl border transition-all cursor-pointer flex items-center gap-3 group ${
                      selectedQuizMode === qm.id 
                        ? "bg-emerald-50 border-emerald-500" 
                        : "bg-white border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <span className="h-10 w-10 text-xl bg-slate-50 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors rounded-xl flex items-center justify-center border border-gray-100">
                      {qm.emoji}
                    </span>
                    <div className="flex-1">
                      <h4 className="font-extrabold text-xs text-gray-800 leading-tight">{qm.title}</h4>
                      <p className="text-[10px] text-gray-400 leading-relaxed mt-0.5">{qm.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="p-3 bg-slate-50 rounded-xl text-[10px] text-gray-400 font-semibold font-mono flex gap-4 w-full sm:w-auto">
                  <span>⏱️ {selectedQuizMode === "timer_quiz" ? "5s" : "15s"} per question</span>
                  <span>💰 +{selectedQuizMode === "timer_quiz" ? "40" : "30"} Coins per correct answer</span>
                </div>
                <button
                  onClick={handleStartGame}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-black px-8 py-3 rounded-2xl text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                >
                  <Play size={15} fill="currentColor" /> Begin Mode
                </button>
              </div>
            </div>
          ) : isFinished ? (
            // COMPLETED VIEW
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto text-3xl">✓</div>
              <h4 className="font-extrabold text-gray-800 text-lg">Trivia Completed!</h4>
              <p className="text-sm text-gray-500">
                You scored <strong className="text-gray-900 text-base">{score} / {activeQuestionsList.length}</strong> questions correctly!
              </p>

              <div className="bg-amber-50 p-4 rounded-2xl inline-block text-xs font-semibold text-amber-800 border border-amber-100">
                💰 Wallet Credited: +{score * (selectedQuizMode === "timer_quiz" ? 40 : 30)} Coins & +{score * (selectedQuizMode === "timer_quiz" ? 80 : 60)} XP!
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setIsPlaying(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold px-6 py-2.5 rounded-xl text-xs transition-all cursor-pointer"
                >
                  Return to Lobby
                </button>
              </div>
            </div>
          ) : (
            // ACTIVE QUIZ RUNNING (Includes attractive illustrations!)
            <div className="space-y-6">
              {/* Progress and Timer */}
              <div className="flex justify-between items-center text-xs font-mono font-bold text-gray-400">
                <span className="uppercase font-extrabold">MODE: {selectedQuizMode.replace("_", " ")} | QUESTION {currentIdx + 1} OF {activeQuestionsList.length}</span>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg ${timeLeft <= 3 ? "bg-red-50 text-red-600 animate-pulse" : "bg-slate-50 text-slate-600"}`}>
                  <Clock size={13} />
                  <span>{timeLeft}s</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / activeQuestionsList.length) * 100}%` }}
                />
              </div>

              {/* Illustrative Image for the question (Guarantees visual look for every question) */}
              {activeQuestionsList[currentIdx]?.image && (
                <div className="relative h-44 w-full rounded-2xl overflow-hidden shadow-xs">
                  <img 
                    src={activeQuestionsList[currentIdx].image || undefined} 
                    alt="Question clue" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  <div className="absolute top-3 left-3 bg-slate-950/80 text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded-md border border-slate-800">
                    VISUAL POSTER CLUE
                  </div>
                </div>
              )}

              {/* Question */}
              <h4 className="font-extrabold text-gray-800 text-sm sm:text-base leading-snug">
                {activeQuestionsList[currentIdx]?.question}
              </h4>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2.5">
                {activeQuestionsList[currentIdx]?.options.map((opt, oIdx) => {
                  const isCorrect = oIdx === activeQuestionsList[currentIdx].correctAnswer;
                  const isSelected = oIdx === selectedOpt;
                  
                  let optionStyle = "border-gray-100 bg-white text-gray-700 hover:bg-slate-50 cursor-pointer";
                  if (hasAnswered) {
                    if (isCorrect) optionStyle = "bg-green-50 border-green-200 text-green-900 font-bold";
                    else if (isSelected) optionStyle = "bg-red-50 border-red-200 text-red-900";
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex justify-between items-center ${optionStyle}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isCorrect && <CheckCircle size={15} className="text-green-600 shrink-0" />}
                      {hasAnswered && isSelected && !isCorrect && <XCircle size={15} className="text-red-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanations and Next Controls */}
              {hasAnswered && (
                <div className="p-4 bg-slate-50 border border-gray-100 rounded-2xl space-y-3 text-xs">
                  <span className="font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1">
                    <AlertCircle size={14} className="text-indigo-500" /> Explanation Clue
                  </span>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {activeQuestionsList[currentIdx]?.explanation}
                  </p>
                  <div className="text-right">
                    <button
                      onClick={handleNextQuestion}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl font-bold transition-all cursor-pointer"
                    >
                      {currentIdx < activeQuestionsList.length - 1 ? "Next Question" : "Finish Quiz"}
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Right Column: Mini leaderboard & Reward rules */}
        <div className="space-y-6">
          
          {/* Profile overview card */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
            <h4 className="font-bold text-gray-800 text-xs tracking-wider uppercase font-mono">My Arena Credentials</h4>
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-gray-100/60">
                <span className="text-[9px] text-gray-400 font-bold block font-mono">COINS WALLET</span>
                <strong className="text-base text-gray-800 font-mono">🪙 {userStats.coins}</strong>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-gray-100/60">
                <span className="text-[9px] text-gray-400 font-bold block font-mono">ARENA EXPERIENCE</span>
                <strong className="text-base text-gray-800 font-mono">⭐ {userStats.xp}</strong>
              </div>
            </div>

            {/* Badges checklist */}
            <div className="space-y-2 pt-2 border-t border-gray-50">
              <span className="text-[10px] text-gray-400 font-bold block uppercase font-mono">Arena Badges Checklist</span>
              <div className="space-y-1.5 text-xs font-semibold">
                <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                  <span className="text-gray-700">👑 Tollywood Monarch</span>
                  <span className={userStats.badges.includes("tollywood-king") ? "text-green-600" : "text-gray-300"}>
                    {userStats.badges.includes("tollywood-king") ? "Unlocked ✓" : "Locked 🔒"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick rules */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-3 text-xs leading-relaxed">
            <h4 className="font-bold text-gray-800 text-xs uppercase font-mono">Arena Rules</h4>
            <ul className="list-disc pl-4 space-y-1 text-gray-500">
              <li>15 seconds limit per standard question.</li>
              <li>Timer Quiz forces a 5s rapid-fire response limit!</li>
              <li>Correct answers award <strong>+30 to +40 Coins & XP</strong>.</li>
              <li>Spend 50 coins to spin the Lucky Chest for cinema tickets and food coupons!</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
