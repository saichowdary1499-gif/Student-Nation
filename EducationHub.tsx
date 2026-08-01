import React, { useState } from "react";
import { 
  Search, 
  Book, 
  FileText, 
  Download, 
  Code, 
  Award, 
  ShieldAlert, 
  BrainCircuit, 
  Cpu, 
  FileSignature, 
  CheckCircle,
  BookOpen,
  Filter,
  DollarSign,
  Video,
  HelpCircle,
  Layers,
  FlaskConical,
  Sparkles,
  ChevronDown,
  ExternalLink,
  ShoppingBag,
  Clock,
  Star,
  Printer
} from "lucide-react";
import { PROGRAMMING_LANGUAGES } from "../data/educationData";

export interface PDFBook {
  id: string;
  name: string;
  author: string;
  subject: string;
  branch: string;
  edition: string;
  description: string;
  coverImage: string;
  price: number; // 0 for Free
  isLatest?: boolean;
  downloads: number;
  rating: number;
}

const PDF_LIBRARY_DATA: PDFBook[] = [
  {
    id: "pdf-1",
    name: "Data Structures & Algorithms Made Easy",
    author: "Narasimha Karumanchi",
    subject: "Data Structures",
    branch: "CSE & IT",
    edition: "5th Revised Edition (2026)",
    description: "Complete reference for interviewing at FAANG. Covers arrays, trees, graphs, dynamic programming, and algorithm complexity.",
    coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500&q=80",
    price: 0,
    isLatest: true,
    downloads: 14200,
    rating: 4.9
  },
  {
    id: "pdf-2",
    name: "Database System Concepts & SQL Guide",
    author: "Silberschatz, Korth & Sudarshan",
    subject: "DBMS",
    branch: "CSE, IT, AI & ML",
    edition: "7th Edition",
    description: "Fundamental text on relational algebra, SQL optimization, transaction isolation, and distributed database models.",
    coverImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500&q=80",
    price: 35,
    isLatest: true,
    downloads: 8900,
    rating: 4.8
  },
  {
    id: "pdf-3",
    name: "Principles of Microprocessors & Assembly",
    author: "Ramesh Gaonkar",
    subject: "Microprocessors",
    branch: "ECE & EEE",
    edition: "6th Edition",
    description: "Architecture, programming, and interfacing of 8085 and 8086 microprocessors with hands-on lab code examples.",
    coverImage: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80",
    price: 49,
    isLatest: false,
    downloads: 6200,
    rating: 4.7
  },
  {
    id: "pdf-4",
    name: "Machine Learning: A Probabilistic Perspective",
    author: "Kevin P. Murphy",
    subject: "Artificial Intelligence",
    branch: "AI & ML, Data Science",
    edition: "2025 Special Academic Edition",
    description: "Comprehensive guide to Bayesian networks, deep generative models, transformers, and reinforcement learning.",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=500&q=80",
    price: 0,
    isLatest: true,
    downloads: 18500,
    rating: 5.0
  },
  {
    id: "pdf-5",
    name: "Modern Power System Analysis",
    author: "D. P. Kothari & I. J. Nagrath",
    subject: "Power Systems",
    branch: "EEE",
    edition: "4th Edition",
    description: "Load flow studies, symmetrical faults, power system stability, and smart grid integration.",
    coverImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80",
    price: 40,
    isLatest: false,
    downloads: 4100,
    rating: 4.6
  },
  {
    id: "pdf-6",
    name: "Thermal Engineering & IC Engines Handbook",
    author: "R. K. Rajput",
    subject: "Thermodynamics",
    branch: "Mechanical & Automobile",
    edition: "8th Edition",
    description: "Steam turbines, gas dynamics, refrigeration cycles, IC engine performance tables, and EV thermal management.",
    coverImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80",
    price: 0,
    isLatest: true,
    downloads: 7300,
    rating: 4.8
  },
  {
    id: "pdf-7",
    name: "Design of Reinforced Concrete Structures",
    author: "B. C. Punmia & Ashok Kumar Jain",
    subject: "Civil Engineering",
    branch: "Civil",
    edition: "10th Edition",
    description: "Limit state design method, RCC beams, columns, footing design, and IS 456:2000 code calculations.",
    coverImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=80",
    price: 50,
    isLatest: false,
    downloads: 5400,
    rating: 4.7
  },
  {
    id: "pdf-8",
    name: "Financial Management: Theory & Practice",
    author: "Prasanna Chandra",
    subject: "Finance & Accounting",
    branch: "MBA & BBA",
    edition: "10th Edition",
    description: "Corporate finance, working capital management, valuation models, risk assessment, and financial ratios.",
    coverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80",
    price: 0,
    isLatest: true,
    downloads: 9200,
    rating: 4.9
  }
];

// All 18 Branches List
const ALL_BRANCHES = [
  { id: "cse", name: "Computer Science Engineering", short: "CSE", icon: "💻" },
  { id: "ece", name: "Electronics & Communication", short: "ECE", icon: "📟" },
  { id: "eee", name: "Electrical & Electronics", short: "EEE", icon: "⚡" },
  { id: "mechanical", name: "Mechanical Engineering", short: "Mechanical", icon: "🛠️" },
  { id: "civil", name: "Civil Engineering", short: "Civil", icon: "🏗️" },
  { id: "it", name: "Information Technology", short: "IT", icon: "🌐" },
  { id: "aiml", name: "AI & Machine Learning", short: "AI & ML", icon: "🤖" },
  { id: "aids", name: "Data Science & Analytics", short: "Data Science", icon: "📊" },
  { id: "cyber", name: "Cyber Security & Forensics", short: "Cyber Sec", icon: "🔒" },
  { id: "chemical", name: "Chemical Engineering", short: "Chemical", icon: "🧪" },
  { id: "biotech", name: "Biotechnology Engineering", short: "Biotech", icon: "🧬" },
  { id: "automobile", name: "Automobile Engineering", short: "Automobile", icon: "🚗" },
  { id: "aerospace", name: "Aerospace Engineering", short: "Aerospace", icon: "✈️" },
  { id: "mba", name: "Master of Business Admin", short: "MBA", icon: "💼" },
  { id: "mca", name: "Master of Computer Apps", short: "MCA", icon: "🖥️" },
  { id: "bba", name: "Bachelor of Business Admin", short: "BBA", icon: "📈" },
  { id: "bca", name: "Bachelor of Computer Apps", short: "BCA", icon: "📱" },
  { id: "diploma", name: "Diploma Engineering Courses", short: "Diploma", icon: "📜" }
];

// Sample Subject Data generator for each branch and semester
interface SubjectDetail {
  id: string;
  name: string;
  code: string;
  icon: string;
  image: string;
  description: string;
  syllabusUnits: string[];
  notesCount: number;
  questionPapersCount: number;
  assignmentsCount: number;
  hasLabManual: boolean;
}

export default function EducationHub() {
  const [activeTab, setActiveTab] = useState<'resources' | 'pdflibrary' | 'programming' | 'aicyber' | 'career'>('resources');

  // Tab 1: Study Resources States
  const [selectedBranch, setSelectedBranch] = useState<string>("cse");
  const [selectedSemester, setSelectedSemester] = useState<string>("Semester 3");
  const [selectedSubjectModal, setSelectedSubjectModal] = useState<{ subject: SubjectDetail; section: string } | null>(null);

  // Tab 2: PDF Library Filters
  const [pdfPriceFilter, setPdfPriceFilter] = useState<'all' | 'free' | 'under50' | 'latest' | 'popular'>('all');
  const [pdfSearch, setPdfSearch] = useState("");

  // Tab 3: Programming Sandbox
  const [selectedLangIdx, setSelectedLangIdx] = useState(0);
  const [editorValue, setEditorValue] = useState(PROGRAMMING_LANGUAGES[0].playgroundCode);
  const [consoleOutput, setConsoleOutput] = useState("");
  const [isCompiling, setIsCompiling] = useState(false);

  // Tab 5: Resume Builder
  const [resumeName, setResumeName] = useState("");
  const [resumeEmail, setResumeEmail] = useState("");
  const [resumePhone, setResumePhone] = useState("");
  const [resumeBranch, setResumeBranch] = useState("");
  const [resumeSkills, setResumeSkills] = useState("");
  const [resumeExp, setResumeExp] = useState("");

  const handleLanguageChange = (idx: number) => {
    setSelectedLangIdx(idx);
    setEditorValue(PROGRAMMING_LANGUAGES[idx].playgroundCode);
    setConsoleOutput("");
  };

  const simulateCompile = () => {
    setIsCompiling(true);
    setConsoleOutput("Initializing VM sandbox environment...\nAllocating compiler memory...\n");
    
    setTimeout(() => {
      let output = "";
      const code = editorValue.toLowerCase();
      const langName = PROGRAMMING_LANGUAGES[selectedLangIdx].name;

      if (langName === "Python") {
        if (code.includes("print(")) {
          const match = editorValue.match(/print\(([^)]+)\)/);
          output = match ? match[1].replace(/['"]/g, "") : "Hello, Student! Welcome to Student Nation.";
        } else {
          output = "Process finished with exit code 0.";
        }
      } else if (langName === "JavaScript" || langName === "TypeScript") {
        if (code.includes("console.log(")) {
          const match = editorValue.match(/console\.log\(([^)]+)\)/);
          output = match ? match[1].replace(/['"`]/g, "") : "Code executed successfully.";
        } else {
          output = "Execution completed.";
        }
      } else {
        output = "Compilation Successful.\nAll unit test assertions passed.\nExecution time: 38ms";
      }
      setConsoleOutput(prev => prev + `Running ${langName} script...\n--------------------------\n${output}\n--------------------------`);
      setIsCompiling(false);
    }, 1000);
  };

  // Generate subjects based on selected branch & semester
  const getSubjectsForBranch = (branchId: string, sem: string): SubjectDetail[] => {
    const branchObj = ALL_BRANCHES.find(b => b.id === branchId) || ALL_BRANCHES[0];
    
    return [
      {
        id: `${branchId}-sub1`,
        name: `Data Structures & Core Algorithms`,
        code: `${branchObj.short}-301`,
        icon: "💻",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80",
        description: "Binary Trees, AVL Trees, Graphs, Sorting Algorithms, Dynamic Programming & Complexity Analysis.",
        syllabusUnits: [
          "Unit 1: Stacks, Queues, Linked Lists & Array Representations",
          "Unit 2: Trees, BST, Heaps & AVL Balanced Search Trees",
          "Unit 3: Graph Traversal (DFS/BFS), Shortest Path (Dijkstra, Kruskal)",
          "Unit 4: Hashing, Collision Resolution & Priority Queues",
          "Unit 5: Sorting & Searching Algorithms, Space-Time Complexity"
        ],
        notesCount: 14,
        questionPapersCount: 8,
        assignmentsCount: 5,
        hasLabManual: true
      },
      {
        id: `${branchId}-sub2`,
        name: `${branchObj.name} Core Fundamentals`,
        code: `${branchObj.short}-302`,
        icon: branchObj.icon,
        image: "https://images.unsplash.com/photo-1517420784550-4b7f6a5d1b2a?w=400&q=80",
        description: `Primary theoretical and practical building blocks of ${branchObj.name}.`,
        syllabusUnits: [
          "Unit 1: Introduction to Scope, Historical Evolution & Principles",
          "Unit 2: System Architecture & Structural Formulations",
          "Unit 3: Analytical Problem Solving & Mathematical Models",
          "Unit 4: Industry Applications, Standards & Safety Code",
          "Unit 5: Advanced Case Studies & Emerging Research Vectors"
        ],
        notesCount: 18,
        questionPapersCount: 10,
        assignmentsCount: 6,
        hasLabManual: true
      },
      {
        id: `${branchId}-sub3`,
        name: `Applied Mathematics & System Modeling`,
        code: `${branchObj.short}-303`,
        icon: "📐",
        image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80",
        description: "Differential Equations, Fourier Transforms, Linear Algebra, and Numerical Methods.",
        syllabusUnits: [
          "Unit 1: Partial Differential Equations & Boundary Value Problems",
          "Unit 2: Fourier Series, Transforms & Laplace Operators",
          "Unit 3: Complex Analysis & Contour Integrals",
          "Unit 4: Linear Algebra, Vector Spaces & Eigenvalues",
          "Unit 5: Numerical Solution Techniques & Curve Fitting"
        ],
        notesCount: 12,
        questionPapersCount: 12,
        assignmentsCount: 4,
        hasLabManual: false
      },
      {
        id: `${branchId}-sub4`,
        name: `Professional Elective & Lab Practicals`,
        code: `${branchObj.short}-304`,
        icon: "🔬",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80",
        description: "Hands-on laboratory experiments, circuit setups, software simulation tools, and viva voce guides.",
        syllabusUnits: [
          "Unit 1: Laboratory Equipment Safety & Calibration Procedures",
          "Unit 2: Software Simulation Tools & CAD Modeling Setup",
          "Unit 3: Experimental Observation, Error Analysis & Log Books",
          "Unit 4: Mini Project Development & Prototype Fabrication",
          "Unit 5: Comprehensive Viva Voce Questions & Solution Keys"
        ],
        notesCount: 10,
        questionPapersCount: 6,
        assignmentsCount: 4,
        hasLabManual: true
      }
    ];
  };

  // Filtered PDF Books
  const filteredPdfBooks = PDF_LIBRARY_DATA.filter(book => {
    const matchesSearch = book.name.toLowerCase().includes(pdfSearch.toLowerCase()) ||
                          book.author.toLowerCase().includes(pdfSearch.toLowerCase()) ||
                          book.subject.toLowerCase().includes(pdfSearch.toLowerCase());
    
    if (!matchesSearch) return false;

    if (pdfPriceFilter === 'free') return book.price === 0;
    if (pdfPriceFilter === 'under50') return book.price > 0 && book.price <= 50;
    if (pdfPriceFilter === 'latest') return book.isLatest === true;
    if (pdfPriceFilter === 'popular') return book.downloads >= 8000;
    return true; // 'all'
  });

  const activeSubjects = getSubjectsForBranch(selectedBranch, selectedSemester);
  const currentBranchName = ALL_BRANCHES.find(b => b.id === selectedBranch)?.name || "Computer Science";

  return (
    <div className="space-y-6">
      
      {/* Education Hub Main Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto gap-2 pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('resources')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all cursor-pointer ${
            activeTab === 'resources' 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          📚 Study Materials & 18 Branch Syllabi
        </button>
        <button
          onClick={() => setActiveTab('pdflibrary')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all cursor-pointer ${
            activeTab === 'pdflibrary' 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          📖 Enhanced PDF Library & Textbooks
        </button>
        <button
          onClick={() => setActiveTab('programming')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all cursor-pointer ${
            activeTab === 'programming' 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          💻 Programming Hub & Sandbox
        </button>
        <button
          onClick={() => setActiveTab('aicyber')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all cursor-pointer ${
            activeTab === 'aicyber' 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          🧠 AI, Data Science & Cyber Security
        </button>
        <button
          onClick={() => setActiveTab('career')}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl shrink-0 transition-all cursor-pointer ${
            activeTab === 'career' 
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          🎓 Careers & Resume Builder
        </button>
      </div>

      {/* TAB 1: Resources & 18 Branch Syllabi */}
      {activeTab === 'resources' && (
        <div className="space-y-6">
          
          {/* Branch Selection Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
                Select Your Academic Branch ({ALL_BRANCHES.length} Supported Disciplines)
              </span>
              <span className="text-[10px] text-blue-500 font-mono font-bold">
                JNTU / VTU / AICTE Standard
              </span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {ALL_BRANCHES.map(b => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBranch(b.id)}
                  className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                    selectedBranch === b.id 
                      ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20 scale-[1.02]" 
                      : "bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="text-xl">{b.icon}</span>
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-xs truncate">{b.short}</h4>
                    <p className="text-[9px] opacity-70 truncate">{b.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Semester Selector */}
          <div className="bg-white dark:bg-[#111827] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="text-blue-500" size={20} />
              <div>
                <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                  {currentBranchName} Academic Content
                </h3>
                <p className="text-xs text-slate-500">Semester-wise subjects, unit notes, lab manuals & question papers.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none w-full sm:w-auto">
              {["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6", "Semester 7", "Semester 8"].map(sem => (
                <button
                  key={sem}
                  onClick={() => setSelectedSemester(sem)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    selectedSemester === sem
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
                  }`}
                >
                  {sem}
                </button>
              ))}
            </div>
          </div>

          {/* Subjects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeSubjects.map((sub) => (
              <div 
                key={sub.id} 
                className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                {/* Banner Header */}
                <div className="relative h-36 w-full overflow-hidden">
                  <img 
                    src={sub.image} 
                    alt={sub.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                  
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-2xl bg-white/10 backdrop-blur-md text-white flex items-center justify-center text-xl border border-white/20">
                        {sub.icon}
                      </span>
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-blue-400 px-2 py-0.5 rounded-md bg-blue-500/20 border border-blue-500/30">
                          {sub.code}
                        </span>
                        <h4 className="text-sm font-black text-white tracking-tight mt-0.5">{sub.name}</h4>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body Description & Units Summary */}
                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sub.description}
                  </p>

                  {/* Resource Action Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    
                    {/* Syllabus */}
                    <button 
                      onClick={() => setSelectedSubjectModal({ subject: sub, section: "syllabus" })}
                      className="p-2.5 bg-slate-50 dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-blue-950/50 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center text-center cursor-pointer transition-colors"
                    >
                      <FileText size={16} className="text-blue-500" />
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-1">Syllabus</span>
                    </button>

                    {/* Unit Notes */}
                    <button 
                      onClick={() => setSelectedSubjectModal({ subject: sub, section: "notes" })}
                      className="p-2.5 bg-slate-50 dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center text-center cursor-pointer transition-colors"
                    >
                      <BookOpen size={16} className="text-emerald-500" />
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-1">Notes ({sub.notesCount})</span>
                    </button>

                    {/* Question Papers */}
                    <button 
                      onClick={() => setSelectedSubjectModal({ subject: sub, section: "papers" })}
                      className="p-2.5 bg-slate-50 dark:bg-slate-900 hover:bg-purple-50 dark:hover:bg-purple-950/50 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center text-center cursor-pointer transition-colors"
                    >
                      <Layers size={16} className="text-purple-500" />
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-1">Papers ({sub.questionPapersCount})</span>
                    </button>

                    {/* Lab Manuals / Videos */}
                    <button 
                      onClick={() => setSelectedSubjectModal({ subject: sub, section: "lab" })}
                      className="p-2.5 bg-slate-50 dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-950/50 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center text-center cursor-pointer transition-colors"
                    >
                      <FlaskConical size={16} className="text-amber-500" />
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-1">Lab Manual</span>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/60 px-4 py-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>Semester: {selectedSemester}</span>
                  <span className="text-emerald-500 font-bold">Verified Academic Sync ✓</span>
                </div>
              </div>
            ))}
          </div>

          {/* Subject Detail Drawer / Modal */}
          {selectedSubjectModal && (
            <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-[#111827] rounded-3xl border border-slate-200 dark:border-slate-800 max-w-xl w-full p-6 space-y-5 shadow-2xl relative animate-fade-in">
                
                <button 
                  onClick={() => setSelectedSubjectModal(null)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer rounded-full"
                >
                  ✕
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedSubjectModal.subject.icon}</span>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-500 uppercase">
                      {selectedSubjectModal.subject.code} • {selectedSemester}
                    </span>
                    <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">
                      {selectedSubjectModal.subject.name}
                    </h3>
                  </div>
                </div>

                {/* Content Section */}
                {selectedSubjectModal.section === "syllabus" && (
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase font-mono text-slate-500">Unit-Wise Syllabus Breakdown</h4>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {selectedSubjectModal.subject.syllabusUnits.map((u, i) => (
                        <div key={i} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {u}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSubjectModal.section === "notes" && (
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase font-mono text-slate-500">Verified Professor Notes & PDFs</h4>
                    <div className="space-y-2">
                      {["Unit 1 & 2 Comprehensive Handout (4.2 MB)", "Unit 3 & 4 Formula & Derivations Sheet (2.1 MB)", "Complete Subject Quick Revision Guide (6.8 MB)"].map((doc, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-200">📄 {doc}</span>
                          <button 
                            onClick={() => alert(`Downloading ${doc}...`)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                          >
                            <Download size={12} /> Download
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSubjectModal.section === "papers" && (
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase font-mono text-slate-500">University Previous Exam Question Papers</h4>
                    <div className="space-y-2">
                      {["End-Sem Exam Paper 2025 (With Answer Key)", "Mid-Term Test Paper 2024", "Model Question Paper 2026"].map((paper, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-200">📑 {paper}</span>
                          <button 
                            onClick={() => alert(`Opening ${paper}...`)}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                          >
                            <FileText size={12} /> View Paper
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSubjectModal.section === "lab" && (
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase font-mono text-slate-500">Lab Experiments & Manuals</h4>
                    <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 rounded-2xl text-xs space-y-2">
                      <p className="font-bold text-amber-900 dark:text-amber-300">🧪 Experiment List & Viva Question Bank Ready</p>
                      <p className="text-slate-600 dark:text-slate-300">Includes step-by-step experiment instructions, circuit schematics / code blocks, expected observation tables, and 50+ viva voce questions.</p>
                      <button 
                        onClick={() => alert("Lab Manual PDF downloaded successfully!")}
                        className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer mt-2"
                      >
                        <Download size={14} /> Download Lab Manual PDF
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button 
                    onClick={() => setSelectedSubjectModal(null)}
                    className="px-5 py-2 bg-slate-200 dark:bg-slate-800 font-bold text-xs rounded-xl text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: Enhanced PDF Library */}
      {activeTab === 'pdflibrary' && (
        <div className="space-y-6">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-purple-950 text-white p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-mono font-bold">
                <BookOpen size={14} />
                <span>STUDENT NATION DIGITAL PDF LIBRARY</span>
              </div>
              <h2 className="text-2xl font-black">Academic Textbook & Reference Library</h2>
              <p className="text-xs text-slate-300">Browse verified textbooks, author editions, and exam reference PDFs with instant downloads.</p>
            </div>
          </div>

          {/* Filters & Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white dark:bg-[#111827] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            
            {/* Price Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              {[
                { id: 'all', label: '🌐 All PDFs' },
                { id: 'free', label: '🎁 Free PDFs' },
                { id: 'under50', label: '🪙 ₹50 or Below' },
                { id: 'latest', label: '✨ Latest PDFs' },
                { id: 'popular', label: '🔥 Most Downloaded' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setPdfPriceFilter(f.id as any)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all shrink-0 cursor-pointer ${
                    pdfPriceFilter === f.id
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[240px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by book, author, or subject..."
                value={pdfSearch}
                onChange={e => setPdfSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* PDF Books Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPdfBooks.map(book => (
              <div 
                key={book.id}
                className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Book Cover Image */}
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img 
                    src={book.coverImage} 
                    alt={book.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  
                  {/* Price Tag */}
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase shadow-md ${
                      book.price === 0 
                        ? "bg-emerald-500 text-slate-950" 
                        : "bg-amber-500 text-slate-950"
                    }`}>
                      {book.price === 0 ? "FREE PDF" : `₹${book.price}`}
                    </span>
                  </div>

                  {/* Rating Tag */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded-lg text-amber-400 text-xs font-mono font-bold border border-slate-700/60">
                    <Star size={12} className="fill-amber-400" />
                    <span>{book.rating}</span>
                  </div>
                </div>

                {/* Book Info */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-blue-500 uppercase">
                      {book.subject} • {book.branch}
                    </span>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                      {book.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      ✍️ {book.author}
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono">
                      📖 {book.edition}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 pt-1 leading-relaxed">
                      {book.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-slate-400">
                      ⬇️ {book.downloads.toLocaleString()} DLs
                    </span>

                    <button
                      onClick={() => alert(`🎉 Downloading "${book.name}" PDF... (${book.price === 0 ? "Free Download" : "Purchased with Student Coins"})`)}
                      className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
                        book.price === 0
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20"
                          : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20"
                      }`}
                    >
                      <Download size={14} />
                      <span>{book.price === 0 ? "Download Free" : `Get for ₹${book.price}`}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPdfBooks.length === 0 && (
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-12 text-center space-y-3 border border-slate-200 dark:border-slate-800">
              <span className="text-4xl">📚</span>
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">No PDF textbooks matched your filter.</h3>
              <p className="text-xs text-slate-500">Try selecting '🌐 All PDFs' or search with a different author name.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Programming Hub */}
      {activeTab === 'programming' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="space-y-2 lg:col-span-1">
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm tracking-wide uppercase font-mono px-1 mb-3">Languages & Sandboxes</h4>
              {PROGRAMMING_LANGUAGES.map((lang, idx) => (
                <button
                  key={lang.name}
                  onClick={() => handleLanguageChange(idx)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    selectedLangIdx === idx 
                      ? "bg-blue-50 dark:bg-blue-950/50 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-100 shadow-xs" 
                      : "bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-3xl">{lang.icon}</span>
                  <div>
                    <h5 className="font-bold text-sm">{lang.name}</h5>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-snug">{lang.description}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-3 space-y-6">
              <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800">
                <div className="bg-slate-800 px-5 py-3 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Code className="text-blue-400" size={18} />
                    <span className="text-xs font-bold text-slate-300 font-mono">Interactive {PROGRAMMING_LANGUAGES[selectedLangIdx].name} Sandbox</span>
                  </div>
                  <button
                    onClick={simulateCompile}
                    disabled={isCompiling}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isCompiling ? "Running..." : "▶ Run Code"}
                  </button>
                </div>
                <textarea
                  className="w-full bg-slate-950 text-emerald-400 p-5 font-mono text-sm leading-relaxed h-64 focus:outline-none resize-none"
                  value={editorValue}
                  onChange={e => setEditorValue(e.target.value)}
                />
                <div className="bg-slate-950 border-t border-slate-800 p-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Console Output</span>
                  <pre className="text-slate-300 text-xs font-mono mt-2 overflow-y-auto max-h-36 whitespace-pre-wrap leading-relaxed">
                    {consoleOutput || "Press \"Run Code\" to see output..."}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AI & Cyber Sec */}
      {activeTab === 'aicyber' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BrainCircuit className="text-blue-600" size={24} /> AI & Data Science Pathway
            </h3>
            <p className="text-sm text-slate-500">Explore core technologies forming modern intelligent systems. Build research, MLOps, and AI engineering skills.</p>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-100 dark:border-blue-900/40">
                <h4 className="font-bold text-xs text-blue-900 dark:text-blue-300 uppercase tracking-wider">🤖 Deep Learning & NLP</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Syllabus covers Neural Networks, CNNs for Vision, Transformers, Attention mechanisms, and LLM fine-tuning.</p>
              </div>
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-100 dark:border-emerald-900/40">
                <h4 className="font-bold text-xs text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">📊 Data Science & Statistics</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Hypothesis testing, Linear Algebra, Pandas, NumPy, Scikit-Learn pipelines, and data storytelling.</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <ShieldAlert className="text-blue-600" size={24} /> Cyber Security & Ethical Hacking
            </h3>
            <p className="text-sm text-slate-500">Equip yourself with practical offensive and defensive skills for CEH, OSCP, or CISSP preparation.</p>
            <div className="space-y-4">
              <div className="p-4 bg-rose-50 dark:bg-rose-950/30 rounded-xl border border-rose-100 dark:border-rose-900/40">
                <h4 className="font-bold text-xs text-rose-900 dark:text-rose-300 uppercase tracking-wider">💻 Ethical Hacking & Pentesting</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Penetration testing methodologies, Kali Linux tools, Metasploit modules, and bug-bounty hunting.</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-xl border border-purple-100 dark:border-purple-900/40">
                <h4 className="font-bold text-xs text-purple-900 dark:text-purple-300 uppercase tracking-wider">🔒 Cryptography & Networks</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Symmetric/Asymmetric encryption, hashing algorithms, SSL/TLS handshakes, and network defenses.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Career & Resume Builder */}
      {activeTab === 'career' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <FileSignature className="text-blue-600" size={22} />
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm uppercase font-mono">Resume Builder</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase">Full Name</label>
                <input
                  type="text"
                  placeholder="Alex Mercer"
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold"
                  value={resumeName}
                  onChange={e => setResumeName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase">Email</label>
                  <input
                    type="email"
                    placeholder="alex@studentnation.edu"
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold"
                    value={resumeEmail}
                    onChange={e => setResumeEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase">Phone</label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold"
                    value={resumePhone}
                    onChange={e => setResumePhone(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase">Branch & Course</label>
                <input
                  type="text"
                  placeholder="B.Tech Computer Science Engineering"
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold"
                  value={resumeBranch}
                  onChange={e => setResumeBranch(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase">Key Technical Skills</label>
                <input
                  type="text"
                  placeholder="Python, React, SQL, Git, Data Structures"
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold"
                  value={resumeSkills}
                  onChange={e => setResumeSkills(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase">Projects / Highlights</label>
                <textarea
                  placeholder="Developed full-stack web applications, participated in national hackathons..."
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs h-24 resize-none font-semibold"
                  value={resumeExp}
                  onChange={e => setResumeExp(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm tracking-wide uppercase font-mono">Live Resume Preview</h4>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-h-[400px] flex flex-col justify-between">
              <div>
                <div className="border-b-2 border-blue-600 pb-4 text-center">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
                    {resumeName || "ALEX MERCER"}
                  </h2>
                  <div className="flex justify-center gap-4 text-xs text-slate-500 font-mono mt-2">
                    <span>✉ {resumeEmail || "alex@studentnation.edu"}</span>
                    <span>📞 {resumePhone || "+91 98765 43210"}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <h5 className="font-bold text-xs uppercase tracking-wider text-blue-600 font-mono mb-1">Education</h5>
                    <div className="text-xs text-slate-800 dark:text-slate-200">
                      <strong>{resumeBranch || "B.Tech Computer Science & Engineering"}</strong>
                      <p className="text-slate-500 mt-0.5">Student Nation University • Expected Graduation 2027</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-bold text-xs uppercase tracking-wider text-blue-600 font-mono mb-1">Technical Skills</h5>
                    <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                      {resumeSkills || "Python, JavaScript, React, Node.js, SQL, Data Structures, Git"}
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-xs uppercase tracking-wider text-blue-600 font-mono mb-1">Projects & Experience</h5>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {resumeExp || "Developed Student Nation Portal with automated notes, academic trackers, and Gemini AI integration."}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 font-mono border-t border-slate-100 dark:border-slate-800 pt-4 text-center">
                📄 Tip: Hit Ctrl+P / Cmd+P to save or print this resume as a PDF.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
