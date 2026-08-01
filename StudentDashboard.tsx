import React, { useState } from "react";
import { motion } from "motion/react";
import { UserStats } from "../types";
import { 
  CheckSquare, Plus, Trash2, Calendar, TrendingUp, Clock, Bell, CalendarDays, 
  History, Compass, AlertCircle, Edit3, ArrowRight, BookOpen, CheckCircle, XCircle 
} from "lucide-react";

interface Props {
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  setActiveTab?: (tab: string) => void;
}

export default function StudentDashboard({ userStats, setUserStats, setActiveTab }: Props) {
  // --- GPA Calculator State ---
  const [semesters, setSemesters] = useState([
    { id: 1, gpa: 8.4, credits: 20 },
    { id: 2, gpa: 8.8, credits: 22 },
    { id: 3, gpa: 8.5, credits: 21 },
  ]);
  const [newGpa, setNewGpa] = useState("");
  const [newCredits, setNewCredits] = useState("");

  const calculateCGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    semesters.forEach(s => {
      totalPoints += s.gpa * s.credits;
      totalCredits += s.credits;
    });
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  };

  const handleAddSemester = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(newGpa);
    const c = parseInt(newCredits);
    if (!isNaN(g) && !isNaN(c) && g >= 0 && g <= 10 && c > 0) {
      setSemesters([...semesters, { id: Date.now(), gpa: g, credits: c }]);
      setNewGpa("");
      setNewCredits("");
    }
  };

  // --- Attendance States & Mistakes Corrector ---
  const [todayStatus, setTodayStatus] = useState<"Present" | "Absent" | "Unmarked">(() => {
    const saved = localStorage.getItem("sn_today_attendance");
    return (saved as any) || "Unmarked";
  });
  const [showAttendanceEditor, setShowAttendanceEditor] = useState(false);
  const [attendanceHistory, setAttendanceHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem("sn_attendance_history");
    return saved ? JSON.parse(saved) : ["Present", "Present", "Absent", "Present", "Present", "Present", "Absent", "Present"];
  });

  const handleMarkTodayAttendance = (status: "Present" | "Absent") => {
    setTodayStatus(status);
    localStorage.setItem("sn_today_attendance", status);
    
    const newHist = [status, ...attendanceHistory];
    setAttendanceHistory(newHist);
    localStorage.setItem("sn_attendance_history", JSON.stringify(newHist));

    // Also update overall stats for Mathematics or default subject to keep it dynamic
    setUserStats(prev => {
      const subject = Object.keys(prev.attendance)[0] || "Mathematics-I";
      const current = prev.attendance[subject] || { attended: 18, total: 20 };
      const newAttended = status === "Present" ? current.attended + 1 : current.attended;
      const newTotal = current.total + 1;
      return {
        ...prev,
        attendance: {
          ...prev.attendance,
          [subject]: { attended: newAttended, total: newTotal }
        }
      };
    });
    alert(`Today's Attendance marked as: ${status === "Present" ? "✅ Present" : "❌ Absent"}!`);
  };

  const handleEditTodayAttendance = (status: "Present" | "Absent") => {
    setTodayStatus(status);
    localStorage.setItem("sn_today_attendance", status);
    
    // Replace the first item in history with corrected status
    const newHist = [...attendanceHistory];
    if (newHist.length > 0) {
      newHist[0] = status;
    } else {
      newHist.push(status);
    }
    setAttendanceHistory(newHist);
    localStorage.setItem("sn_attendance_history", JSON.stringify(newHist));
    setShowAttendanceEditor(false);
    alert(`Attendance corrected successfully! Status is now: ${status === "Present" ? "Present" : "Absent"}.`);
  };

  const handleAttendanceChange = (subject: string, change: "attend" | "miss") => {
    setUserStats(prev => {
      const subjectStats = prev.attendance[subject];
      if (!subjectStats) return prev;
      
      const newAttended = change === "attend" ? subjectStats.attended + 1 : subjectStats.attended;
      const newTotal = subjectStats.total + 1;
      
      return {
        ...prev,
        attendance: {
          ...prev.attendance,
          [subject]: { attended: newAttended, total: newTotal }
        }
      };
    });
  };

  const [newSubject, setNewSubject] = useState("");
  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim()) return;
    setUserStats(prev => ({
      ...prev,
      attendance: {
        ...prev.attendance,
        [newSubject.trim()]: { attended: 0, total: 0 }
      }
    }));
    setNewSubject("");
  };

  const handleRemoveSubject = (subjectName: string) => {
    setUserStats(prev => {
      const copy = { ...prev.attendance };
      delete copy[subjectName];
      return { ...prev, attendance: copy };
    });
  };

  // Calculate overall attendance percentage across all subjects
  const getOverallAttendancePercentage = () => {
    let totalAttended = 0;
    let totalClasses = 0;
    Object.values(userStats.attendance).forEach(val => {
      totalAttended += val.attended;
      totalClasses += val.total;
    });
    return totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;
  };

  // --- Assignments / Goals State ---
  const [goals, setGoals] = useState([
    { id: "g-1", text: "Complete Machine Learning Unit 2 Assignment", done: false, due: "In 2 days" },
    { id: "g-2", text: "Register for Sports Football Meet", due: "July 12", done: true },
    { id: "g-3", text: "Download and read Lab Manual 3", due: "Tonight", done: false }
  ]);
  const [newGoalText, setNewGoalText] = useState("");
  const [newGoalDue, setNewGoalDue] = useState("");

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    setGoals([...goals, { id: `g-${Date.now()}`, text: newGoalText, due: newGoalDue || "Ongoing", done: false }]);
    setNewGoalText("");
    setNewGoalDue("");
  };

  const handleToggleGoal = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, done: !g.done } : g));
  };

  // --- Smart Timetable Data ---
  const weekdayTimetable = {
    "Monday": ["09:00 AM - DSA Lecture", "11:00 AM - DBMS Lab", "02:00 PM - Java OOP Programming"],
    "Tuesday": ["09:00 AM - Discrete Mathematics", "11:00 AM - Computer Architecture", "02:00 PM - Career Prep Seminar"],
    "Wednesday": ["10:00 AM - Technical Coding Test", "01:00 PM - DBMS Lecture", "03:00 PM - Placement Session"],
    "Thursday": ["09:00 AM - DSA Lecture", "11:00 AM - Computer Architecture", "02:00 PM - Sports Hour"],
    "Friday": ["10:00 AM - Practical File Viva", "01:00 PM - AI & Machine Learning Lab", "04:00 PM - Weekly Quiz Battle"]
  };
  const [selectedDay, setSelectedDay] = useState<keyof typeof weekdayTimetable>("Monday");

  // --- Academic Calendar Milestones ---
  const academicCalendar = [
    { date: "July 08", event: "Chess Gladiators Rapid Meet" },
    { date: "July 12", event: "National Smart Campus Hackathon" },
    { date: "July 20", event: "Midterm Evaluation Exams Begin" },
    { date: "July 25", event: "Core Placement Drive Deadline" },
    { date: "Aug 10", event: "Mini Project Code Submissions" }
  ];

  // --- Recent Activity logs ---
  const recentActivityLogs = [
    { log: "Marked Today's Attendance as Present", time: "Just now" },
    { log: "Calculated multi-semester CGPA projection: 8.57", time: "1 hour ago" },
    { log: "Registered for Smart Campus Hackathon", time: "3 hours ago" },
    { log: "Recorded Laundry expense of ₹80 in Budget tracker", time: "Yesterday" }
  ];

  // --- Mock Notifications ---
  const notificationsList = [
    { title: "Attendance Shortage Warning", desc: "Your DBMS lecture attendance is 74%. Attend next class to stay safe!", urgent: true },
    { title: "New Thrifty Listing", desc: "BTwin Hybrid Cycle listed for ₹4,200 in Hostel Blocks.", urgent: false },
    { title: "Hackathon Closing Soon", desc: "National Hackathon registration closes in 3 hours. Register now to earn 300 XP!", urgent: false }
  ];

  const overallAttPct = getOverallAttendancePercentage();

  return (
    <div className="space-y-6 animate-fade-in" id="student-bento-dashboard">
      
      {/* 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center justify-between"
        >
          <div>
            <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-wider block">Wallet Coins</span>
            <h3 className="text-xl font-black text-gray-800 mt-0.5">{userStats.coins} Coins</h3>
            <span className="text-[9px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-bold mt-1.5 inline-block">XP: {userStats.xp}</span>
          </div>
          <div className="p-2 bg-amber-50 rounded-xl text-amber-500">
            <TrendingUp size={20} />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center justify-between"
        >
          <div>
            <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-wider block">Global Tier</span>
            <h3 className="text-xl font-black text-gray-800 mt-0.5">Level {userStats.level}</h3>
            <span className="text-[9px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full font-bold mt-1.5 inline-block">PRO STATUS</span>
          </div>
          <div className="p-2 bg-blue-50 rounded-xl text-blue-500">
            <CheckSquare size={20} />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center justify-between"
        >
          <div>
            <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-wider block">Overall CGPA</span>
            <h3 className="text-xl font-black text-gray-800 mt-0.5">{calculateCGPA()}</h3>
            <span className="text-[9px] text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-bold mt-1.5 inline-block">Target: {userStats.targetGpa}</span>
          </div>
          <div className="p-2 bg-green-50 rounded-xl text-green-500">
            <BookOpen size={20} />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center justify-between"
        >
          <div>
            <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-wider block">Study Hours</span>
            <h3 className="text-xl font-black text-gray-800 mt-0.5">{userStats.studyHoursThisWeek} hrs</h3>
            <span className="text-[9px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full font-bold mt-1.5 inline-block">THIS WEEK</span>
          </div>
          <div className="p-2 bg-indigo-50 rounded-xl text-indigo-500">
            <Clock size={20} />
          </div>
        </motion.div>
      </div>

      {/* Modern Bento Grid Layout containing exactly the 8 specified cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* WIDGET 1: ATTENDANCE CARD (Dual Height, large layout) */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="lg:col-span-2 bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-5 flex flex-col justify-between"
          id="attendance-monitor-card"
        >
          <div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
              <div>
                <h3 className="font-extrabold text-gray-800 text-sm sm:text-base flex items-center gap-1.5">
                  <Calendar className="text-emerald-500" size={18} /> Semester Attendance Monitor
                </h3>
                <p className="text-[10px] text-gray-400 font-medium">Maintain above 75% class presence for academic clearance</p>
              </div>
              <div className="flex items-center gap-3">
                {/* SVG Progress Circle */}
                <div className="relative h-12 w-12 shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-100"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <motion.path
                      className={overallAttPct >= 75 ? "text-emerald-500" : "text-amber-500"}
                      strokeDasharray={`${overallAttPct}, 100`}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      initial={{ strokeDasharray: "0, 100" }}
                      animate={{ strokeDasharray: `${overallAttPct}, 100` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-black font-mono text-gray-800">{overallAttPct}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Calendar Illustration Card */}
              <div className="flex items-center gap-3.5 bg-slate-50/80 p-4 rounded-2xl border border-gray-100 relative overflow-hidden">
                <div className="absolute right-[-10px] bottom-[-10px] opacity-10 text-emerald-500 pointer-events-none">
                  <Calendar size={80} />
                </div>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex flex-col items-center justify-center shadow-sm shrink-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100">Today</span>
                  <span className="text-lg font-black -mt-1 leading-none font-mono">Present</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block font-mono">Status Tracker</span>
                  <p className="text-xs font-extrabold text-gray-700 leading-tight">Alex Mercer</p>
                  <p className="text-[10px] text-gray-500 font-medium">CS Year-2 • Section B</p>
                </div>
              </div>

              {/* Attendance Decision Panel with Green Check Animation */}
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-gray-100 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[9px] text-gray-400 font-bold uppercase block font-mono">Class Entry</span>
                    <strong className="text-xs font-black text-gray-800">
                      {todayStatus === "Present" ? "Present Today" : todayStatus === "Absent" ? "Absent Today" : "Not Logged"}
                    </strong>
                  </div>

                  {todayStatus === "Present" && (
                    <motion.div 
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12 }}
                      className="h-7 w-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                    >
                      <CheckCircle size={16} strokeWidth={3} className="animate-pulse" />
                    </motion.div>
                  )}
                  {todayStatus === "Absent" && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="h-7 w-7 rounded-full bg-red-500 text-white flex items-center justify-center"
                    >
                      <XCircle size={16} strokeWidth={3} />
                    </motion.div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleMarkTodayAttendance("Present")}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-1.5 rounded-xl text-[10px] cursor-pointer transition-all shadow-3xs hover:shadow-xs text-center"
                  >
                    Present
                  </button>
                  <button
                    onClick={() => handleMarkTodayAttendance("Absent")}
                    className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-extrabold py-1.5 rounded-xl text-[10px] cursor-pointer transition-colors text-center"
                  >
                    Absent
                  </button>
                  <button
                    onClick={() => setShowAttendanceEditor(!showAttendanceEditor)}
                    className="bg-slate-100 hover:bg-slate-200 text-gray-600 font-bold px-2.5 py-1.5 rounded-xl text-[10px] cursor-pointer transition-colors text-center"
                    title="Correct mistakes"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>

            {/* Attendance Corrections Popover */}
            {showAttendanceEditor && (
              <div className="bg-slate-50 border border-emerald-100 rounded-2xl p-3 mb-4 text-xs animate-fade-in space-y-2">
                <span className="font-extrabold text-emerald-950 block">🔧 Correct Attendance Log:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditTodayAttendance("Present")}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold px-3 py-1.5 rounded-lg text-[10px] transition-colors"
                  >
                    Change to Present ✅
                  </button>
                  <button
                    onClick={() => handleEditTodayAttendance("Absent")}
                    className="bg-red-50 hover:bg-red-100 text-red-700 font-extrabold px-3 py-1.5 rounded-lg text-[10px] transition-colors"
                  >
                    Change to Absent ❌
                  </button>
                </div>
              </div>
            )}

            {/* Attendance History */}
            <div className="space-y-1.5 mb-4">
              <span className="text-[9px] text-gray-400 font-bold uppercase block tracking-wider font-mono">Last 8 Days Attendance Activity</span>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {attendanceHistory.slice(0, 8).map((status, idx) => (
                  <div
                    key={idx}
                    className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold font-mono text-center shrink-0 flex flex-col justify-center items-center min-w-[50px] ${
                      status === "Present" 
                        ? "bg-emerald-50/70 border-emerald-100 text-emerald-800" 
                        : "bg-red-50/70 border-red-100 text-red-800"
                    }`}
                  >
                    <span className="text-xs">{status === "Present" ? "✓" : "✗"}</span>
                    <span className="text-[7px] text-gray-400 uppercase mt-0.5 font-sans font-medium">Day-{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subject-Wise Tracker list */}
            <div className="space-y-2 max-h-48 overflow-y-auto border-t border-gray-100 pt-3">
              <span className="text-[9px] text-gray-400 font-bold uppercase block tracking-wider font-mono">Subject-Wise Detail & Predictions</span>
              {Object.entries(userStats.attendance).map(([subject, { attended, total }]) => {
                const percentage = total > 0 ? (attended / total) * 100 : 0;
                const isEligible = percentage >= 75;
                const futurePercentage = total > 0 ? ((attended + 3) / (total + 3)) * 100 : 100;
                
                return (
                  <div key={subject} className="p-3 border border-gray-100 rounded-2xl hover:bg-slate-50/60 transition-colors">
                    <div className="flex justify-between items-center mb-1 text-xs">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-gray-700 font-bold">{subject}</strong>
                        <button 
                          onClick={() => handleRemoveSubject(subject)} 
                          className="text-gray-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                      <span className={`px-2 py-0.5 rounded-md font-mono text-[9px] font-black ${isEligible ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                        {percentage.toFixed(0)}% ({attended}/{total})
                      </span>
                    </div>

                    <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden mb-1.5">
                      <div 
                        className={`h-full rounded-full ${isEligible ? "bg-emerald-500" : "bg-red-500"}`} 
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px]">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleAttendanceChange(subject, "attend")}
                          className="text-emerald-600 hover:underline font-extrabold cursor-pointer"
                        >
                          + Present
                        </button>
                        <button 
                          onClick={() => handleAttendanceChange(subject, "miss")}
                          className="text-red-600 hover:underline font-extrabold cursor-pointer"
                        >
                          + Absent
                        </button>
                      </div>
                      <span className="text-gray-400 font-medium">
                        Attend 3 classes → <strong className="text-gray-600 font-bold">{futurePercentage.toFixed(0)}%</strong>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Subject form */}
          <form onSubmit={handleAddSubject} className="flex gap-2 mt-2 pt-3 border-t border-gray-50 text-xs">
            <input
              type="text"
              required
              placeholder="Add New Subject to monitor (e.g., Compiler Design)"
              className="flex-1 p-2 border border-gray-200 rounded-xl bg-white text-xs"
              value={newSubject}
              onChange={e => setNewSubject(e.target.value)}
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl transition-colors">
              + Add Subject
            </button>
          </form>
        </motion.div>

        {/* WIDGET 2: TIMETABLE CARD */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-4"
        >
          <div className="border-b border-gray-50 pb-2">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <CalendarDays className="text-indigo-600" size={16} /> Campus Smart Timetable
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Weekly day-wise college class scheduling</p>
          </div>

          <div className="flex gap-1 overflow-x-auto pb-1">
            {Object.keys(weekdayTimetable).map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day as any)}
                className={`px-2.5 py-1 text-[10px] font-extrabold rounded-lg shrink-0 transition-colors cursor-pointer ${
                  selectedDay === day 
                    ? "bg-indigo-600 text-white" 
                    : "bg-slate-50 text-gray-400 hover:bg-slate-100 hover:text-gray-800"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {weekdayTimetable[selectedDay].map((cls, i) => (
              <div key={i} className="p-3 bg-slate-50/70 border-l-4 border-indigo-500 rounded-xl text-xs font-semibold text-gray-700 shadow-3xs">
                {cls}
              </div>
            ))}
          </div>
        </motion.div>

        {/* WIDGET 3: UPCOMING ASSIGNMENTS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3"
        >
          <div className="border-b border-gray-50 pb-2">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <CheckSquare className="text-indigo-600" size={16} /> Upcoming Assignments
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Complete tasks to stay in top academic standing</p>
          </div>

          {/* List */}
          <div className="space-y-2 max-h-[140px] overflow-y-auto">
            {goals.map(g => (
              <div 
                key={g.id}
                onClick={() => handleToggleGoal(g.id)}
                className={`p-2.5 rounded-xl border flex items-center justify-between text-xs cursor-pointer transition-all ${
                  g.done ? "bg-slate-50 border-gray-100 text-gray-400 line-through" : "bg-white border-gray-100 hover:bg-slate-50 text-gray-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${g.done ? "bg-indigo-600 border-indigo-600" : "border-gray-300"}`}>
                    {g.done && <span className="text-white text-[9px]">✓</span>}
                  </div>
                  <span className="font-bold">{g.text}</span>
                </div>
                <span className="text-[9px] font-mono font-bold bg-slate-100 text-gray-400 px-1.5 py-0.5 rounded-md">
                  {g.due}
                </span>
              </div>
            ))}
          </div>

          {/* Add mini goal */}
          <form onSubmit={handleAddGoal} className="pt-2 border-t border-gray-50 space-y-1.5 text-xs">
            <input
              type="text"
              required
              placeholder="Add Assignment text..."
              className="w-full p-2 border border-gray-200 rounded-xl bg-white text-xs"
              value={newGoalText}
              onChange={e => setNewGoalText(e.target.value)}
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Due (e.g. Tonight)"
                className="flex-1 p-2 border border-gray-200 rounded-xl bg-white text-xs"
                value={newGoalDue}
                onChange={e => setNewGoalDue(e.target.value)}
              />
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded-xl transition-colors shrink-0">
                Add
              </button>
            </div>
          </form>
        </motion.div>

        {/* WIDGET 4: NOTIFICATIONS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3"
        >
          <div className="border-b border-gray-50 pb-1.5">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <Bell className="text-indigo-600" size={16} /> Campus Notifications
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Instant alerts from student councils & shops</p>
          </div>

          <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
            {notificationsList.map((notif, idx) => (
              <div 
                key={idx} 
                className={`p-3 rounded-2xl border flex items-start gap-2 text-xs leading-normal ${
                  notif.urgent 
                    ? "bg-rose-50 border-rose-100 text-rose-950" 
                    : "bg-slate-50/60 border-slate-100 text-gray-700"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${notif.urgent ? "bg-red-600" : "bg-indigo-400"}`} />
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs">{notif.title}</h4>
                  <p className="text-[10px] text-gray-400 leading-snug">{notif.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* WIDGET 5: UPCOMING EVENTS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3"
        >
          <div className="border-b border-gray-50 pb-1.5">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <Calendar className="text-indigo-600" size={16} /> Upcoming Events
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Inter-college fests & opportunities nearby</p>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto">
            <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-xs space-y-1">
              <span className="text-[9px] font-black font-mono uppercase bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">
                CULTURAL FEST
              </span>
              <h4 className="font-extrabold text-gray-800">Anokha Cultural Fest 2026</h4>
              <p className="text-[10px] text-gray-400">Date: July 06 | Location: NIT Hyderabad</p>
            </div>
            <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-xs space-y-1">
              <span className="text-[9px] font-black font-mono uppercase bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">
                HACKATHON
              </span>
              <h4 className="font-extrabold text-gray-800">Smart Campus Hackathon</h4>
              <p className="text-[10px] text-gray-400">Date: July 12 | Location: ICIT Bengaluru</p>
            </div>
          </div>
        </motion.div>

        {/* WIDGET 6: ACADEMIC CALENDAR */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3"
        >
          <div className="border-b border-gray-50 pb-1.5">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <Calendar className="text-indigo-600" size={16} /> Academic Milestones Calendar
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Important university administrative dates</p>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto">
            {academicCalendar.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-slate-50/80 rounded-xl text-xs">
                <span className="font-bold text-gray-700 truncate mr-2">{item.event}</span>
                <span className="text-[9px] font-mono font-bold bg-slate-200 text-gray-500 px-2 py-0.5 rounded-md shrink-0">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* WIDGET 7: RECENT ACTIVITY */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3"
        >
          <div className="border-b border-gray-50 pb-1.5">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <History className="text-indigo-600" size={16} /> Recent Activity Logs
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Audit trail of actions you completed</p>
          </div>

          <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
            {recentActivityLogs.map((log, idx) => (
              <div key={idx} className="flex justify-between items-start text-xs border-b border-gray-50 pb-2 last:border-0">
                <span className="font-medium text-gray-600 leading-snug">{log.log}</span>
                <span className="text-[9px] font-mono text-gray-400 ml-2 whitespace-nowrap">{log.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* WIDGET 8: QUICK ACCESS SHORTCUTS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3 lg:col-span-1"
        >
          <div className="border-b border-gray-50 pb-1.5">
            <h3 className="font-extrabold text-gray-800 text-sm flex items-center gap-1.5">
              <Compass className="text-indigo-600" size={16} /> Quick Access Shortcuts
            </h3>
            <p className="text-[10px] text-gray-400 font-medium">Quickly jump across important student portals</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <button 
              onClick={() => setActiveTab && setActiveTab("education_hub")}
              className="p-3 bg-slate-50 hover:bg-indigo-50 border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-indigo-700 font-bold"
            >
              📖 Education
            </button>
            <button 
              onClick={() => setActiveTab && setActiveTab("career_study_planner")}
              className="p-3 bg-slate-50 hover:bg-indigo-50 border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-indigo-700 font-bold"
            >
              🗺️ Roadmap
            </button>
            <button 
              onClick={() => setActiveTab && setActiveTab("student_arena_play")}
              className="p-3 bg-slate-50 hover:bg-indigo-50 border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-indigo-700 font-bold"
            >
              🎮 Arena Quiz
            </button>
            <button 
              onClick={() => setActiveTab && setActiveTab("thrift_marketplace")}
              className="p-3 bg-slate-50 hover:bg-indigo-50 border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-indigo-700 font-bold"
            >
              🛍️ Thrift Store
            </button>
          </div>
        </motion.div>

      </div>

      {/* Embedded Mini GPA CGPA Calculator Grid */}
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs"
      >
        <h3 className="font-extrabold text-gray-800 text-sm mb-3">🎓 Multi-Semester GPA & CGPA Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50/70 p-4 rounded-2xl border border-green-100/60 flex flex-col justify-center text-center">
            <span className="text-[10px] text-green-700 font-bold font-mono uppercase tracking-wider block">PROJECTED CUMULATIVE CGPA</span>
            <strong className="text-3xl font-black text-green-900 mt-1">{calculateCGPA()} / 10</strong>
          </div>

          {/* List semesters */}
          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {semesters.map((s, idx) => (
              <div key={s.id} className="flex justify-between items-center text-xs p-2 bg-slate-50 rounded-lg">
                <span className="font-bold text-gray-600">Semester {idx + 1}</span>
                <span className="font-extrabold text-gray-800">{s.gpa} GPA ({s.credits} Credits)</span>
              </div>
            ))}
          </div>

          {/* Add Form */}
          <form onSubmit={handleAddSemester} className="space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.01"
                required
                placeholder="Semester GPA (e.g. 8.6)"
                className="p-2 border border-gray-200 rounded-xl bg-white"
                value={newGpa}
                onChange={e => setNewGpa(e.target.value)}
              />
              <input
                type="number"
                required
                placeholder="Credits (e.g. 21)"
                className="p-2 border border-gray-200 rounded-xl bg-white"
                value={newCredits}
                onChange={e => setNewCredits(e.target.value)}
              />
            </div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-2 rounded-xl transition-all">
              + Add Semester Data
            </button>
          </form>
        </div>
      </motion.div>

    </div>
  );
}
