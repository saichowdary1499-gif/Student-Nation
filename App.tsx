import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { jsPDF } from "jspdf";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import StudentDashboard from "./components/StudentDashboard";
import EducationHub from "./components/EducationHub";
import CareerRoadmapHub from "./components/CareerRoadmapHub";
import StudentArena from "./components/StudentArena";
import StudentLifeHub from "./components/StudentLifeHub";
import SportsHub from "./components/SportsHub";
import MarketplaceHub from "./components/MarketplaceHub";
import CollegeEventsHub from "./components/CollegeEventsHub";
import AdditionalFeaturesHub from "./components/AdditionalFeaturesHub";
import AIHub from "./components/AIHub";
import HomeDashboard from "./components/HomeDashboard";
import FilmMakersHub from "./components/FilmMakersHub";
import StudentClubsHub from "./components/StudentClubsHub";
import PartTimeOpportunitiesHub from "./components/PartTimeOpportunitiesHub";
import ResumeCreationHub from "./components/ResumeCreationHub";
import LaundryClubHub from "./components/LaundryClubHub";
import ReferenceVideosHub from "./components/ReferenceVideosHub";
import FeedbackHub from "./components/FeedbackHub";
import ChallengesHub from "./components/ChallengesHub";
import NotificationsCenterModal from "./components/NotificationsCenterModal";
import { UserStats, NotificationItem, RentedPdfItem, PurchasedPdfItem } from "./types";
import { INITIAL_USER_STATS, REWARD_BADGES } from "./data/mockData";
import { 
  GraduationCap, 
  LayoutDashboard, 
  Compass, 
  Trophy, 
  Home, 
  Activity, 
  MessageCircle, 
  ShoppingBag, 
  Award, 
  Coins, 
  Flame, 
  Menu, 
  X,
  Sparkles,
  Heart,
  Share2,
  Sun,
  Moon,
  User,
  Bell,
  Briefcase,
  FileText,
  Shirt,
  Video,
  Users,
  Phone,
  MapPin,
  Building2,
  Settings,
  LogOut,
  Mail,
  Lock,
  LockOpen,
  CheckCircle2,
  Sliders,
  Database,
  Smartphone,
  Eye,
  Trash2,
  Search,
  Filter,
  Download,
  Paintbrush,
  Layers,
  Type,
  Grid,
  RefreshCw,
  ShieldCheck,
  QrCode,
  Copy,
  Check,
  ArrowLeft,
  Calendar,
  Smile,
  Film
} from "lucide-react";

export default function App() {
  const [userStats, setUserStats] = useState<UserStats>(INITIAL_USER_STATS);
  const [badges, setBadges] = useState(REWARD_BADGES);
  const [badgeSearch, setBadgeSearch] = useState("");
  const [badgeFilter, setBadgeFilter] = useState<"All" | "Unlocked" | "Locked">("All");
  const [activeTab, setActiveTab] = useState<string>("home"); // Default to modern grid home
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  
  // Login & Registration State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem("student-nation-logged-in");
    return saved === "true"; // Default to false so user must log in first as requested
  });

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [loginEmail, setLoginEmail] = useState("alex.mercer@studentnation.edu");
  const [loginPassword, setLoginPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);

  // Registration Form States
  const [regFullName, setRegFullName] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPlace, setRegPlace] = useState("");
  const [regCollege, setRegCollege] = useState("");
  const [regBranch, setRegBranch] = useState("Computer Science & Engineering");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [authErrorMsg, setAuthErrorMsg] = useState("");

  // Settings state
  const [settingsNotifyEmail, setSettingsNotifyEmail] = useState(true);
  const [settingsMeditationAlert, setSettingsMeditationAlert] = useState(false);
  const [settingsOfflineSync, setSettingsOfflineSync] = useState(true);

  // Profile Customization States
  const [profileName, setProfileName] = useState(() => localStorage.getItem("sn_profile_name") || "Alex Mercer");
  const [profileId, setProfileId] = useState(() => localStorage.getItem("sn_profile_id") || "SN-2024-8849");
  const [profileBranch, setProfileBranch] = useState(() => localStorage.getItem("sn_profile_branch") || "Computer Science & Engineering");
  const [profileSem, setProfileSem] = useState(() => localStorage.getItem("sn_profile_sem") || "Semester 4");
  const [profileYear, setProfileYear] = useState(() => localStorage.getItem("sn_profile_year") || "Active Year 2");
  const [profilePhoto, setProfilePhoto] = useState(() => localStorage.getItem("sn_profile_photo") || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80");
  const [collegeLogo, setCollegeLogo] = useState("🏛️");
  const [profilePassword, setProfilePassword] = useState("password123");
  const [selectedJersey, setSelectedJersey] = useState(() => localStorage.getItem("sn_profile_jersey") || "Emerald Dragons");
  const [jerseyNumber, setJerseyNumber] = useState(() => localStorage.getItem("sn_profile_jersey_num") || "10");
  const [jerseyColor, setJerseyColor] = useState(() => localStorage.getItem("sn_profile_jersey_color") || "#10b981");
  const [jerseyAccentColor, setJerseyAccentColor] = useState(() => localStorage.getItem("sn_profile_jersey_accent") || "#ffffff");
  const [jerseyPattern, setJerseyPattern] = useState(() => localStorage.getItem("sn_profile_jersey_pattern") || "Solid");
  const [jerseyFont, setJerseyFont] = useState(() => localStorage.getItem("sn_profile_jersey_font") || "Mono");
  const [showExportConfirmModal, setShowExportConfirmModal] = useState(false);

  // Notifications Center State
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "n1",
      category: "academic",
      title: "New Semester PDFs Uploaded",
      desc: "5 new Data Structures & DBMS reference eBooks available in Education Hub.",
      time: "10 mins ago",
      read: false,
      hubTarget: "education"
    },
    {
      id: "n2",
      category: "jobs",
      title: "New Part-Time Internships Near Campus",
      desc: "InnoTech Labs posted AI & Data Science Student Intern (₹18,000/mo).",
      time: "1 hour ago",
      read: false,
      hubTarget: "parttime"
    },
    {
      id: "n3",
      category: "quiz",
      title: "Twice-Weekly Mega Quiz Live!",
      desc: "30 questions across Coding, Tech & Tollywood. Earn +250 Coins & +500 XP!",
      time: "3 hours ago",
      read: false,
      hubTarget: "challenges"
    },
    {
      id: "n4",
      category: "laundry",
      title: "Express Campus Laundry Discount",
      desc: "Get 10% off on 10 kg student wash bundle doorstep pickup.",
      time: "Yesterday",
      read: true,
      hubTarget: "laundry"
    }
  ]);

  // PDF Rental & Purchase State
  const [rentedPdfs, setRentedPdfs] = useState<RentedPdfItem[]>([
    {
      id: "rent-1",
      pdfId: "pdf-2",
      title: "Database System Concepts & SQL Guide",
      author: "Silberschatz, Korth & Sudarshan",
      rentedDate: "2026-08-01",
      expiryDaysRemaining: 118,
      downloadUrl: "#",
      priceCoins: 20
    }
  ]);

  const [purchasedPdfs, setPurchasedPdfs] = useState<PurchasedPdfItem[]>([
    {
      id: "buy-1",
      pdfId: "pdf-1",
      title: "Data Structures & Algorithms Made Easy",
      author: "Narasimha Karumanchi",
      purchasedDate: "2026-07-20",
      downloadUrl: "#",
      priceCoins: 50
    }
  ]);

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Shareable Profile QR Code States
  const [showQrModal, setShowQrModal] = useState(false);
  const [copiedQrData, setCopiedQrData] = useState(false);
  const [qrFormatMode, setQrFormatMode] = useState<"card" | "json">("card");

  const getQrPayload = () => {
    if (qrFormatMode === "json") {
      return JSON.stringify({
        organization: "Student Nation",
        studentName: profileName,
        rollId: profileId,
        academicYear: profileYear,
        branch: profileBranch,
        semester: profileSem,
        email: loginEmail,
        college: "Student Nation Technical University",
        verificationStatus: "Verified Student ID",
        level: userStats.level,
        xp: userStats.xp
      }, null, 2);
    } else {
      return `🎓 STUDENT NATION VERIFIED PROFILE
Name: ${profileName}
Roll ID: ${profileId}
Academic Year: ${profileYear}
Branch: ${profileBranch} (${profileSem})
Email: ${loginEmail}
College: Student Nation Technical University
Level: Level ${userStats.level} (${userStats.xp} XP)
Status: Verified Active Student`;
    }
  };

  const handleCopyQrPayload = () => {
    const payload = getQrPayload();
    navigator.clipboard.writeText(payload);
    setCopiedQrData(true);
    setTimeout(() => setCopiedQrData(false), 2500);
  };

  const downloadQrCodeImage = () => {
    const canvas = document.getElementById("student-profile-qrcode-canvas") as HTMLCanvasElement | null;
    if (!canvas) {
      setToastMessage("Error capturing QR code image.");
      return;
    }
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = `${profileName.replace(/\s+/g, "_")}_Profile_QRCode.png`;
    link.click();
    setToastMessage("📲 Profile QR Code saved to downloads!");
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleOpenQrModal = (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { x, y },
        colors: ['#10b981', '#14b8a6', '#06b6d4', '#f59e0b', '#ec4899']
      });
    } else {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
    setShowQrModal(true);
  };

  // Debounced Auto-Save State & Effect for Profile Settings
  const [autoSaveStatus, setAutoSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const isFirstProfileRender = React.useRef(true);

  React.useEffect(() => {
    if (isFirstProfileRender.current) {
      isFirstProfileRender.current = false;
      return;
    }

    setAutoSaveStatus("saving");
    const handler = setTimeout(() => {
      localStorage.setItem("sn_profile_name", profileName);
      localStorage.setItem("sn_profile_id", profileId);
      localStorage.setItem("sn_profile_branch", profileBranch);
      localStorage.setItem("sn_profile_sem", profileSem);
      localStorage.setItem("sn_profile_photo", profilePhoto);
      setAutoSaveStatus("saved");
    }, 500); // 500ms debounce delay

    return () => clearTimeout(handler);
  }, [profileName, profileId, profileBranch, profileSem, profilePhoto]);

  // Theme State
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("student-nation-theme");
    return (saved as "dark" | "light") || "dark";
  });

  React.useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (theme === "light") {
      root.classList.add("light-theme", "light");
      body.classList.add("light-theme", "light");
      root.classList.remove("dark");
      body.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    } else {
      root.classList.remove("light-theme", "light");
      body.classList.remove("light-theme", "light");
      root.classList.add("dark");
      body.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    }
    localStorage.setItem("student-nation-theme", theme);
  }, [theme]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setAuthErrorMsg("Please enter both email and password.");
      return;
    }
    setAuthErrorMsg("");
    setIsLoggedIn(true);
    localStorage.setItem("student-nation-logged-in", "true");
    setActiveTab("home"); // Redirect to existing Student Nation Dashboard
    setToastMessage(`🔓 Welcome back to Student Nation!`);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErrorMsg("");

    if (!regFullName.trim()) {
      setAuthErrorMsg("Please enter your Full Name.");
      return;
    }
    if (!regMobile.trim()) {
      setAuthErrorMsg("Please enter your Mobile Number.");
      return;
    }
    if (!regEmail.trim()) {
      setAuthErrorMsg("Please enter your Email Address.");
      return;
    }
    if (!regPlace.trim()) {
      setAuthErrorMsg("Please enter your Place / City.");
      return;
    }
    if (!regCollege.trim()) {
      setAuthErrorMsg("Please enter your College Name.");
      return;
    }
    if (!regPassword) {
      setAuthErrorMsg("Please enter a Password.");
      return;
    }
    if (regPassword.length < 6) {
      setAuthErrorMsg("Password must be at least 6 characters long.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setAuthErrorMsg("Password and Confirm Password do not match!");
      return;
    }

    // Update profile state with registration data
    setProfileName(regFullName);
    setProfileBranch(regBranch);
    setLoginEmail(regEmail);
    if (regCollege) {
      setCollegeLogo("🏛️");
    }

    // Generate unique roll ID if needed
    const randomId = "SN-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
    setProfileId(randomId);

    // Save to localStorage
    localStorage.setItem("sn_profile_name", regFullName);
    localStorage.setItem("sn_profile_branch", regBranch);
    localStorage.setItem("sn_profile_id", randomId);
    localStorage.setItem("student-nation-logged-in", "true");

    setIsLoggedIn(true);
    setActiveTab("home"); // Redirect to existing Student Nation Dashboard
    setToastMessage(`🎉 Account Created Successfully! Welcome to Student Nation, ${regFullName}!`);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem("student-nation-logged-in", "false");
    setMobileMenuOpen(false);
  };

  const handleExportPDF = () => {
    setShowExportConfirmModal(true);
  };

  const executeExportPDF = () => {
    try {
      const doc = new jsPDF();
      
      // Page styling helper variables
      const darkSlate = [15, 23, 42]; // RGB for #0f172a
      const lightSlate = [248, 250, 252]; // RGB for #f8fafc
      const textSlateDark = [15, 23, 42];
      const textSlateMuted = [100, 116, 139]; // RGB for #64748b
      const accentEmerald = [16, 185, 129]; // RGB for #10b981
      const accentBlue = [59, 130, 246]; // RGB for #3b82f6
      const accentAmber = [245, 158, 11]; // RGB for #f59e0b
      const dividerColor = [226, 232, 240]; // RGB for #e2e8f0

      // 1. HEADER BANNER
      doc.setFillColor(darkSlate[0], darkSlate[1], darkSlate[2]);
      doc.rect(0, 0, 210, 42, 'F');

      // Title & Subtitle
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text("STUDENT NATION REPORT CARD", 15, 18);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(203, 213, 225); // slate-300
      doc.text("OFFICIAL ACADEMIC & CO-CURRICULAR PERFORMANCE SUMMARY", 15, 26);

      // Header Metadata
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184); // slate-400
      doc.text("REPORT ID: SN-REP-2026-X1", 145, 18);
      const generatedDate = new Date().toLocaleDateString("en-US", {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      doc.text(`GENERATED: ${generatedDate}`, 145, 26);
      doc.text("VERIFIED SECURED CERTIFICATE", 145, 33);

      // 2. STUDENT INFORMATION SECTION
      // Section title
      doc.setFillColor(accentEmerald[0], accentEmerald[1], accentEmerald[2]);
      doc.rect(15, 50, 4, 8, 'F');

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text("STUDENT PROFILE DETAILS", 24, 56.5);

      // Section divider line
      doc.setDrawColor(dividerColor[0], dividerColor[1], dividerColor[2]);
      doc.setLineWidth(0.5);
      doc.line(15, 61, 195, 61);

      // Student info fields (Two-Column Layout)
      // Left Column (X = 15)
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("FULL NAME:", 15, 69);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(profileName, 15, 74);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("UNIVERSITY REGISTER ID:", 15, 83);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(profileId, 15, 88);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("ACADEMIC STREAM / BRANCH:", 15, 97);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(profileBranch, 15, 102);

      // Right Column (X = 110)
      doc.setFont("helvetica", "bold");
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("SEMESTER PERIOD:", 110, 69);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(`${profileSem} (${profileYear})`, 110, 74);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("STUDENT EMAIL ADDRESS:", 110, 83);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(loginEmail, 110, 88);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("VARSITY ATHLETICS TEAM:", 110, 97);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(`${selectedJersey} (Squad Jersey No. ${jerseyNumber})`, 110, 102);


      // 3. ACADEMIC & PROGRESS PERFORMANCE
      doc.setFillColor(accentBlue[0], accentBlue[1], accentBlue[2]);
      doc.rect(15, 114, 4, 8, 'F');

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text("ACADEMIC SUMMARY & PERFORMANCE STATS", 24, 120.5);

      doc.setDrawColor(dividerColor[0], dividerColor[1], dividerColor[2]);
      doc.line(15, 125, 195, 125);

      // Three elegant dashboard summary cards
      // Card 1: Grade Score
      doc.setFillColor(lightSlate[0], lightSlate[1], lightSlate[2]);
      doc.rect(15, 130, 56, 23, 'F');
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("GRADE SCORE", 19, 135);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(`Current GPA: ${userStats.gpa.toFixed(2)}`, 19, 141);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(`Target GPA Goal: ${userStats.targetGpa.toFixed(2)}`, 19, 147);

      // Card 2: Student Standing
      doc.setFillColor(lightSlate[0], lightSlate[1], lightSlate[2]);
      doc.rect(77, 130, 56, 23, 'F');
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("STUDENT STANDING", 81, 135);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(`Platform Level: ${userStats.level}`, 81, 141);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(`XP Balance: ${userStats.xp} XP`, 81, 147);

      // Card 3: Curriculum Focus
      doc.setFillColor(lightSlate[0], lightSlate[1], lightSlate[2]);
      doc.rect(139, 130, 56, 23, 'F');
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("CURRICULUM FOCUS", 143, 135);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text(`${userStats.studyHoursThisWeek} Study Hours`, 143, 141);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(`Completed This Week`, 143, 147);


      // 4. SUBJECT ATTENDANCE TRACKER TABLE
      doc.setFillColor(accentAmber[0], accentAmber[1], accentAmber[2]);
      doc.rect(15, 161, 4, 8, 'F');

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text("CAMPUS ATTENDANCE TRACKER", 24, 167.5);

      doc.setDrawColor(dividerColor[0], dividerColor[1], dividerColor[2]);
      doc.line(15, 172, 195, 172);

      // Table Header Row
      doc.setFillColor(241, 245, 249); // slate-100
      doc.rect(15, 176, 180, 8, 'F');
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(textSlateMuted[0], textSlateMuted[1], textSlateMuted[2]);
      doc.text("SUBJECT / SEMESTER COURSE", 18, 181.5);
      doc.text("ATTENDED / TOTAL CLASS", 110, 181.5);
      doc.text("PERCENTAGE", 160, 181.5);

      // Table Data Rows
      const attendanceList = Object.entries(userStats.attendance || {});
      let currentY = 184;

      attendanceList.forEach(([subject, record], index) => {
        // Alternate background rows for modern visual design
        if (index % 2 === 0) {
          doc.setFillColor(248, 250, 252);
          doc.rect(15, currentY, 180, 8, 'F');
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
        doc.text(subject, 18, currentY + 5.5);
        doc.text(`${record.attended} / ${record.total} lectures`, 110, currentY + 5.5);

        const percentageVal = record.total > 0 ? (record.attended / record.total * 100) : 0;
        const percentageStr = `${percentageVal.toFixed(1)}%`;
        
        doc.setFont("helvetica", "bold");
        if (percentageVal < 75) {
          doc.setTextColor(220, 38, 38); // Red-600 alert for low attendance
        } else {
          doc.setTextColor(5, 150, 105); // Emerald-600 healthy attendance
        }
        doc.text(percentageStr, 160, currentY + 5.5);

        // Border row divider
        doc.setDrawColor(dividerColor[0], dividerColor[1], dividerColor[2]);
        doc.line(15, currentY + 8, 195, currentY + 8);

        currentY += 8;
      });


      // 5. ACHIEVED BADGES & CERTIFICATIONS
      const unlockedBadges = badges.filter(b => b.unlocked);
      
      doc.setFillColor(accentEmerald[0], accentEmerald[1], accentEmerald[2]);
      doc.rect(15, 230, 4, 8, 'F');

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(textSlateDark[0], textSlateDark[1], textSlateDark[2]);
      doc.text("ACHIEVED BADGES & CREDENTIALS", 24, 236.5);

      doc.setDrawColor(dividerColor[0], dividerColor[1], dividerColor[2]);
      doc.line(15, 241, 195, 241);

      // Grid of unlocked badges (Two Columns)
      let badgeStartY = 246;
      unlockedBadges.forEach((badge, index) => {
        const isLeft = index % 2 === 0;
        const colX = isLeft ? 15 : 110;
        const currentBadgeY = badgeStartY + Math.floor(index / 2) * 14;

        // Visual badge box container
        doc.setFillColor(240, 253, 250); // Emerald 50
        doc.setDrawColor(209, 250, 229); // Emerald 100
        doc.rect(colX, currentBadgeY, 85, 11, 'FD');

        // Draw visual pill prefix
        doc.setFillColor(52, 211, 153); // Emerald 400
        doc.rect(colX + 3, currentBadgeY + 3, 2, 5, 'F');

        // Badge name
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(5, 150, 105); // Emerald 700
        doc.text(badge.name.toUpperCase(), colX + 8, currentBadgeY + 7);

        // Badge description
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.setTextColor(71, 85, 105); // Slate 600
        doc.text(badge.description, colX + 42, currentBadgeY + 7);
      });


      // 6. BOTTOM FOOTER
      const footerY = 285;
      doc.setDrawColor(dividerColor[0], dividerColor[1], dividerColor[2]);
      doc.line(15, footerY, 195, footerY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(148, 163, 184); // Slate 400
      doc.text("STUDENT NATION OFFICIAL SUMMARY REPORT • ALL RECORDS CRYPTO-SIGNED", 15, footerY + 5);
      doc.text("CONFIDENTIAL ACADEMIC RECORD", 100, footerY + 5, { align: 'center' });
      doc.text("PAGE 1 OF 1", 195, footerY + 5, { align: 'right' });

      // Save PDF file
      const fileNameStr = `${profileName.replace(/\s+/g, "_")}_Academic_Summary_Report.pdf`;
      doc.save(fileNameStr);
      
      setToastMessage("📄 Academic Report PDF generated and downloaded successfully!");
      setTimeout(() => setToastMessage(""), 4000);
    } catch (err) {
      console.error("PDF generation failed: ", err);
      setToastMessage("⚠️ Failed to generate PDF. Please try again.");
      setTimeout(() => setToastMessage(""), 4000);
    }
  };

  const unlockBadge = (badgeId: string) => {
    const isAlreadyUnlocked = badges.some(b => b.id === badgeId && b.unlocked);
    if (isAlreadyUnlocked) return;

    // Trigger vibrant canvas-confetti celebration
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#EC4899']
      });

      // Side confetti cannons burst for enhanced reward experience
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ['#8B5CF6', '#3B82F6', '#10B981']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ['#8B5CF6', '#3B82F6', '#10B981']
        });
      }, 200);
    } catch {
      // Ignore fallback if canvas confetti context fails
    }

    setBadges(prev => prev.map(b => {
      if (b.id === badgeId) {
        return { ...b, unlocked: true };
      }
      return b;
    }));

    setUserStats(prev => ({
      ...prev,
      badges: prev.badges.includes(badgeId) ? prev.badges : [...prev.badges, badgeId],
      xp: prev.xp + 150,
      coins: prev.coins + 50
    }));

    setToastMessage(`🏆 Achievement Unlocked: ${bName(badgeId)}!`);
    setTimeout(() => setToastMessage(""), 4500);
  };

  const bName = (id: string) => {
    switch (id) {
      case "quiz-champ": return "Quiz Master Badge";
      case "ai-collaborator": return "AI Scholar Badge";
      case "fitness-guru": return "Life Balance Champion";
      case "philanthropist": return "Syllabus Donor / Seller";
      default: return "Honorary Award";
    }
  };

  const handleResetApp = () => {
    if (window.confirm("Are you sure you want to reset your academic progress, wallets, and GPA? This will restore defaults.")) {
      setUserStats(INITIAL_USER_STATS);
      setBadges(REWARD_BADGES);
      setActiveTab("home");
      setToastMessage("🔄 Academic statistics reset to system default.");
      setTimeout(() => setToastMessage(""), 4000);
    }
  };

  // Compact Modern Sidebar items
  const sidebarItems = [
    { id: "home", label: "Home Hub", icon: Home },
    { id: "parttime", label: "Part-time Gigs", icon: Briefcase },
    { id: "resume", label: "ATS Resumes", icon: FileText },
    { id: "laundry", label: "Laundry Club", icon: Shirt },
    { id: "videos", label: "Lecture Videos", icon: Video },
    { id: "challenges", label: "Quests & XP", icon: Trophy },
    { id: "clubs", label: "Student Clubs", icon: Users },
    { id: "feedback", label: "Feedback Hub", icon: MessageCircle },
    { id: "profile", label: "My Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Block title helper for top back bar
  const getBlockTitle = (tabId: string) => {
    switch (tabId) {
      case "clubs": return { title: "Student Clubs & Societies", category: "Community Hub" };
      case "dashboard": return { title: "Student Overview Dashboard", category: "Academic Analytics" };
      case "education": return { title: "Academic Notes & Syllabus Hub", category: "Study Vault" };
      case "ai": return { title: "AI Study Scholar Assistant", category: "Intelligence Hub" };
      case "career": return { title: "Career & Placement Roadmap", category: "Professional Growth" };
      case "arena": return { title: "Student Gaming & Quiz Arena", category: "Competitions & XP" };
      case "life": return { title: "Campus Life & Expense Tracker", category: "Daily Utilities" };
      case "sports": return { title: "Sports & Athletics Center", category: "Fitness & Tournaments" };
      case "marketplace": return { title: "Campus Student Marketplace", category: "Buy & Sell Gear" };
      case "scholarships": return { title: "College Events & Fests", category: "Campus Happenings" };
      case "wellness": return { title: "Health & Mindfulness", category: "Student Wellness" };
      case "film": return { title: "Indie Filmmakers & Talent Hub", category: "Creative Network" };
      case "parttime": return { title: "Part-time Opportunities & Gigs", category: "Student Career & Earn" };
      case "resume": return { title: "ATS Resume Creation Hub", category: "Placement Builder" };
      case "laundry": return { title: "Laundry Club Services", category: "Hostel Utilities" };
      case "videos": return { title: "Reference Videos Study Hub", category: "Lecture Video Vault" };
      case "feedback": return { title: "Feedback & Bug Suggestions", category: "Community Voice" };
      case "challenges": return { title: "Quests & Challenges", category: "Gamification & Rewards" };
      case "profile": return { title: "Student Profile & ID Pass", category: "Academic Credentials" };
      case "settings": return { title: "System Settings", category: "Portal Preferences" };
      default: return { title: "Student Portal Block", category: "Workspace Section" };
    }
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeDashboard 
            userStats={userStats} 
            onSelectCategory={(tabId) => {
              setActiveTab(tabId);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            theme={theme}
          />
        );
      case "clubs":
        return <StudentClubsHub />;
      case "dashboard":
        return <StudentDashboard userStats={userStats} setUserStats={setUserStats} setActiveTab={setActiveTab} />;
      case "education":
        return <EducationHub />;
      case "ai":
        return <AIHub unlockBadge={unlockBadge} />;
      case "career":
        return <CareerRoadmapHub />;
      case "arena":
        return (
          <StudentArena 
            userStats={userStats} 
            setUserStats={setUserStats} 
            unlockBadge={unlockBadge} 
          />
        );
      case "life":
        return <StudentLifeHub />;
      case "sports":
        return <SportsHub unlockBadge={unlockBadge} />;
      case "marketplace":
        return <MarketplaceHub unlockBadge={unlockBadge} userStats={userStats} setUserStats={setUserStats} />;
      case "scholarships":
        return <CollegeEventsHub userStats={userStats} setUserStats={setUserStats} />;
      case "wellness":
        return <AdditionalFeaturesHub />;
      case "film":
        return <FilmMakersHub />;
      case "parttime":
        return <PartTimeOpportunitiesHub />;
      case "resume":
        return <ResumeCreationHub />;
      case "laundry":
        return <LaundryClubHub />;
      case "videos":
        return <ReferenceVideosHub />;
      case "feedback":
        return <FeedbackHub />;
      case "challenges":
        return <ChallengesHub userStats={userStats} setUserStats={setUserStats} unlockBadge={unlockBadge} />;
      
      case "profile":
        return (
          <div className="space-y-8 animate-fade-in text-gray-800" id="profile-pane">
            
            {/* Top Interactive Banner Card */}
            <motion.div 
              whileHover={{ scale: 1.01, y: -2 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden transition-all duration-300 hover:border-slate-700 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative flex flex-col lg:flex-row items-center gap-8 pb-6 border-b border-slate-800/80 justify-between">
                
                {/* Profile Photo Upload and Selection */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative group">
                    <img 
                      src={profilePhoto || undefined} 
                      alt="Student Portrait" 
                      className="h-28 w-28 rounded-3xl object-cover border-4 border-emerald-500/40 shadow-lg group-hover:brightness-90 transition-all"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <span className="text-[10px] text-white font-extrabold uppercase font-mono tracking-wider">Change Photo</span>
                    </div>
                  </div>

                  <div className="text-center sm:text-left space-y-2">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                      <h2 className="text-2xl font-black">{profileName}</h2>
                      <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-3 py-1 rounded-md border border-emerald-500/30 font-mono">
                        {profileYear}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400">Roll ID: <span className="font-mono text-emerald-400 font-bold">{profileId}</span></p>
                    <p className="text-sm font-medium text-slate-300">{profileBranch} • {profileSem}</p>
                    <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1.5 font-mono">
                      <Mail size={12} className="text-emerald-500" /> {loginEmail}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
                  {/* College Branding and Logo */}
                  <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 shrink-0 w-full sm:w-auto justify-center sm:justify-start">
                    <span className="text-3xl">{collegeLogo}</span>
                    <div className="text-left">
                      <h4 className="text-xs font-black text-slate-200 uppercase font-mono">Student Nation</h4>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Technical University</p>
                      <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-sm font-mono font-black mt-1 inline-block">ACCREDITED</span>
                    </div>
                  </div>

                  {/* Shareable Profile QR Button */}
                  <button
                    onClick={handleOpenQrModal}
                    id="share-qr-profile-button"
                    className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-slate-100 font-extrabold px-5 py-4 rounded-2xl text-xs flex items-center justify-center gap-2 transition-all border border-slate-700 cursor-pointer active:scale-95 shadow-md"
                  >
                    <QrCode className="text-emerald-400 shrink-0" size={16} />
                    <span>Shareable Profile QR</span>
                  </button>

                  {/* Export PDF Button */}
                  <button
                    onClick={handleExportPDF}
                    id="export-pdf-profile-button"
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold px-5 py-4 rounded-2xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/10 cursor-pointer active:scale-95"
                  >
                    <Download className="text-white shrink-0" size={15} />
                    <span>Export Profile (PDF)</span>
                  </button>
                </div>
              </div>

              {/* Wallet Summary metrics */}
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-800/40">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider font-mono">XP Wallet Balance</span>
                  <p className="text-xl font-black text-emerald-400 mt-0.5 font-mono">{userStats.xp} XP</p>
                </div>
                <div className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-800/40">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider font-mono">Coins Banked</span>
                  <p className="text-xl font-black text-amber-500 mt-0.5 font-mono">{userStats.coins} C</p>
                </div>
                <div className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-800/40">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider font-mono">Current Level</span>
                  <p className="text-xl font-black text-indigo-400 mt-0.5 font-mono">Level {userStats.level}</p>
                </div>
                <div className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-800/40">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider font-mono">System Integrity</span>
                  <p className="text-xl font-black text-teal-400 mt-0.5 font-mono">100% SECURE</p>
                </div>
              </div>
            </motion.div>

            {/* Main Interactive Redesign Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Edit Info, Change Photo & Password Form */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Profile Edit & Password Config Panel */}
                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6 transition-all duration-300 hover:shadow-md hover:border-gray-200"
                >
                  <div className="border-b border-gray-50 pb-3 flex justify-between items-center">
                    <div>
                      <h3 className="font-extrabold text-gray-800 text-base">Edit Academic Credentials</h3>
                      <p className="text-xs text-gray-400">Updates propagate across notes, syllabus, and system ID logs.</p>
                    </div>
                    {autoSaveStatus === "saving" && (
                      <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md font-mono flex items-center gap-1.5 animate-pulse">
                        <RefreshCw size={11} className="animate-spin" /> SAVING...
                      </span>
                    )}
                    {autoSaveStatus === "saved" && (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-md font-mono flex items-center gap-1.5">
                        <CheckCircle2 size={11} className="text-emerald-500" /> AUTO-SAVED
                      </span>
                    )}
                    {autoSaveStatus === "idle" && (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-mono">
                        AUTO-SAVE READY
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Student Display Name</label>
                      <input 
                        type="text" 
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">University Registration ID</label>
                      <input 
                        type="text" 
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs font-mono font-bold"
                        value={profileId}
                        onChange={(e) => setProfileId(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Engineering Branch/Stream</label>
                      <input 
                        type="text" 
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
                        value={profileBranch}
                        onChange={(e) => setProfileBranch(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Semester Period</label>
                      <select 
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs font-semibold"
                        value={profileSem}
                        onChange={(e) => setProfileSem(e.target.value)}
                      >
                        <option value="Semester 1">Semester 1</option>
                        <option value="Semester 2">Semester 2</option>
                        <option value="Semester 3">Semester 3</option>
                        <option value="Semester 4">Semester 4 (Current)</option>
                        <option value="Semester 5">Semester 5</option>
                        <option value="Semester 6">Semester 6</option>
                        <option value="Semester 7">Semester 7</option>
                        <option value="Semester 8">Semester 8</option>
                      </select>
                    </div>

                    <div className="col-span-full">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Profile Photo Direct URL</label>
                      <input 
                        type="url" 
                        placeholder="Paste any portrait image URL"
                        className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl bg-white text-xs font-mono"
                        value={profilePhoto}
                        onChange={(e) => setProfilePhoto(e.target.value)}
                      />
                    </div>

                    <div className="col-span-full border-t border-gray-100 pt-4 mt-2">
                      <div className="flex justify-between items-center mb-3">
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Secure Password Credentials</label>
                        <span className="text-[9px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-sm font-mono font-bold uppercase">ALGORITHM: SHA-256</span>
                      </div>
                      <div className="relative">
                        <input 
                          type="password" 
                          className="w-full p-2.5 border border-gray-200 rounded-xl bg-slate-50 font-mono text-xs text-gray-700 select-all"
                          value={profilePassword}
                          onChange={(e) => setProfilePassword(e.target.value)}
                        />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-emerald-600">✓ ENCRYPTED</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Badges Overview Grid - SUBTLE HOVER SCALE ANIMATION APPLIED */}
                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4 transition-all duration-300 hover:shadow-md hover:border-gray-200"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-50 pb-3">
                    <h3 className="text-base font-extrabold text-gray-800 flex items-center gap-2">
                      <Award className="text-amber-500" size={18} /> My Achievements ({badges.filter(b => b.unlocked).length}/{badges.length})
                    </h3>
                    <button 
                      onClick={() => setActiveTab("arena")}
                      className="text-xs text-emerald-600 hover:text-emerald-700 font-extrabold cursor-pointer"
                    >
                      Play Quiz Arena to earn XP & Coins →
                    </button>
                  </div>

                  {/* Search & Filter Controls */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="text"
                        placeholder="Search achievements by name or description..."
                        value={badgeSearch}
                        onChange={e => setBadgeSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-gray-100 bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-700 font-semibold"
                      />
                      {badgeSearch && (
                        <button 
                          onClick={() => setBadgeSearch("")}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Filter className="text-gray-400" size={14} />
                      <span className="text-xs font-bold text-gray-400">Filter:</span>
                      <select
                        value={badgeFilter}
                        onChange={e => setBadgeFilter(e.target.value as any)}
                        className="text-xs rounded-xl border border-gray-100 bg-slate-50/50 py-2.5 pl-3 pr-8 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold text-gray-600 cursor-pointer"
                      >
                        <option value="All">All Badges</option>
                        <option value="Unlocked">Unlocked Only</option>
                        <option value="Locked">Locked Only</option>
                      </select>
                    </div>
                  </div>

                  {(() => {
                    const filteredBadges = badges.filter(badge => {
                      const matchesSearch = 
                        badge.name.toLowerCase().includes(badgeSearch.toLowerCase()) ||
                        badge.description.toLowerCase().includes(badgeSearch.toLowerCase());
                      
                      const matchesFilter = 
                        badgeFilter === "All" ||
                        (badgeFilter === "Unlocked" && badge.unlocked) ||
                        (badgeFilter === "Locked" && !badge.unlocked);

                      return matchesSearch && matchesFilter;
                    });

                    if (filteredBadges.length === 0) {
                      return (
                        <div className="text-center py-8 bg-slate-50/30 rounded-2xl border border-dashed border-slate-200">
                          <Award className="mx-auto text-gray-300 mb-2" size={32} />
                          <p className="text-xs font-semibold text-gray-500">No achievements found matching your search or filter.</p>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <AnimatePresence mode="popLayout">
                          {filteredBadges.map(badge => (
                            <motion.div 
                              layout
                              key={badge.id}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              whileHover={{ scale: 1.05, y: -2 }}
                              transition={{ type: "spring", stiffness: 350, damping: 25 }}
                              className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer ${
                                badge.unlocked 
                                  ? "bg-slate-50/40 border-amber-200 text-gray-800 shadow-2xs hover:border-amber-400" 
                                  : "bg-white border-slate-100 text-gray-400 opacity-50"
                              }`}
                            >
                              <span className="text-3xl filter drop-shadow-sm">{badge.icon}</span>
                              <div>
                                <h4 className="font-extrabold text-xs leading-tight text-gray-800">{badge.name}</h4>
                                <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">{badge.description}</p>
                                <span className={`text-[8px] mt-1 inline-block font-extrabold px-1.5 py-0.5 rounded-full ${
                                  badge.unlocked ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-500"
                                }`}>
                                  {badge.unlocked ? "Unlocked" : "Locked"}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    );
                  })()}
                </motion.div>
              </div>

              {/* Right Column: Student Digital QR Pass & Custom Sport Jersey Selector */}
              <div className="space-y-6">
                
                {/* Shareable Student Digital ID & QR Pass Card */}
                <motion.div 
                  whileHover={{ scale: 1.015, y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl text-white space-y-4 relative overflow-hidden transition-all duration-300 hover:border-slate-700 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer"
                >
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                        <QrCode size={18} />
                      </div>
                      <div>
                        <h3 className="font-black text-sm text-slate-100">Student QR Pass</h3>
                        <p className="text-[10px] text-slate-400 font-mono">Verifiable Academic Digital ID</p>
                      </div>
                    </div>
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md font-mono font-black border border-emerald-500/30">
                      ACTIVE
                    </span>
                  </div>

                  {/* QR Code Canvas / SVG Display Box */}
                  <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center shadow-inner relative group border border-slate-700/50">
                    <QRCodeSVG
                      value={getQrPayload()}
                      size={150}
                      bgColor="#FFFFFF"
                      fgColor="#0F172A"
                      level="H"
                      includeMargin={true}
                    />
                    <div className="mt-2 text-center">
                      <span className="text-[11px] font-black font-mono text-slate-800 uppercase tracking-wider block">
                        {profileName}
                      </span>
                      <span className="text-[9px] font-semibold font-mono text-slate-500 block">
                        {profileId} • {profileYear}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={handleOpenQrModal}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/20 cursor-pointer active:scale-95"
                    >
                      <QrCode size={14} />
                      <span>Expand QR</span>
                    </button>

                    <button
                      onClick={handleCopyQrPayload}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-all cursor-pointer active:scale-95"
                    >
                      {copiedQrData ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      <span>{copiedQrData ? "Copied!" : "Copy Details"}</span>
                    </button>
                  </div>
                </motion.div>
                
                {/* Jersey Selection Card */}
                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-6 transition-all duration-300 hover:shadow-md hover:border-gray-200"
                >
                  <div>
                    <h3 className="font-extrabold text-gray-800 text-sm uppercase tracking-wider font-mono">Custom Campus Jersey</h3>
                    <p className="text-xs text-gray-400">Select your sports team jersey and personalize your active preview.</p>
                  </div>

                  {/* LIVE PREVIEW BOX - BACK OF JERSEY MOCKUP */}
                  <div className="p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-inner border border-gray-100 bg-slate-950 text-white min-h-[220px]">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black pointer-events-none" />
                    
                    {/* Live Jersey graphic template using CSS variable */}
                    <div className="relative z-10 w-36 h-40 flex flex-col items-center justify-start pt-5 rounded-t-3xl border-t-8 border-x-4 transition-all duration-300 shadow-lg overflow-hidden"
                      style={{
                        "--jersey-color": jerseyColor,
                        borderColor: "var(--jersey-color)",
                        background: jerseyPattern === "Solid" ? "var(--jersey-color)" :
                                    jerseyPattern === "Striped" ? "repeating-linear-gradient(45deg, var(--jersey-color), var(--jersey-color) 8px, rgba(15,23,42,0.45) 8px, rgba(15,23,42,0.45) 16px)" :
                                    jerseyPattern === "Camouflage" ? "radial-gradient(circle at 15% 25%, rgba(0,0,0,0.2) 15%, transparent 16%), radial-gradient(circle at 75% 35%, rgba(0,0,0,0.15) 12%, transparent 13%), radial-gradient(circle at 35% 75%, rgba(0,0,0,0.2) 18%, transparent 19%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.15) 14%, transparent 15%), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 16%, transparent 17%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.06) 13%, transparent 14%), linear-gradient(135deg, var(--jersey-color) 0%, #0d1527 100%)" :
                                    "linear-gradient(135deg, var(--jersey-color) 0%, #6366f1 50%, #020617 100%)"
                      } as React.CSSProperties}
                    >
                      {/* Fabric Mesh/Pinhole Texture Overlay */}
                      <div 
                        className="absolute inset-0 pointer-events-none opacity-[0.22] rounded-t-2xl z-0"
                        style={{
                          backgroundImage: `
                            radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.25) 1px, transparent 0),
                            radial-gradient(circle at 3px 3px, rgba(0, 0, 0, 0.4) 1px, transparent 0)
                          `,
                          backgroundSize: "4px 4px",
                          mixBlendMode: "overlay"
                        }}
                      />

                      {/* Collar Trim */}
                      <div 
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-11 h-3 rounded-b-lg z-20 transition-all duration-300 shadow-sm border-x border-b"
                        style={{ 
                          borderColor: "rgba(255,255,255,0.15)",
                          backgroundColor: jerseyAccentColor
                        }}
                      />

                      {/* Left Sleeve/Arm Cuff Trim */}
                      <div 
                        className="absolute left-0 top-10 w-1.5 h-12 rounded-r-md z-20 transition-all duration-300 shadow-xs"
                        style={{ backgroundColor: jerseyAccentColor }}
                      />

                      {/* Right Sleeve/Arm Cuff Trim */}
                      <div 
                        className="absolute right-0 top-10 w-1.5 h-12 rounded-l-md z-20 transition-all duration-300 shadow-xs"
                        style={{ backgroundColor: jerseyAccentColor }}
                      />

                      {/* Athlete/Student Name printed on jersey */}
                      <span 
                        className="text-[10px] font-black tracking-widest text-white/90 uppercase border-b border-white/20 pb-0.5 px-3 max-w-[120px] truncate relative z-10"
                        style={{ fontFamily: jerseyFont === "Mono" ? '"JetBrains Mono", monospace' : jerseyFont === "Serif" ? '"Playfair Display", Georgia, serif' : jerseyFont === "Display" ? '"Oswald", Impact, sans-serif' : '"Inter", sans-serif' }}
                      >
                        {profileName || "STUDENT"}
                      </span>

                      {/* Jersey Squad Number */}
                      <span 
                        className="text-6xl font-black text-white tracking-tighter mt-3 drop-shadow-md relative z-10"
                        style={{ fontFamily: jerseyFont === "Mono" ? '"JetBrains Mono", monospace' : jerseyFont === "Serif" ? '"Playfair Display", Georgia, serif' : jerseyFont === "Display" ? '"Oswald", Impact, sans-serif' : '"Inter", sans-serif' }}
                      >
                        {jerseyNumber || "10"}
                      </span>

                      {/* Team Logo Badge floating */}
                      <div className="absolute bottom-2.5 flex items-center gap-1 bg-black/30 backdrop-blur-xs px-2 py-0.5 rounded-md border border-white/10 relative z-10">
                        <span className="text-[9px] font-mono font-black text-white/80">
                          {selectedJersey === "Emerald Dragons" ? "🐲 DRAGONS" :
                           selectedJersey === "Crimson Gladiators" ? "🛡️ GLADIATORS" :
                           selectedJersey === "Golden Eagles" ? "🦅 EAGLES" :
                           "⚡ STORM"}
                        </span>
                      </div>
                    </div>

                    <span className="relative z-10 text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-4">
                      Live Athletics Jersey Preview
                    </span>
                  </div>

                  {/* Customization controls */}
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Jersey Squad Number</label>
                        <input 
                          type="text" 
                          maxLength={2}
                          className="w-full mt-1.5 p-2 border border-gray-200 rounded-xl bg-white text-center font-mono font-extrabold text-base text-slate-800"
                          value={jerseyNumber}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^0-9]/g, "");
                            setJerseyNumber(val);
                            localStorage.setItem("sn_profile_jersey_num", val);
                          }}
                        />
                      </div>

                      {/* Real-time custom color input utilizing CSS variables */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Jersey Primary Color</label>
                        <div className="flex items-center gap-2.5 bg-slate-50 p-2 rounded-xl border border-gray-200 mt-1.5 h-[42px]">
                          <input 
                            type="color" 
                            id="jersey-color-input"
                            value={jerseyColor} 
                            onChange={(e) => {
                              setJerseyColor(e.target.value);
                              localStorage.setItem("sn_profile_jersey_color", e.target.value);
                            }}
                            className="w-8 h-8 rounded-lg cursor-pointer border border-gray-200 bg-transparent shrink-0"
                          />
                          <div className="text-left overflow-hidden">
                            <span className="text-[10px] font-mono font-black text-gray-700 block uppercase truncate">{jerseyColor}</span>
                            <span className="text-[8px] text-gray-400 block font-semibold leading-none">Base Color</span>
                          </div>
                        </div>
                      </div>

                      {/* Real-time custom accent color input */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Trim Accent Color</label>
                        <div className="flex items-center gap-2.5 bg-slate-50 p-2 rounded-xl border border-gray-200 mt-1.5 h-[42px]">
                          <input 
                            type="color" 
                            id="jersey-accent-color-input"
                            value={jerseyAccentColor} 
                            onChange={(e) => {
                              setJerseyAccentColor(e.target.value);
                              localStorage.setItem("sn_profile_jersey_accent", e.target.value);
                            }}
                            className="w-8 h-8 rounded-lg cursor-pointer border border-gray-200 bg-transparent shrink-0"
                          />
                          <div className="text-left overflow-hidden">
                            <span className="text-[10px] font-mono font-black text-gray-700 block uppercase truncate">{jerseyAccentColor}</span>
                            <span className="text-[8px] text-gray-400 block font-semibold leading-none">Collar & Sleeve Trim</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Jersey Pattern & Font Family Customization */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Pattern Selector with Icons */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Jersey Pattern Layout</label>
                        <div className="grid grid-cols-4 gap-1.5 mt-1.5">
                          {[
                            { id: "Solid", label: "Solid", icon: Paintbrush },
                            { id: "Striped", label: "Stripe", icon: Layers },
                            { id: "Camouflage", label: "Camo", icon: Grid },
                            { id: "Gradient", label: "Grad", icon: Sparkles },
                          ].map((pat) => {
                            const Icon = pat.icon;
                            return (
                              <button
                                key={pat.id}
                                id={`jersey-pattern-${pat.id.toLowerCase()}-btn`}
                                type="button"
                                onClick={() => {
                                  setJerseyPattern(pat.id);
                                  localStorage.setItem("sn_profile_jersey_pattern", pat.id);
                                }}
                                title={`${pat.label} Pattern`}
                                className={`py-1.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                                  jerseyPattern === pat.id
                                    ? "bg-slate-900 border-slate-900 text-white font-extrabold shadow-sm"
                                    : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                }`}
                              >
                                <Icon size={13} className={jerseyPattern === pat.id ? "text-emerald-400 animate-pulse" : "text-gray-400"} />
                                <span className="text-[8.5px] leading-none tracking-tight font-bold">{pat.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Font Family Dropdown */}
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Jersey Font Typography</label>
                        <div className="relative mt-1.5 h-[38px] flex items-center bg-white border border-gray-200 rounded-xl px-2.5 gap-2 hover:border-gray-300 transition-colors">
                          <Type size={14} className="text-gray-400 shrink-0" />
                          <select
                            id="jersey-font-selector"
                            value={jerseyFont}
                            onChange={(e) => {
                              setJerseyFont(e.target.value);
                              localStorage.setItem("sn_profile_jersey_font", e.target.value);
                            }}
                            className="w-full bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer h-full"
                          >
                            <option value="Sans-Serif">Sans-Serif (Clean & Sporty)</option>
                            <option value="Mono">Monospace (Draft Tech)</option>
                            <option value="Serif">Serif (Varsity Classic)</option>
                            <option value="Display">Display (Impact Force)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Official Team Presets Quick-Selector */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Official Team Presets</label>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { name: "Dragon Emerald", color: "#10b981", accent: "#ffffff" },
                          { name: "Gladiator Crimson", color: "#e11d48", accent: "#ffd700" },
                          { name: "Golden Eagle Amber", color: "#f59e0b", accent: "#1e293b" },
                          { name: "Storm Sapphire", color: "#3b82f6", accent: "#facc15" },
                          { name: "Nightshade Orchid", color: "#8b5cf6", accent: "#ffffff" },
                          { name: "Cyberpunk Pink", color: "#ec4899", accent: "#00f0ff" }
                        ].map((preset) => (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => {
                              setJerseyColor(preset.color);
                              localStorage.setItem("sn_profile_jersey_color", preset.color);
                              setJerseyAccentColor(preset.accent);
                              localStorage.setItem("sn_profile_jersey_accent", preset.accent);
                            }}
                            className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                              jerseyColor.toLowerCase() === preset.color.toLowerCase()
                                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                                : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50 hover:text-gray-900"
                            }`}
                          >
                            <span 
                              className="w-2.5 h-2.5 rounded-full block border border-white/20 shrink-0" 
                              style={{ backgroundColor: preset.color }}
                            />
                            <span>{preset.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Image Cards for Jersey Selection */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Select Team League Card</label>
                      
                      <div className="grid grid-cols-2 gap-2.5">
                        
                        {/* Option 1 */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedJersey("Emerald Dragons");
                            localStorage.setItem("sn_profile_jersey", "Emerald Dragons");
                            setJerseyColor("#10b981");
                            localStorage.setItem("sn_profile_jersey_color", "#10b981");
                          }}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedJersey === "Emerald Dragons"
                              ? "bg-emerald-500/10 border-emerald-500 text-emerald-950"
                              : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/50 text-slate-600"
                          }`}
                        >
                          <span className="text-lg block">🐲</span>
                          <strong className="text-[10px] block font-bold leading-tight mt-1">Emerald Dragons</strong>
                          <span className="text-[8px] text-gray-400 font-mono block">Varsity Cricket</span>
                        </button>

                        {/* Option 2 */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedJersey("Crimson Gladiators");
                            localStorage.setItem("sn_profile_jersey", "Crimson Gladiators");
                            setJerseyColor("#e11d48");
                            localStorage.setItem("sn_profile_jersey_color", "#e11d48");
                          }}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedJersey === "Crimson Gladiators"
                              ? "bg-rose-500/10 border-rose-500 text-rose-950"
                              : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/50 text-slate-600"
                          }`}
                        >
                          <span className="text-lg block">🛡️</span>
                          <strong className="text-[10px] block font-bold leading-tight mt-1">Crimson Gladiators</strong>
                          <span className="text-[8px] text-gray-400 font-mono block">Rugby & Soccer</span>
                        </button>

                        {/* Option 3 */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedJersey("Golden Eagles");
                            localStorage.setItem("sn_profile_jersey", "Golden Eagles");
                            setJerseyColor("#f59e0b");
                            localStorage.setItem("sn_profile_jersey_color", "#f59e0b");
                          }}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedJersey === "Golden Eagles"
                              ? "bg-amber-500/10 border-amber-500 text-amber-950"
                              : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/50 text-slate-600"
                          }`}
                        >
                          <span className="text-lg block">🦅</span>
                          <strong className="text-[10px] block font-bold leading-tight mt-1">Golden Eagles</strong>
                          <span className="text-[8px] text-gray-400 font-mono block">Track & Field</span>
                        </button>

                        {/* Option 4 */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedJersey("Neon Storm");
                            localStorage.setItem("sn_profile_jersey", "Neon Storm");
                            setJerseyColor("#3b82f6");
                            localStorage.setItem("sn_profile_jersey_color", "#3b82f6");
                          }}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedJersey === "Neon Storm"
                              ? "bg-blue-500/10 border-blue-500 text-blue-950"
                              : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/50 text-slate-600"
                          }`}
                        >
                          <span className="text-lg block">⚡</span>
                          <strong className="text-[10px] block font-bold leading-tight mt-1">Neon Storm</strong>
                          <span className="text-[8px] text-gray-400 font-mono block">ESports League</span>
                        </button>

                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* College Info Table card */}
                <motion.div 
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4 transition-all duration-300 hover:shadow-md hover:border-gray-200"
                >
                  <h3 className="font-extrabold text-sm text-gray-800">Branch Academic Officers</h3>
                  <div className="space-y-3 divide-y divide-slate-50">
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <p className="text-xs font-extrabold text-gray-700">Dr. Rajesh Kumar</p>
                        <p className="text-[10px] text-gray-400">Head of Department, CSE</p>
                      </div>
                      <span className="bg-slate-100 text-slate-700 font-bold text-[10px] px-2.5 py-1 rounded-lg">
                        Rm 402
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-3">
                      <div>
                        <p className="text-xs font-extrabold text-gray-700">Prof. Anita Sharma</p>
                        <p className="text-[10px] text-gray-400">Faculty Coordinator, Year 2</p>
                      </div>
                      <span className="bg-slate-100 text-slate-700 font-bold text-[10px] px-2.5 py-1 rounded-lg">
                        Rm 215
                      </span>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>
        );
      
      case "settings":
        return (
          <div className="space-y-6 animate-fade-in max-w-3xl mx-auto" id="settings-pane">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-gray-800 flex items-center gap-2">
                  <Settings className="text-indigo-600" size={22} /> Portal Configuration & Settings
                </h2>
                <p className="text-xs text-gray-400 mt-1">Configure your workspace synchronization, notifications, and theme settings.</p>
              </div>

              {/* Sync settings */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-extrabold text-gray-700 flex items-center gap-1.5">
                  <Database size={16} className="text-gray-400" /> Synchronization
                </h3>
                
                <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="text-xs font-extrabold text-gray-700">Offline Local Storage Caching</p>
                    <p className="text-[10px] text-gray-400">Save course resources, attendance history, and budgets on this browser.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={settingsOfflineSync}
                      onChange={(e) => setSettingsOfflineSync(e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              </div>

              {/* Notification Preferences */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-extrabold text-gray-700 flex items-center gap-1.5">
                  <Bell size={16} className="text-gray-400" /> Academic & Social Alerts
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 bg-slate-50/50 rounded-2xl">
                    <div>
                      <p className="text-xs font-extrabold text-gray-700">Email Notifications</p>
                      <p className="text-[10px] text-gray-400">Receive alerts when scholarship deadlines or internship alerts are uploaded.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={settingsNotifyEmail}
                        onChange={(e) => setSettingsNotifyEmail(e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-slate-50/50 rounded-2xl">
                    <div>
                      <p className="text-xs font-extrabold text-gray-700">Wellness & Pomodoro Study-Break Alerts</p>
                      <p className="text-[10px] text-gray-400">Prompt a guided meditation study session after 45 minutes of active session focus.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={settingsMeditationAlert}
                        onChange={(e) => setSettingsMeditationAlert(e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Clear stats & Reset App */}
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-red-600">Destructive Actions Zone</p>
                  <p className="text-[10px] text-gray-400">Permanently reset coins, attendance counters, and GPA semesters.</p>
                </div>
                <button
                  onClick={handleResetApp}
                  className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-extrabold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 size={13} /> Reset Academic Database
                </button>
              </div>
            </div>
            
            {/* Version & Build info */}
            <div className="p-4 bg-slate-50 border border-gray-100 rounded-2xl text-center space-y-1 text-[10px] font-mono text-gray-400 uppercase">
              <p>STUDENT NATION BUILD - v2.4.0</p>
              <p>Status: All microservices responding successfully</p>
            </div>
          </div>
        );

      default:
        return (
          <HomeDashboard 
            userStats={userStats} 
            onSelectCategory={(tabId) => {
              setActiveTab(tabId);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            theme={theme}
          />
        );
    }
  };


  // Login Screen render
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#0B1220] relative font-sans antialiased text-slate-100" id="login-layout">
        {/* Ambient Glow Background Bubbles */}
        <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-12 right-1/4 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-lg bg-[#111827] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden relative z-10 flex flex-col justify-between my-8">
          {/* Header branding */}
          <div className="bg-gradient-to-b from-[#1E293B] to-[#111827] text-white p-6 sm:p-8 text-center space-y-3 border-b border-slate-800 relative">
            <div className="absolute top-4 right-4">
              {/* Login Theme Toggle */}
              <motion.button
                onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
                className="p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-white transition-colors cursor-pointer flex items-center justify-center h-8 w-8 border border-slate-700"
                title={theme === "dark" ? "Switch to Light Academic Mode" : "Switch to Dark Blue Mode"}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {theme === "dark" ? <Sun size={14} className="text-amber-400" /> : <Moon size={14} className="text-blue-400" />}
              </motion.button>
            </div>

            <div className="h-14 w-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-3xl mx-auto shadow-inner">
              🎓
            </div>
            <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Student Nation
            </h1>
            <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-xs mx-auto">
              Your comprehensive student platform. Log in or create an account to access the dashboard.
            </p>

            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800/80 mt-4">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setAuthErrorMsg("");
                }}
                className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  authMode === "login"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setAuthErrorMsg("");
                }}
                className={`py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  authMode === "register"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          {/* Form Area */}
          <div className="p-6 sm:p-8 space-y-4">
            {authErrorMsg && (
              <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-xs font-bold text-rose-400 text-center animate-shake">
                ⚠️ {authErrorMsg}
              </div>
            )}

            {authMode === "login" ? (
              /* LOGIN FORM */
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Student Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 shrink-0" size={16} />
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. alex@studentnation.edu"
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
                      value={loginEmail}
                      onChange={e => setLoginEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Workspace Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 shrink-0" size={16} />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-10 py-2.5 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-mono"
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer p-0.5"
                    >
                      <Eye size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold">
                  <label className="flex items-center gap-1.5 text-slate-400 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500 h-3.5 w-3.5" />
                    <span>Remember me</span>
                  </label>
                  <span className="text-blue-400 hover:underline cursor-pointer text-xs">Forgot Password?</span>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 cursor-pointer active:scale-98"
                >
                  Secure Student Login →
                </button>

                <p className="text-center text-xs text-slate-400 pt-2">
                  New to Student Nation?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register");
                      setAuthErrorMsg("");
                    }}
                    className="text-blue-400 hover:underline font-bold cursor-pointer"
                  >
                    Create an account
                  </button>
                </p>
              </form>
            ) : (
              /* REGISTRATION FORM */
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                        value={regFullName}
                        onChange={e => setRegFullName(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Mobile Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="tel" 
                        required
                        placeholder="+91 98765 43210"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                        value={regMobile}
                        onChange={e => setRegMobile(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1 col-span-full">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="email" 
                        required
                        placeholder="john.doe@university.edu"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                        value={regEmail}
                        onChange={e => setRegEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Place/City */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Place / City *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="text" 
                        required
                        placeholder="Hyderabad"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                        value={regPlace}
                        onChange={e => setRegPlace(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* College Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">College Name *</label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="text" 
                        required
                        placeholder="JNTU College of Engineering"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                        value={regCollege}
                        onChange={e => setRegCollege(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Branch / Department */}
                  <div className="space-y-1 col-span-full">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Branch / Department *</label>
                    <select
                      className="w-full px-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-medium cursor-pointer"
                      value={regBranch}
                      onChange={e => setRegBranch(e.target.value)}
                    >
                      <option value="Computer Science & Engineering">Computer Science & Engineering (CSE)</option>
                      <option value="Artificial Intelligence & Machine Learning">Artificial Intelligence & Machine Learning (AI&ML)</option>
                      <option value="Information Technology">Information Technology (IT)</option>
                      <option value="Data Science & Engineering">Data Science & Engineering</option>
                      <option value="Electronics & Communication Engineering">Electronics & Communication Engineering (ECE)</option>
                      <option value="Electrical & Electronics Engineering">Electrical & Electronics Engineering (EEE)</option>
                      <option value="Mechanical Engineering">Mechanical Engineering</option>
                      <option value="Civil Engineering">Civil Engineering</option>
                      <option value="Cyber Security">Cyber Security</option>
                      <option value="Robotics & Automation">Robotics & Automation</option>
                      <option value="Aerospace Engineering">Aerospace Engineering</option>
                      <option value="Chemical Engineering">Chemical Engineering</option>
                      <option value="Biotechnology">Biotechnology</option>
                      <option value="Business Administration & Management">Business Administration (MBA/BBA)</option>
                    </select>
                  </div>

                  {/* Password */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="password" 
                        required
                        placeholder="Min 6 chars"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
                        value={regPassword}
                        onChange={e => setRegPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Confirm Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="password" 
                        required
                        placeholder="Re-enter password"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
                        value={regConfirmPassword}
                        onChange={e => setRegConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/20 cursor-pointer active:scale-98 mt-2"
                >
                  Create Account & Access Dashboard →
                </button>

                <p className="text-center text-xs text-slate-400 pt-1">
                  Already registered?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthErrorMsg("");
                    }}
                    className="text-blue-400 hover:underline font-bold cursor-pointer"
                  >
                    Sign In instead
                  </button>
                </p>
              </form>
            )}
          </div>

          {/* Quick info footer */}
          <div className="bg-slate-900/80 p-3.5 text-center border-t border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-center gap-1.5">
            <LockOpen size={12} className="text-emerald-400" />
            <span>Secure Student Nation Gateway • SSL Encrypted</span>
          </div>
        </div>
      </div>
    );
  }


  // Main Application viewport
  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased transition-colors duration-300 ${theme === 'light' ? 'light-theme bg-slate-100 text-slate-900' : 'bg-[#090D16] text-slate-100'}`}>
      {/* Student Power Background Overlay */}
      <div className="student-power-bg-overlay" aria-hidden="true" />

      {/* Ambient Floating Particles */}
      <div className="floating-particle" aria-hidden="true" />
      <div className="floating-particle" aria-hidden="true" />
      <div className="floating-particle" aria-hidden="true" />
      <div className="floating-particle" aria-hidden="true" />
      <div className="floating-particle" aria-hidden="true" />
      <div className="floating-particle" aria-hidden="true" />

      {/* Toast Notifications */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-indigo-950 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-indigo-700/50 animate-bounce">
          <div className="text-2xl">🏆</div>
          <div>
            <p className="font-extrabold text-sm">{toastMessage}</p>
            <p className="text-[10px] text-indigo-300">Wallet Synced • Secure Access</p>
          </div>
        </div>
      )}

      {/* Global Header status bar - Glassmorphism */}
      <header className="sticky top-0 z-40 bg-[#0B1220]/85 dark:bg-[#0B1220]/85 light:bg-white/90 backdrop-blur-xl border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 hover:bg-slate-800/50 rounded-lg text-slate-400 md:hidden"
          >
            <Menu size={22} />
          </button>
          
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab("home")}>
            <span className="text-2xl drop-shadow-sm">🎓</span>
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Student Nation
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30">
              SaaS v2.4
            </span>
          </div>
        </div>

        {/* Global Wallet metrics */}
        <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm font-semibold">
          {/* XP */}
          <div className="flex items-center gap-1.5 bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-50 text-purple-400 dark:text-purple-400 light:text-purple-700 px-3.5 py-1.5 rounded-full font-mono font-bold border border-purple-500/20">
            <span>✨</span>
            <span className="hidden sm:inline">XP:</span>
            <span>{userStats.xp} XP</span>
          </div>

          {/* Coins */}
          <div className="flex items-center gap-1.5 bg-amber-500/10 dark:bg-amber-500/10 light:bg-amber-50 text-amber-400 dark:text-amber-400 light:text-amber-700 px-3.5 py-1.5 rounded-full font-mono font-bold border border-amber-500/20">
            <Coins size={14} className="text-amber-400" />
            <span className="hidden sm:inline">Coins:</span>
            <span>{userStats.coins}</span>
          </div>

          {/* Notifications Bell */}
          <motion.button
            onClick={() => setShowNotificationsModal(true)}
            className="relative p-2 rounded-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700 cursor-pointer transition-colors"
            title="Notifications Center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell size={16} />
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border border-slate-900 animate-pulse">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 cursor-pointer overflow-hidden relative"
            title={theme === "dark" ? "Switch to Light Academic Mode" : "Switch to Dark Blue Mode"}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={theme}
                initial={{ y: -12, opacity: 0, rotate: -45 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 12, opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5"
              >
                {theme === "dark" ? (
                  <>
                    <Sun size={14} className="text-amber-400 animate-pulse" />
                    <span className="hidden sm:inline text-amber-300">Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon size={14} className="text-blue-600" />
                    <span className="hidden sm:inline text-blue-700">Dark Mode</span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Sidebar Nav: Desktop - Glassmorphism, 18px rounded corners, glowing border */}
        <aside className="hidden md:flex flex-col justify-between w-64 bg-[#111827]/90 dark:bg-[#111827]/90 light:bg-white/95 backdrop-blur-xl border-r border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 shrink-0 p-4 space-y-1.5">
          <div className="space-y-2">
            {/* Academic Branding sidebar badge */}
            <div className="p-4 bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 rounded-[18px] text-center space-y-1.5 mb-5 shadow-sm">
              <span className="text-3xl">🏛️</span>
              <p className="text-xs font-black text-slate-100 dark:text-slate-100 light:text-slate-800">Student Nation Portal</p>
              <p className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full inline-block border border-emerald-500/20">SYSTEM: ONLINE</p>
            </div>

            {sidebarItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-full p-3.5 rounded-[18px] text-left text-xs sm:text-sm font-bold flex items-center gap-3 transition-all cursor-pointer relative overflow-hidden ${
                    isActive 
                      ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 border border-blue-400/30" 
                      : "text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-slate-100 dark:hover:text-slate-100 light:hover:text-slate-900 hover:bg-slate-800/50 dark:hover:bg-slate-800/50 light:hover:bg-slate-100"
                  }`}
                >
                  {/* Glowing vertical pill indicator for active tab */}
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-active-indicator"
                      className="absolute left-0 top-2 bottom-2 w-1 bg-white rounded-r-full shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon size={18} className={isActive ? "text-white" : "text-slate-400 dark:text-slate-400 light:text-slate-500"} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Logout at bottom */}
          <div>
            <button
              onClick={handleLogout}
              className="w-full p-3.5 rounded-[18px] text-left text-xs sm:text-sm font-bold flex items-center gap-3 text-red-400 hover:bg-red-500/10 transition-all cursor-pointer border border-transparent hover:border-red-500/20"
            >
              <LogOut size={18} className="text-red-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Mobile slide nav drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 md:hidden" onClick={() => setMobileMenuOpen(false)}>
            <div 
              className="w-64 max-w-xs h-full bg-white p-5 space-y-4 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-black text-gray-800 text-base">Workspace Nav</span>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-gray-400 hover:text-gray-700">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-1">
                  {sidebarItems.map(item => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`w-full p-3 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                          isActive 
                            ? "bg-indigo-600 text-white" 
                            : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
                        }`}
                      >
                        <Icon size={16} />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleLogout}
                  className="w-full p-3 rounded-xl text-left text-xs font-bold flex items-center gap-2.5 text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
                <div className="border-t border-gray-100 pt-3 text-[10px] text-gray-400 font-mono text-center">
                  STUDENT NATION v2.4
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Active viewport component with Mac-style page transitions */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto overflow-hidden relative">
          {activeTab !== "home" && (
            <motion.div 
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 bg-[#111827]/90 dark:bg-[#111827]/90 light:bg-white backdrop-blur-xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab("home");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  id="back-to-home-block-button"
                  className="group bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md shadow-blue-500/20 cursor-pointer active:scale-95 border border-blue-400/30"
                  title="Click to hold or return to Home Hub"
                >
                  <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                  <span>← Back to Home Hub</span>
                </button>

                <div className="h-6 w-px bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-200 hidden sm:block" />

                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-400 dark:text-slate-400 light:text-slate-500">
                    <span>Home Hub</span>
                    <span>/</span>
                    <span className="text-emerald-400 font-bold">{getBlockTitle(activeTab).category}</span>
                  </div>
                  <h2 className="text-sm sm:text-base font-black text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
                    {getBlockTitle(activeTab).title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  onClick={() => {
                    setActiveTab("home");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-[11px] font-bold text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-slate-900 bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-100 hover:bg-slate-700 dark:hover:bg-slate-700 light:hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 border border-slate-700/60 dark:border-slate-700/60 light:border-slate-300 cursor-pointer active:scale-95"
                >
                  <Home size={14} className="text-emerald-400" />
                  <span>Return Home</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* Mac-style AnimatePresence page shift */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 60, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -60, scale: 0.96, filter: "blur(6px)" }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                opacity: { duration: 0.3 },
                filter: { duration: 0.3 }
              }}
            >
              {renderActiveComponent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Shareable Student QR Code Modal */}
      <AnimatePresence>
        {showQrModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl p-6 sm:p-7 text-slate-100 space-y-6 relative max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowQrModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Close QR Code Pass"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                  <QrCode size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">Student QR Pass</h3>
                  <p className="text-xs text-slate-400 font-medium">Verifiable Academic Digital ID & Public Profile</p>
                </div>
              </div>

              {/* Hidden Canvas for High-Res PNG Download */}
              <div className="hidden">
                <QRCodeCanvas
                  id="student-profile-qrcode-canvas"
                  value={getQrPayload()}
                  size={320}
                  bgColor="#FFFFFF"
                  fgColor="#0F172A"
                  level="H"
                  includeMargin={true}
                />
              </div>

              {/* Visual Card Wrapper containing Student Info + QR Code */}
              <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-5 space-y-5 text-center relative shadow-inner">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4 text-left">
                  <div className="flex items-center gap-3">
                    <img 
                      src={profilePhoto || undefined} 
                      alt={profileName} 
                      className="h-14 w-14 rounded-2xl object-cover border-2 border-emerald-500/50 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-base font-black text-white">{profileName}</h4>
                      <p className="text-xs text-emerald-400 font-bold font-mono">{profileYear}</p>
                      <p className="text-[11px] text-slate-400 font-medium">{profileBranch} • {profileSem}</p>
                    </div>
                  </div>
                  <div className="text-right sm:border-l sm:border-slate-800 sm:pl-4">
                    <span className="text-[10px] uppercase font-mono font-extrabold text-slate-500 block">Roll ID</span>
                    <span className="text-xs font-mono font-bold text-white bg-slate-800 px-2 py-1 rounded-md border border-slate-700 mt-0.5 inline-block">{profileId}</span>
                  </div>
                </div>

                {/* QR Code Container with Crisp Vector Render */}
                <div className="bg-white p-5 rounded-2xl inline-block shadow-2xl border-4 border-slate-800 mx-auto transition-transform hover:scale-102">
                  <QRCodeSVG
                    value={getQrPayload()}
                    size={200}
                    bgColor="#FFFFFF"
                    fgColor="#0F172A"
                    level="H"
                    includeMargin={true}
                  />
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-600 font-mono font-extrabold px-1">
                    <span>STUDENT NATION</span>
                    <span className="text-emerald-600">✓ VERIFIED ID</span>
                  </div>
                </div>

                {/* Format Selector Tabs */}
                <div className="space-y-2 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Encoded QR Data Format:</span>
                    <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                      <button
                        onClick={() => setQrFormatMode("card")}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          qrFormatMode === "card" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        Formatted Card
                      </button>
                      <button
                        onClick={() => setQrFormatMode("json")}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          qrFormatMode === "json" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        JSON Schema
                      </button>
                    </div>
                  </div>

                  {/* Code Payload Preview Box */}
                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-[11px] font-mono text-slate-300 max-h-28 overflow-y-auto whitespace-pre-wrap select-all">
                    {getQrPayload()}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={downloadQrCodeImage}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer active:scale-95"
                >
                  <Download size={15} />
                  <span>Download QR Image (PNG)</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyQrPayload}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-2 border border-slate-700 transition-all cursor-pointer active:scale-95"
                >
                  {copiedQrData ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                  <span>{copiedQrData ? "Copied to Clipboard!" : "Copy Details Text"}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Export Profile PDF Confirmation Modal */}
      <AnimatePresence>
        {showExportConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6 sm:p-7 text-slate-100 space-y-5 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowExportConfirmModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors cursor-pointer"
                title="Close dialog"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Download size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Confirm Profile Export</h3>
                  <p className="text-xs text-slate-400 font-medium">Download Official Student PDF Report</p>
                </div>
              </div>

              {/* Details & Summary Preview */}
              <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4 space-y-2.5 text-xs">
                <p className="text-slate-300 font-medium leading-relaxed">
                  Are you sure you want to download your official <strong className="text-emerald-400">Student Nation Academic Profile</strong> report?
                </p>
                <div className="bg-slate-900/90 rounded-xl p-3 space-y-1.5 text-[11px] font-mono border border-slate-800">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Student:</span>
                    <span className="text-slate-200 font-bold font-sans">{profileName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Roll ID:</span>
                    <span className="text-slate-200 font-bold">{profileId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Branch:</span>
                    <span className="text-slate-200 font-bold font-sans">{profileBranch}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">XP & Level:</span>
                    <span className="text-emerald-400 font-bold">{userStats.xp} XP • Level {userStats.level}</span>
                  </div>
                </div>
              </div>

              {/* Info Note */}
              <div className="text-[11px] text-slate-400 flex items-center gap-2 font-medium">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                <span>Prevents accidental downloads. PDF generates instantly upon confirmation.</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExportConfirmModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExportConfirmModal(false);
                    executeExportPDF();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer active:scale-95"
                >
                  <Download size={14} />
                  <span>Confirm & Download PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Notifications Center Modal */}
      {showNotificationsModal && (
        <NotificationsCenterModal
          notifications={notifications}
          onClose={() => setShowNotificationsModal(false)}
          onMarkRead={handleMarkNotificationRead}
          onMarkAllRead={handleMarkAllNotificationsRead}
          onNavigate={(hubTarget) => {
            setShowNotificationsModal(false);
            if (hubTarget) {
              setActiveTab(hubTarget);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        />
      )}
    </div>
  );
}
