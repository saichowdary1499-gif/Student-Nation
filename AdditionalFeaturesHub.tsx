import React, { useState, useEffect } from "react";
import { 
  Heart, Calendar, PlusCircle, Award, Star, Compass, Clock, Play, Pause, 
  RotateCcw, Timer, Trash2, Edit2, Check, X, ShieldAlert, BookOpen, 
  ChevronRight, Sparkles, TrendingUp, DollarSign, Wallet, Percent, Coffee,
  Home, Key, ShoppingBag, Film, GraduationCap, Activity, PiggyBank
} from "lucide-react";

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: "Food" | "Hostel" | "Rent" | "Travel" | "Shopping" | "Entertainment" | "Education" | "Medical" | "Savings";
}

const CATEGORY_META = {
  Food: {
    icon: Coffee,
    color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    textCol: "text-emerald-400",
    hex: "#10b981",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80"
  },
  Hostel: {
    icon: Home,
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    textCol: "text-blue-400",
    hex: "#3b82f6",
    img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&auto=format&fit=crop&q=80"
  },
  Rent: {
    icon: Key,
    color: "bg-violet-500/20 text-violet-400 border-violet-500/30",
    textCol: "text-violet-400",
    hex: "#8b5cf6",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&auto=format&fit=crop&q=80"
  },
  Travel: {
    icon: Compass,
    color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    textCol: "text-cyan-400",
    hex: "#06b6d4",
    img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&auto=format&fit=crop&q=80"
  },
  Shopping: {
    icon: ShoppingBag,
    color: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    textCol: "text-rose-400",
    hex: "#f43f5e",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop&q=80"
  },
  Entertainment: {
    icon: Film,
    color: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    textCol: "text-amber-400",
    hex: "#f59e0b",
    img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&auto=format&fit=crop&q=80"
  },
  Education: {
    icon: GraduationCap,
    color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    textCol: "text-indigo-400",
    hex: "#6366f1",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&auto=format&fit=crop&q=80"
  },
  Medical: {
    icon: Activity,
    color: "bg-red-500/20 text-red-400 border-red-500/30",
    textCol: "text-red-400",
    hex: "#ef4444",
    img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&auto=format&fit=crop&q=80"
  },
  Savings: {
    icon: PiggyBank,
    color: "bg-teal-500/20 text-teal-400 border-teal-500/30",
    textCol: "text-teal-400",
    hex: "#14b8a6",
    img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&auto=format&fit=crop&q=80"
  }
};

export default function AdditionalFeaturesHub() {
  const [activeTab, setActiveTab] = useState<'finance' | 'wellbeing' | 'innovation'>('finance');

  // POMODORO TIMER STATES
  const [timeLeft, setTimeLeft] = useState(1500); // 25 min default
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<'work' | 'break'>('work');
  const [presetMinutes, setPresetMinutes] = useState(25);

  // Auto-start study timer from Quick Action
  useEffect(() => {
    const shouldAutoStart = localStorage.getItem("auto-start-study-timer") === "true";
    if (shouldAutoStart) {
      setActiveTab('wellbeing');
      setTimerMode('work');
      setTimeLeft(1500);
      setTimerRunning(true);
      localStorage.removeItem("auto-start-study-timer");
    }
  }, []);

  // Pomodoro countdown loop
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerRunning(false);
      const nextMode = timerMode === 'work' ? 'break' : 'work';
      const nextTime = nextMode === 'work' ? 1500 : 300;
      setTimerMode(nextMode);
      setTimeLeft(nextTime);
      setPresetMinutes(nextMode === 'work' ? 25 : 5);
      alert(timerMode === 'work' ? "⏰ Study session completed! Take a well-deserved 5-minute break." : "⏰ Break over! Ready to focus again?");
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft, timerMode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // FINANCIAL STATES
  const [allowance, setAllowance] = useState(() => {
    const saved = localStorage.getItem("sn_allowance");
    return saved ? parseFloat(saved) : 10000;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("sn_expenses");
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Hostel Monthly Mess Fees", amount: 2800, category: "Food" },
      { id: 2, title: "Semester Reference Books", amount: 850, category: "Education" },
      { id: 3, title: "Campus Gym Registration", amount: 450, category: "Entertainment" },
      { id: 4, title: "Lab Record Stationary & Binding", amount: 150, category: "Education" },
      { id: 5, title: "Monthly Room Rent Share", amount: 2500, category: "Rent" },
      { id: 6, title: "Weekend Home Travel Ticket", amount: 350, category: "Travel" }
    ];
  });

  const [newExpenseTitle, setNewExpenseTitle] = useState("");
  const [newExpenseAmount, setNewExpenseAmount] = useState("");
  const [newExpenseCat, setNewExpenseCat] = useState<Expense["category"]>("Food");

  // Edit Expense States
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCat, setEditCat] = useState<Expense["category"]>("Food");

  useEffect(() => {
    localStorage.setItem("sn_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleStartEdit = (exp: Expense) => {
    setEditingId(exp.id);
    setEditTitle(exp.title);
    setEditAmount(exp.amount.toString());
    setEditCat(exp.category);
  };

  const handleSaveEdit = (id: number) => {
    const amt = parseFloat(editAmount);
    if (!editTitle.trim() || isNaN(amt) || amt <= 0) {
      alert("Please enter a valid title and amount!");
      return;
    }
    setExpenses(expenses.map(e => e.id === id ? { ...e, title: editTitle, amount: amt, category: editCat } : e));
    setEditingId(null);
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newExpenseAmount);
    if (!newExpenseTitle.trim() || isNaN(amt) || amt <= 0) return;

    const newExp: Expense = {
      id: Date.now(),
      title: newExpenseTitle,
      amount: amt,
      category: newExpenseCat
    };

    setExpenses([...expenses, newExp]);
    setNewExpenseTitle("");
    setNewExpenseAmount("");
  };

  const handleUpdateAllowance = () => {
    const val = prompt("Enter your new Monthly Allowance limit (₹):", allowance.toString());
    if (val) {
      const parsed = parseFloat(val);
      if (!isNaN(parsed) && parsed > 0) {
        setAllowance(parsed);
        localStorage.setItem("sn_allowance", parsed.toString());
      }
    }
  };

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const spentPercent = Math.min(100, Math.round((totalSpent / allowance) * 100));

  // Category summary for dynamic Pie Chart & Graph
  const categorySummary = Object.keys(CATEGORY_META).reduce((acc, catKey) => {
    const catExpenses = expenses.filter(e => e.category === catKey);
    const total = catExpenses.reduce((sum, e) => sum + e.amount, 0);
    acc[catKey as Expense["category"]] = total;
    return acc;
  }, {} as Record<Expense["category"], number>);

  // Pie Chart Segment SVG generation
  let cumulativePercent = 0;
  const pieSegments = Object.entries(categorySummary).map(([cat, amount]) => {
    const pct = totalSpent > 0 ? (amount / totalSpent) : 0;
    const startPercent = cumulativePercent;
    cumulativePercent += pct;
    return {
      category: cat as Expense["category"],
      amount,
      pct,
      startPercent,
      endPercent: cumulativePercent
    };
  }).filter(s => s.amount > 0);

  // SVG arc coordinate calculators
  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  // WELLBEING STATES (BREATHING ENGINE)
  const [breathState, setBreathState] = useState<'In' | 'Hold' | 'Out' | 'Ready'>('Ready');
  const [breathProgress, setBreathProgress] = useState(0);

  useEffect(() => {
    if (breathState === 'Ready') return;

    let timer = setInterval(() => {
      setBreathProgress(prev => {
        if (prev >= 100) {
          if (breathState === 'In') {
            setBreathState('Hold');
            return 0;
          } else if (breathState === 'Hold') {
            setBreathState('Out');
            return 0;
          } else if (breathState === 'Out') {
            setBreathState('In');
            return 0;
          }
        }
        return prev + 5; // increment speed
      });
    }, 200);

    return () => clearInterval(timer);
  }, [breathState]);

  const handleStartBreathing = () => {
    setBreathState('In');
    setBreathProgress(0);
  };

  const handleStopBreathing = () => {
    setBreathState('Ready');
    setBreathProgress(0);
  };

  const studentCoupons = [
    { title: "GitHub Student Pack", code: "GITHUBSD-2026", desc: "Get free Canva Pro, AWS, and standard cloud developer credentials worth $2000!" },
    { title: "Adobe Creative Cloud", code: "ADOBESTUDENT60", desc: "Unlock 60% student discount on entire Premiere, Illustrator & Photoshop suite." },
    { title: "ASUS Campus Discount", code: "ASUSTECHCAMPUS", desc: "Get flat ₹3,000 off on any Vivobook or Zenbook student gaming edition." }
  ];

  // INNOVATION PROJECTS
  const startupProjects = [
    { title: "LaundroBot", field: "IoT / Campus Utility", desc: "Building hardware sensor nodes to automate real-time laundry queue tracking, booking, and phone notifications.", seeking: "React-Native Developer, PCB designer", lead: "Rohan Suresh" },
    { title: "MediBlock Ledger", field: "HealthTech / Blockchain", desc: "Securing clinical research document registries using secure ledger protocols and lightweight hybrid cryptography.", seeking: "Solidity/Rust developer, UX designer", lead: "Deepika Kalyan" }
  ];

  return (
    <div className="space-y-6">
      {/* Navigation Headers */}
      <div className="flex border-b border-gray-100 overflow-x-auto gap-2 pb-1">
        <button
          onClick={() => setActiveTab('finance')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-lg transition-all shrink-0 cursor-pointer ${
            activeTab === 'finance' 
              ? "bg-emerald-600 text-white shadow-xs" 
              : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
          }`}
        >
          💰 Pocket Financials & Categories
        </button>
        <button
          onClick={() => setActiveTab('wellbeing')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-lg transition-all shrink-0 cursor-pointer ${
            activeTab === 'wellbeing' 
              ? "bg-emerald-600 text-white shadow-xs" 
              : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
          }`}
        >
          ❤️ Mental Wellness & Breather
        </button>
        <button
          onClick={() => setActiveTab('innovation')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-lg transition-all shrink-0 cursor-pointer ${
            activeTab === 'innovation' 
              ? "bg-emerald-600 text-white shadow-xs" 
              : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
          }`}
        >
          🚀 Innovation & Startup Boards
        </button>
      </div>

      {/* FINANCE SEGMENT */}
      {activeTab === 'finance' && (
        <div className="space-y-6 animate-fade-in">
          {/* Main Visuals & Stats Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Real-time Allowance Progress Circle Card */}
            <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-md flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md font-mono font-bold uppercase tracking-wider">
                  Pocket Allowance Limit
                </span>
                <h3 className="text-xl font-black">Monthly Budget Status</h3>
              </div>

              {/* Progress Indicator */}
              <div className="py-6 flex flex-col items-center justify-center space-y-4">
                <div className="relative h-28 w-28 flex items-center justify-center">
                  <svg className="absolute inset-0 h-full w-full -rotate-90">
                    <circle
                      cx="56"
                      cy="56"
                      r="48"
                      className="stroke-slate-800"
                      strokeWidth="10"
                      fill="transparent"
                    />
                    <circle
                      cx="56"
                      cy="56"
                      r="48"
                      className="stroke-emerald-500 transition-all duration-500"
                      strokeWidth="10"
                      strokeDasharray={2 * Math.PI * 48}
                      strokeDashoffset={(2 * Math.PI * 48) * (1 - spentPercent / 100)}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                  <div className="text-center z-10">
                    <span className="text-2xl font-black font-mono">{spentPercent}%</span>
                    <span className="text-[8px] text-gray-400 font-mono block">SPENT</span>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-xs text-gray-400 block">Remaining Pocket Cash:</span>
                  <strong className="text-xl font-bold font-mono text-emerald-400">₹{allowance - totalSpent}</strong>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={handleUpdateAllowance}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-extrabold py-2.5 rounded-xl text-xs transition-colors cursor-pointer text-center"
              >
                Set Allowance Limit
              </button>
            </div>

            {/* Dynamic CSS/SVG Pie Chart Card */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="font-extrabold text-gray-800 text-sm">Budget Allocation Breakdown</h4>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">Interactive Category Wedge</p>
              </div>

              <div className="py-2 flex items-center justify-center gap-6">
                {totalSpent > 0 ? (
                  <div className="relative h-28 w-28">
                    <svg className="h-full w-full -rotate-90" viewBox="-1.2 -1.2 2.4 2.4">
                      {pieSegments.map((seg, idx) => {
                        const [startX, startY] = getCoordinatesForPercent(seg.startPercent);
                        const [endX, endY] = getCoordinatesForPercent(seg.endPercent);
                        const largeArcFlag = seg.pct > 0.5 ? 1 : 0;
                        const pathData = [
                          `M 0 0`,
                          `L ${startX} ${startY}`,
                          `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
                          `Z`
                        ].join(' ');
                        const meta = CATEGORY_META[seg.category];
                        return (
                          <path
                            key={idx}
                            d={pathData}
                            fill={meta.hex}
                            className="hover:scale-105 transition-transform origin-center cursor-pointer"
                          >
                            <title>{`${seg.category}: ₹${seg.amount}`}</title>
                          </path>
                        );
                      })}
                    </svg>
                  </div>
                ) : (
                  <div className="h-28 w-28 rounded-full bg-slate-50 border border-gray-100 flex items-center justify-center text-[10px] text-gray-400 font-bold uppercase">
                    No data logged
                  </div>
                )}

                {/* mini legend */}
                <div className="space-y-1 max-h-32 overflow-y-auto text-[10px] text-gray-500 pr-1 flex-1">
                  {Object.entries(categorySummary).map(([cat, amount]) => {
                    if (amount === 0) return null;
                    const meta = CATEGORY_META[cat as Expense["category"]];
                    return (
                      <div key={cat} className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: meta.hex }} />
                        <span className="font-semibold truncate">{cat}:</span>
                        <strong className="text-gray-700 font-mono">₹{amount}</strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 bg-emerald-50 text-emerald-800 text-[10px] font-medium rounded-xl leading-snug">
                💡 Hovering over wedges displays category percentage calculations instantly.
              </div>
            </div>

            {/* Dynamic Trend Column Line Graph Card */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="font-extrabold text-gray-800 text-sm">Category Expenditure Trends</h4>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">Relative cost weight comparison</p>
              </div>

              {/* Column Bar Graph */}
              <div className="py-3 h-32 flex items-end gap-1.5 border-b border-gray-100">
                {Object.entries(categorySummary).map(([cat, amount]) => {
                  const maxAmt = Math.max(...Object.values(categorySummary), 1);
                  const heightPercent = Math.max(5, Math.round((amount / maxAmt) * 100));
                  const meta = CATEGORY_META[cat as Expense["category"]];
                  const CatIcon = meta.icon;
                  return (
                    <div key={cat} className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer">
                      {/* Floating tooltip */}
                      <div className="absolute -top-6 scale-0 group-hover:scale-100 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md pointer-events-none transition-transform whitespace-nowrap z-10">
                        ₹{amount}
                      </div>
                      <div 
                        className="w-full rounded-t-md transition-all duration-500 hover:brightness-110" 
                        style={{ height: `${heightPercent}%`, backgroundColor: meta.hex }} 
                      />
                      <div className="mt-1.5">
                        <CatIcon size={12} className={meta.textCol} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-[10px] text-gray-400 font-bold flex justify-between uppercase pt-1">
                <span>Categories</span>
                <span>Relative Weight</span>
              </div>
            </div>
          </div>

          {/* Grid: Interactive Expense cards and logger */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Column 1 & 2: Expense list with illustrations */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-extrabold text-gray-800 text-sm uppercase tracking-wider font-mono">Current Expense Logs</h4>
                <span className="text-xs bg-slate-100 text-slate-600 font-bold px-2.5 py-1 rounded-lg font-mono">
                  Total Items: {expenses.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {expenses.map(exp => {
                  const meta = CATEGORY_META[exp.category];
                  const CatIcon = meta.icon;
                  const isEditing = editingId === exp.id;

                  return (
                    <div 
                      key={exp.id}
                      className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden flex flex-col justify-between"
                    >
                      {/* Illustration Header */}
                      <div className="h-24 w-full relative">
                        <img 
                          src={meta?.img || undefined} 
                          alt={exp.category} 
                          className="w-full h-full object-cover brightness-75"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        
                        {/* Category Floating Icon Badge */}
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md text-white text-[9px] font-bold font-mono uppercase">
                          <CatIcon size={11} className={meta.textCol} />
                          <span>{exp.category}</span>
                        </div>

                        {/* Cost Tag */}
                        <span className="absolute bottom-3 right-3 font-mono font-black text-white text-base">
                          ₹{exp.amount}
                        </span>
                      </div>

                      {/* Expense Card Body */}
                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between bg-white">
                        {isEditing ? (
                          <div className="space-y-2 text-xs">
                            <div>
                              <label className="block text-[9px] text-gray-400 font-bold uppercase">Expense Name</label>
                              <input
                                type="text"
                                className="w-full mt-1 p-2 border border-gray-200 rounded-lg text-xs bg-white"
                                value={editTitle}
                                onChange={e => setEditTitle(e.target.value)}
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[9px] text-gray-400 font-bold uppercase">Amount (₹)</label>
                                <input
                                  type="number"
                                  className="w-full mt-1 p-2 border border-gray-200 rounded-lg text-xs bg-white"
                                  value={editAmount}
                                  onChange={e => setEditAmount(e.target.value)}
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] text-gray-400 font-bold uppercase">Category</label>
                                <select
                                  className="w-full mt-1 p-2 border border-gray-200 rounded-lg text-xs bg-white"
                                  value={editCat}
                                  onChange={e => setEditCat(e.target.value as any)}
                                >
                                  {Object.keys(CATEGORY_META).map(catKey => (
                                    <option key={catKey} value={catKey}>{catKey}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <h5 className="font-extrabold text-gray-800 text-xs sm:text-sm line-clamp-2 leading-snug">
                              {exp.title}
                            </h5>
                            <span className="text-[10px] text-gray-400 font-mono font-medium block">
                              ID: #{exp.id.toString().slice(-4)} • Logged Session
                            </span>
                          </div>
                        )}

                        {/* Interactive Action buttons */}
                        <div className="pt-3 border-t border-gray-50 flex justify-end gap-1.5">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => handleSaveEdit(exp.id)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Check size={11} /> Save
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <X size={11} /> Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => handleStartEdit(exp)}
                                className="bg-slate-50 hover:bg-slate-100 text-gray-600 px-3 py-1.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Edit2 size={11} /> Edit
                              </button>
                              <button
                                onClick={() => handleDeleteExpense(exp.id)}
                                className="bg-rose-50 hover:bg-rose-100 text-rose-600 px-3 py-1.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Trash2 size={11} /> Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Column 3: Log Expense Form & Coupons */}
            <div className="space-y-6">
              
              {/* Elegant Logger Form */}
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <h4 className="font-extrabold text-gray-800 text-xs uppercase tracking-wider font-mono">Log Student Expense</h4>
                
                <form onSubmit={handleAddExpense} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase">Expense Title</label>
                    <input
                      type="text"
                      placeholder="E.g., Semester Reference Books"
                      className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs"
                      value={newExpenseTitle}
                      onChange={e => setNewExpenseTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase">Amount (₹)</label>
                      <input
                        type="number"
                        placeholder="350"
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs"
                        value={newExpenseAmount}
                        onChange={e => setNewExpenseAmount(e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase">Category</label>
                      <select
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs"
                        value={newExpenseCat}
                        onChange={e => setNewExpenseCat(e.target.value as any)}
                      >
                        {Object.keys(CATEGORY_META).map(catKey => (
                          <option key={catKey} value={catKey}>{catKey}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs transition-colors shadow-2xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <PlusCircle size={14} /> Log Study Expense
                  </button>
                </form>
              </div>

              {/* Coupons */}
              <div className="space-y-4">
                <h4 className="font-extrabold text-gray-800 text-xs uppercase tracking-wider font-mono">Premium Coupon Packs</h4>
                {studentCoupons.map((c, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-2 relative overflow-hidden">
                    <span className="absolute top-0 right-0 bg-emerald-50 text-emerald-700 text-[8px] font-black font-mono px-2 py-0.5 rounded-bl-lg">
                      VERIFIED CAMPUS CODE
                    </span>
                    <h5 className="font-bold text-gray-800 text-xs">{c.title}</h5>
                    <p className="text-[10px] text-gray-500 leading-snug">{c.desc}</p>
                    <div className="bg-slate-100 p-2 rounded-lg border border-dashed border-gray-200 font-mono text-center text-xs text-gray-800 font-bold tracking-widest mt-2 uppercase">
                      {c.code}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WELLBEING BREATHING & TIMER SEGMENT */}
      {activeTab === 'wellbeing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto animate-fade-in">
          {/* Breathing Guide */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-6 text-center flex flex-col justify-between">
            <div className="space-y-2">
              <Heart className="text-red-500 mx-auto" size={32} />
              <h3 className="text-base font-bold text-gray-800">Mindfulness study break: Guided Breath</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Exams and code debugging can be stressful. Take a 2-minute break to synchronize your heart rate with our visual guidance tool.
              </p>
            </div>

            {/* Interactive Breather circle */}
            <div className="py-8 flex flex-col items-center justify-center">
              <div 
                className={`w-36 h-36 rounded-full border-4 border-emerald-200 flex items-center justify-center text-emerald-900 transition-all duration-[1500ms] ${
                  breathState === 'In' ? 'scale-125 bg-emerald-50 shadow-md border-emerald-400' :
                  breathState === 'Hold' ? 'scale-125 bg-emerald-100 shadow-md border-emerald-500' :
                  breathState === 'Out' ? 'scale-95 bg-white border-emerald-200' :
                  'bg-slate-50'
                }`}
              >
                <div className="text-center">
                  <span className="text-xl font-black block tracking-wide font-mono uppercase">
                    {breathState === 'Ready' ? "READY" : breathState}
                  </span>
                  {breathState !== 'Ready' && (
                    <span className="text-[10px] text-gray-400 font-mono font-bold mt-1 block">
                      {breathProgress}%
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-8 space-x-2">
                {breathState === 'Ready' ? (
                  <button
                    onClick={handleStartBreathing}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs shadow-xs cursor-pointer"
                  >
                    Start Guided Breath Loop
                  </button>
                ) : (
                  <button
                    onClick={handleStopBreathing}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
                  >
                    Stop and Reset
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-gray-100 rounded-2xl text-[11px] text-gray-500 leading-relaxed text-left max-w-md mx-auto">
              🛡️ <strong>Emergency Helpline Contacts:</strong>
              <p className="mt-1 font-mono text-[10px]">🚨 Student Counseling Support: 1800-XX-XXXX (Free 24/7)</p>
              <p className="font-mono text-[10px]">🏥 Campus Health Center Clinic: Ext. 4022 (Available 9 AM - 8 PM)</p>
            </div>
          </div>

          {/* Pomodoro Study Timer */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-6 text-center flex flex-col justify-between">
            <div className="space-y-2">
              <Clock className="text-emerald-600 mx-auto" size={32} />
              <h3 className="text-base font-bold text-gray-800">Pomodoro Study Timer</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Boost your focus with structured study sessions and quick breaks.
              </p>
            </div>

            {/* Timer visual */}
            <div className="py-8 flex flex-col items-center justify-center space-y-6">
              <div className="text-center space-y-1">
                <div className="text-5xl font-black font-mono text-gray-800 tracking-tight">
                  {formatTime(timeLeft)}
                </div>
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-extrabold uppercase font-mono tracking-wider">
                  <span className={`h-2 w-2 rounded-full ${timerRunning ? 'bg-emerald-500 animate-pulse' : 'bg-gray-300'}`} />
                  <span className={timerMode === 'work' ? 'text-emerald-600' : 'text-emerald-600'}>
                    {timerMode === 'work' ? 'Focus Session' : 'Quick Break'}
                  </span>
                </div>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-100">
                {[
                  { label: "Focus (25m)", value: 1500 },
                  { label: "Short Break (5m)", value: 300 },
                  { label: "Long Break (15m)", value: 900 }
                ].map(p => (
                  <button
                    key={p.value}
                    onClick={() => {
                      setTimerRunning(false);
                      setTimeLeft(p.value);
                      setPresetMinutes(p.value / 60);
                      setTimerMode(p.value === 300 || p.value === 900 ? 'break' : 'work');
                    }}
                    className={`px-3 py-1.5 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                      timeLeft === p.value 
                        ? "bg-emerald-600 text-white shadow-2xs" 
                        : "text-gray-500 hover:text-gray-800 hover:bg-white"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setTimerRunning(!timerRunning)}
                  className={`h-11 px-6 rounded-xl text-white font-extrabold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer ${
                    timerRunning ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/10' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10'
                  }`}
                >
                  {timerRunning ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                  <span>{timerRunning ? "Pause Focus" : "Start Session"}</span>
                </button>

                <button
                  onClick={() => {
                    setTimerRunning(false);
                    setTimeLeft(timerMode === 'work' ? 1500 : 300);
                  }}
                  className="h-11 w-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
                  title="Reset session"
                >
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-gray-100 rounded-2xl text-[11px] text-gray-500 leading-relaxed text-left max-w-md mx-auto">
              💡 <strong>The Pomodoro Technique:</strong>
              <p className="mt-1">Work deeply for 25 minutes, then recharge with a 5-minute breather. Secure +50 Coins upon completing a focus streak!</p>
            </div>
          </div>
        </div>
      )}

      {/* INNOVATION SEGMENT */}
      {activeTab === 'innovation' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {startupProjects.map((proj, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4 flex flex-col justify-between hover:shadow-sm transition-shadow">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold font-mono uppercase bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg">
                    {proj.field}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">By {proj.lead}</span>
                </div>

                <h4 className="font-extrabold text-gray-800 text-base">{proj.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{proj.desc}</p>

                <div className="p-3 bg-emerald-50/30 border border-emerald-100 rounded-xl text-xs">
                  <strong className="text-emerald-900 block font-bold mb-1">🔍 Seeking Collaboration:</strong>
                  <p className="text-gray-600 font-medium">{proj.seeking}</p>
                </div>
              </div>

              <button
                onClick={() => alert(`📩 Application sent to lead ${proj.lead}! They will get in touch on Student Nation chat.`)}
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2.5 rounded-xl text-xs transition-colors shadow-2xs cursor-pointer"
              >
                Apply to Collaborate / Cofound
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
