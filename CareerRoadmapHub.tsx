import React, { useState } from "react";
import { CAREER_ROADMAPS_DATA } from "../data/educationData";
import { Compass, HelpCircle, GraduationCap, DollarSign, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function CareerRoadmapHub() {
  // Interactive Eligibility Checker states
  const [currentLevel, setCurrentLevel] = useState<'intermediate' | 'diploma' | 'btech' | 'medical'>('btech');
  const [currentStream, setCurrentStream] = useState<string>("cse");
  const [academicMarks, setAcademicMarks] = useState("");
  const [eligibilityResult, setEligibilityResult] = useState<any>(null);

  // AI Career Advisor States
  const [interestInput, setInterestInput] = useState("");
  const [aiRoadmap, setAiRoadmap] = useState("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiError, setAiError] = useState("");

  const handleCheckEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    const marks = parseFloat(academicMarks);
    if (isNaN(marks) || marks < 0) {
      alert("Please enter a valid academic score!");
      return;
    }

    let result = {
      degreeOptions: [] as string[],
      exams: [] as string[],
      salaryRange: "",
      advice: ""
    };

    if (currentLevel === 'intermediate') {
      if (currentStream === 'mpc') {
        result.degreeOptions = ["B.Tech (Engineering)", "B.Arch (Architecture)", "NDA (Armed Forces)", "Commercial Pilot Training", "B.Sc Mathematics"];
        result.exams = ["JEE Main", "JEE Advanced", "State CETs", "BITSAT", "NATA", "NDA Exam (UPSC)"];
        result.salaryRange = "₹4.5 - ₹18 Lakhs / annum";
        result.advice = marks >= 75 
          ? "Excellent score! Focus strongly on cracking JEE Mains/Advanced or Top State Engineering CETs."
          : "Good standing. Prepare diligently for State Engineering CETs and explore high-yield private university options.";
      } else if (currentStream === 'bipc') {
        result.degreeOptions = ["MBBS (Medicine)", "BDS (Dental)", "B.Pharmacy", "B.Sc Nursing", "BAMS/BHMS", "B.Sc Biotechnology"];
        result.exams = ["NEET UG", "AIIMS Nursing", "State Biotech CETs"];
        result.salaryRange = "₹3.5 - ₹12 Lakhs / annum (Higher for MD specialists)";
        result.advice = "NEET UG is highly competitive. Ensure you have high-quality biology revision sheets. Explore Pharmacy as an alternate stable backup.";
      } else {
        result.degreeOptions = ["B.Com (Computers/Honors)", "BBA (Management)", "Chartered Accountancy (CA)", "Corporate Secretaryship (CS)", "Integrated Law (BA LLB)"];
        result.exams = ["CA Foundation", "CLAT (Law)", "CUET UG"];
        result.salaryRange = "₹4.0 - ₹15 Lakhs / annum";
        result.advice = "CA has phenomenal long-term scope. Apply for top B.Com Honors programs in Tier-1 universities via CUET.";
      }
    } else if (currentLevel === 'diploma') {
      result.degreeOptions = ["Lateral Entry B.Tech (directly join 2nd year)", "AMIE (Associate Member of IE)", "B.Sc Applied Sciences"];
      result.exams = ["ECET (Engineering Common Entrance Test)", "PSU Junior Engineer Recruitment", "RRB JE"];
      result.salaryRange = "₹3.5 - ₹8 Lakhs / annum";
      result.advice = marks >= 70
        ? "You qualify for Lateral Entry! ECET is your primary objective to join engineering colleges in the 2nd year."
        : "Prepare for PSU and State-level Junior Engineer roles; private software internships also offer good lateral growth.";
    } else if (currentLevel === 'btech') {
      result.degreeOptions = ["M.Tech (Specialization)", "MBA (Management)", "MS in US/Europe", "PhD (Research)"];
      result.exams = ["GATE", "CAT", "GRE + TOEFL/IELTS", "UPSC Civil Services"];
      result.salaryRange = "₹6.0 - ₹32 Lakhs / annum (Higher for product engineering / foreign jobs)";
      result.advice = marks >= 8.0 
        ? "Superb CGPA! You have strong chances for direct research programs at IITs or scholarships for MS programs abroad."
        : "Very decent standing. Prioritize campus placement drives, and boost your portfolio with real-world project portfolios.";
    } else if (currentLevel === 'medical') {
      result.degreeOptions = ["MD / MS (Specialization)", "DNB (Diplomate of National Board)", "Fellowships Abroad", "Clinical Research"];
      result.exams = ["NEET PG", "INI CET", "USMLE (USA)", "PLAB (UK)"];
      result.salaryRange = "₹9.0 - ₹45 Lakhs / annum";
      result.advice = "A specialist MD degree boosts core potential drastically. Prepare early for NEET PG/INI CET during your internship rotation phase.";
    }

    setEligibilityResult(result);
  };

  const handleGetAiAdvisor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interestInput.trim()) return;

    setIsLoadingAi(true);
    setAiRoadmap("");
    setAiError("");

    try {
      const response = await fetch("/api/ai/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "roadmap",
          payload: interestInput
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiRoadmap(data.text);
      } else {
        setAiError(data.error || "Failed to generate your personalized AI career roadmap.");
      }
    } catch (err: any) {
      setAiError("Connection to the AI Hub failed. Please make sure the server is healthy.");
    } finally {
      setIsLoadingAi(false);
    }
  };

  // Custom milestone pathways data for 12 career options
  const [selectedPathway, setSelectedPathway] = useState<string>("engineering");

  const PATHWAYS_INFO: { [key: string]: {
    title: string;
    tagline: string;
    image: string;
    avgSalary: string;
    nodes: { title: string; desc: string; icon: string; milestone: string }[];
  }} = {
    engineering: {
      title: "Engineering (B.Tech / BE)",
      tagline: "Build software solutions, scale databases, and innovate architectures.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
      avgSalary: "₹6.5 - ₹28 Lakhs / annum",
      nodes: [
        { title: "Foundation Coding", desc: "Master C++, Python, Data Structures & Algorithms on LeetCode.", icon: "💻", milestone: "Year 1-2" },
        { title: "Core Frameworks", desc: "Build full-stack apps using React, Tailwind CSS, Node, and SQL/NoSQL.", icon: "🌐", milestone: "Year 2-3" },
        { title: "Industry Internship", desc: "Participate in corporate internships or open-source Google Summer of Code.", icon: "💼", milestone: "Year 3" },
        { title: "Placement Drives", desc: "Shatter coding rounds, mock interviews, and land top product developer offers.", icon: "🚀", milestone: "Year 4" }
      ]
    },
    medical: {
      title: "Medical & Health Sciences (MBBS)",
      tagline: "Master clinical diagnoses, healthcare procedures, and critical patient surgeries.",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&q=80",
      avgSalary: "₹9.0 - ₹35 Lakhs / annum",
      nodes: [
        { title: "Anatomy & Physiology", desc: "Complete clinical basic years. Understand human biological structures.", icon: "🫁", milestone: "Year 1-2" },
        { title: "Ward Postings", desc: "Follow clinical cases in pharmacology, pathology, and general medicine wards.", icon: "🏥", milestone: "Year 3-4" },
        { title: "Compulsory Internship", desc: "12-month rotation across surgery, pediatrics, and emergency departments.", icon: "🩺", milestone: "Year 5" },
        { title: "PG Residency", desc: "Crack NEET PG / INI CET to specialize as an MD or MS Specialist.", icon: "🎓", milestone: "Post-MBBS" }
      ]
    },
    commerce: {
      title: "Commerce & Finance (CA / B.Com)",
      tagline: "Analyze ledger sheets, master taxation statutes, and direct corporate treasury structures.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80",
      avgSalary: "₹7.0 - ₹24 Lakhs / annum",
      nodes: [
        { title: "CA Foundation", desc: "Master corporate law, financial accountings, and quantitative statistics.", icon: "📒", milestone: "Step 1" },
        { title: "CA Intermediate", desc: "Syllabus covers direct taxation, audit metrics, and corporate finances.", icon: "📊", milestone: "Step 2" },
        { title: "Articleship Practice", desc: "3 years of mandatory training under a practicing Chartered Accountant firm.", icon: "💼", milestone: "Step 3" },
        { title: "CA Final", desc: "Pass extreme evaluations to earn the licensed CA tag and manage corporate boards.", icon: "🏆", milestone: "Final Step" }
      ]
    },
    law: {
      title: "Law & Judiciary (LL.B / BA LL.B)",
      tagline: "Draft legal petitions, argue before judges, and direct corporate compliance regulations.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
      avgSalary: "₹6.0 - ₹20 Lakhs / annum",
      nodes: [
        { title: "Legal Statutes", desc: "Master constitutional mandates, criminal penal codes, and family laws.", icon: "⚖️", milestone: "Year 1-2" },
        { title: "Moot Courts", desc: "Build confidence by presenting arguments in mock legal courtroom formats.", icon: "🏛️", milestone: "Year 3-4" },
        { title: "Advocate Internships", desc: "Draft briefs under high court advocates or corporate legal offices.", icon: "📄", milestone: "Year 5" },
        { title: "Bar Examination", desc: "Pass All India Bar Exam (AIBE) to gain the licensed courtroom defense tag.", icon: "✒️", milestone: "Post-Graduate" }
      ]
    },
    arts: {
      title: "Arts & Humanities (Fine Arts / BA)",
      tagline: "Unleash creative journalism, media production, visual animation, and academic research.",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
      avgSalary: "₹4.5 - ₹12 Lakhs / annum",
      nodes: [
        { title: "Major Elective", desc: "Deep study of literature, creative history, sociology or digital arts.", icon: "🎨", milestone: "Year 1" },
        { title: "Creative Portfolio", desc: "Build massive visual design files, media blogs, or research essays.", icon: "📸", milestone: "Year 2" },
        { title: "Creative Internship", desc: "Gain industry training at advertising fests, newspapers, or digital design houses.", icon: "🎙️", milestone: "Year 3" },
        { title: "Master specialization", desc: "Apply for specialized master courses (MFA, MA) or join visual design agencies.", icon: "✨", milestone: "Year 4" }
      ]
    },
    management: {
      title: "Management (BBA / MBA)",
      tagline: "Evaluate consumer markets, coordinate business supply lines, and direct marketing initiatives.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
      avgSalary: "₹8.0 - ₹30 Lakhs / annum",
      nodes: [
        { title: "Business Basics", desc: "Study organizational behavior, business stats, and macro economics.", icon: "📈", milestone: "Year 1" },
        { title: "Major Specialization", desc: "Concentrate on Corporate Finance, Marketing, or HR pipelines.", icon: "🏷️", milestone: "Year 2" },
        { title: "Summer Projects", desc: "Manage corporate marketing projects or operational supply line surveys.", icon: "📊", milestone: "Year 3" },
        { title: "Strategy Leader", desc: "Land high-yield Product Manager, HR Business Partner, or Analyst jobs.", icon: "👑", milestone: "Post-Graduate" }
      ]
    },
    govt_jobs: {
      title: "Government Jobs (SSC / Banking)",
      tagline: "Serve the public sector in central administrative divisions or banking grids.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80",
      avgSalary: "₹5.5 - ₹14 Lakhs / annum",
      nodes: [
        { title: "Quantitative Aptitude", desc: "Solve reasoning puzzles, data interpretation and basic general knowledge.", icon: "✏️", milestone: "Phase 1" },
        { title: "Syllabus Mastery", desc: "Master Indian polity, economic policies, and banking statutes.", icon: "📖", milestone: "Phase 2" },
        { title: "Mock Speed Tests", desc: "Build incredible speed to solve 100 competitive questions in 60 minutes.", icon: "⏱️", milestone: "Phase 3" },
        { title: "Document Check", desc: "Crack Tier-2 evaluations and undergo personal security vetting.", icon: "🗃️", milestone: "Final Phase" }
      ]
    },
    foreign_studies: {
      title: "Foreign Studies (MS Abroad)",
      tagline: "Apply for prestigious master programs in North America, Europe, or Australia.",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=80",
      avgSalary: "$70,000 - $130,000 / year",
      nodes: [
        { title: "Exam Prep", desc: "Ace standardized tests like GRE and English qualifiers like TOEFL/IELTS.", icon: "🗣️", milestone: "Prep Phase" },
        { title: "SOP & LOR Drafts", desc: "Write convincing Statements of Purpose; request Recommendations from college faculty.", icon: "📝", milestone: "Documentation" },
        { title: "Visa Processing", desc: "Secure university I-20 document, show financial proof, and ace the consulate visa talk.", icon: "✈️", milestone: "Immigration" },
        { title: "Global Placements", desc: "Join modern research labs or secure corporate jobs on global work permits (OPT).", icon: "🌍", milestone: "Placement" }
      ]
    },
    upsc: {
      title: "UPSC Civil Services",
      tagline: "The absolute pinnacle of public service administration in India (IAS, IPS, IFS).",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
      avgSalary: "₹1.0 - ₹2.5 Lakhs / month + perks",
      nodes: [
        { title: "Civil Prelims", desc: "Succeed in General Studies Paper-1 and CSAT analytical reasoning math.", icon: "📌", milestone: "Stage 1" },
        { title: "Civil Mains", desc: "Write 9 subjective essays on Indian Constitution, security, and Optional paper.", icon: "✒️", milestone: "Stage 2" },
        { title: "UPSC Interview", desc: "Ace the personal personality appraisal from the official board in Dholpur House.", icon: "🤝", milestone: "Stage 3" },
        { title: "LBSNAA Training", desc: "Join as a civil administrator in municipal collectorates or district police wings.", icon: "🇮🇳", milestone: "LBSNAA" }
      ]
    },
    gate: {
      title: "GATE (IIT M.Tech / PSUs)",
      tagline: "Pursue deep technical research at IITs or direct high-paying jobs in top PSUs.",
      image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&q=80",
      avgSalary: "₹10 - ₹22 Lakhs / annum",
      nodes: [
        { title: "Math & Aptitude", desc: "Master Engineering Math, calculus, and general reasoning questions.", icon: "📐", milestone: "Stage 1" },
        { title: "Technical Subjects", desc: "Complete basic concepts of computer design, compiler rules, or circuit parameters.", icon: "⚙️", milestone: "Stage 2" },
        { title: "Solved Series", desc: "Review 15 years of GATE previous questions and master calculator shortcuts.", icon: "📝", milestone: "Stage 3" },
        { title: "COAP Counseling", desc: "Apply for IIT specialized research seats or interview rounds at IOCL, ONGC, NTPC.", icon: "🏛️", milestone: "Admission" }
      ]
    },
    gre: {
      title: "GRE Pathway",
      tagline: "Qualify for master of science and PhD programs across the globe.",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80",
      avgSalary: "$85,000 - $140,000 / year",
      nodes: [
        { title: "Verbal Vocabulary", desc: "Master advanced word definitions, sentence equivalence, and comprehension passages.", icon: "📖", milestone: "Step 1" },
        { title: "Quant Reasoning", desc: "Review core algebra, arithmetic statistics, and geometry problems.", icon: "🔢", milestone: "Step 2" },
        { title: "Analytical Essay", desc: "Practice issue essays and argument logic writeups under 30-minute timers.", icon: "✍️", milestone: "Step 3" },
        { title: "Grad Applications", desc: "Submit scores directly to global university portals for scholarship approvals.", icon: "🏫", milestone: "Application" }
      ]
    },
    cat: {
      title: "CAT (IIM Management)",
      tagline: "Enter India's elite management academies to become consulting leaders.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
      avgSalary: "₹18 - ₹42 Lakhs / annum",
      nodes: [
        { title: "VARC Comprehension", desc: "Master rapid paragraph reading and sentence corrections.", icon: "📚", milestone: "Area 1" },
        { title: "DILR Puzzles", desc: "Deconstruct complex seating charts, logic matrix tables, and set grids.", icon: "🧩", milestone: "Area 2" },
        { title: "QA Arithmetic", desc: "Ace high-speed math including coordinate geometry and probability equations.", icon: "📊", milestone: "Area 3" },
        { title: "WAT & Personal PI", desc: "Draft written analysis essays and crack grueling personal interviewer panels at IIMs.", icon: "🎙️", milestone: "Final Stage" }
      ]
    }
  };

  const currentPathway = PATHWAYS_INFO[selectedPathway] || PATHWAYS_INFO.engineering;

  return (
    <div className="space-y-8">
      {/* Intro Banner */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-md border border-slate-800">
        <div className="space-y-3">
          <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">Interactive Guidance Hub</span>
          <h2 className="text-3xl font-black tracking-tight leading-none text-white">Career Roadmap & Higher Studies</h2>
          <p className="text-gray-400 text-sm max-w-xl">
            Decide your next steps with confidence. Explore eligibility parameters, find top entrance exams, study salaries, or ask our intelligent counseling advisor.
          </p>
        </div>
        <div className="p-4 bg-emerald-950/50 border border-emerald-500/30 rounded-2xl text-emerald-400">
          <Compass size={48} className="animate-pulse" />
        </div>
      </div>

      {/* Career Infographic Selection Buttons */}
      <div className="space-y-3">
        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block">Choose Career Flowchart Pathway</span>
        <div className="flex flex-wrap gap-2">
          {Object.entries(PATHWAYS_INFO).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelectedPathway(key)}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                selectedPathway === key 
                  ? "bg-emerald-600 text-white border-emerald-500 shadow-sm" 
                  : "bg-white text-gray-700 border-gray-100 hover:bg-slate-50 hover:border-gray-200"
              }`}
            >
              {value.title.split(" (")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Large Career Flowchart Infographic Card */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-6">
        <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-2">
          <img 
            src={currentPathway.image || undefined} 
            alt={currentPathway.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />
          <div className="absolute bottom-4 left-5">
            <span className="text-[10px] bg-emerald-500 text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wide">
              Selected Pathway
            </span>
            <h3 className="text-xl font-black text-white mt-1">{currentPathway.title}</h3>
            <p className="text-slate-200 text-xs mt-0.5 max-w-xl">{currentPathway.tagline}</p>
          </div>
        </div>

        {/* Infographic Roadmap Nodes & Flow Arrows */}
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-gray-100">
            <span className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider">Infographic Flowchart Timeline</span>
            <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Average Starting Scope: {currentPathway.avgSalary}
            </span>
          </div>

          {/* Visual flowchart layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {currentPathway.nodes.map((nd, nIdx) => (
              <React.Fragment key={nIdx}>
                <div className="p-5 bg-white border border-gray-100 rounded-2xl hover:border-emerald-200 hover:shadow-xs transition-all relative flex flex-col justify-between min-h-[170px] group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="h-10 w-10 rounded-xl bg-slate-50 text-xl flex items-center justify-center border border-gray-100 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                        {nd.icon}
                      </span>
                      <span className="text-[8px] font-mono font-black text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded-full border border-gray-100">
                        {nd.milestone}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-sm text-gray-800 leading-snug group-hover:text-emerald-800 transition-colors">
                      {nd.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed font-medium">
                      {nd.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-50 text-[9px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                    <span>Active Stage {nIdx + 1}</span>
                    <ArrowRight size={10} />
                  </div>
                </div>

                {/* Arrow Connector for non-last items */}
                {nIdx < 3 && (
                  <div className="hidden md:flex items-center justify-center text-slate-300 pointer-events-none absolute left-[calc(25%*${nIdx+1}-15px)] top-[calc(50%-10px)] z-10">
                    {/* Visual arrow SVG flow indicator */}
                    <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Eligibility Checker */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <GraduationCap className="text-indigo-600" size={20} /> Eligibility & Exam Matcher
            </h3>
            <p className="text-xs text-gray-500 mt-1">Select your current tier to discover standard pathways</p>
          </div>

          <form onSubmit={handleCheckEligibility} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Current Academic Level</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {(['intermediate', 'diploma', 'btech', 'medical'] as const).map(lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setCurrentLevel(lvl)}
                    className={`py-2 text-xs font-semibold rounded-lg capitalize border transition-all ${
                      currentLevel === lvl 
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs" 
                        : "bg-white border-gray-100 text-gray-600 hover:bg-slate-50"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {currentLevel === 'intermediate' && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Select Intermediate Stream</label>
                <select
                  value={currentStream}
                  onChange={e => setCurrentStream(e.target.value)}
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-sm bg-white"
                >
                  <option value="mpc">MPC (Maths, Physics, Chemistry)</option>
                  <option value="bipc">BiPC (Biology, Physics, Chemistry)</option>
                  <option value="mec">MEC & CEC (Commerce/Arts streams)</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">
                {currentLevel === 'btech' ? "Current CGPA" : "Current Marks / Percentage"}
              </label>
              <input
                type="number"
                step="0.01"
                placeholder={currentLevel === 'btech' ? "E.g. 8.64" : "E.g. 85"}
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-sm"
                value={academicMarks}
                onChange={e => setAcademicMarks(e.target.value)}
                required
              />
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-sm transition-all shadow-xs">
              Calculate Options
            </button>
          </form>

          {/* Checker Result Panel */}
          {eligibilityResult && (
            <div className="p-4 bg-slate-50 rounded-2xl border border-gray-100 space-y-4 text-xs">
              <div className="border-b border-gray-200/60 pb-2">
                <span className="font-bold text-gray-500 uppercase tracking-wide">Eligible Higher Degrees</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {eligibilityResult.degreeOptions.map((deg: string, i: number) => (
                    <span key={i} className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-semibold">{deg}</span>
                  ))}
                </div>
              </div>

              <div className="border-b border-gray-200/60 pb-2">
                <span className="font-bold text-gray-500 uppercase tracking-wide">Key Entrance Exams</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {eligibilityResult.exams.map((ex: string, i: number) => (
                    <span key={i} className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-semibold">{ex}</span>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1">
                  <DollarSign size={14} className="text-green-600" /> Projected Salary Outlook
                </span>
                <p className="font-extrabold text-gray-800 mt-1">{eligibilityResult.salaryRange}</p>
              </div>

              <div className="p-3 bg-indigo-50/40 rounded-xl border border-indigo-100 text-indigo-900 leading-relaxed font-medium">
                <strong>💡 Counselor's Advice:</strong> {eligibilityResult.advice}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: AI Career Advisor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-3xl border border-indigo-100 shadow-2xs space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-indigo-600" size={22} />
              <h3 className="font-black text-gray-800 text-lg">AI Smart Career Advisor & Planner</h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Tell the model about your fields of interest, your programming languages, or what you want to achieve (e.g. "I am a CSE student who loves cyber security and wants to settle in the UK"). Gemini will outline a tailored learning roadmap.
            </p>

            <form onSubmit={handleGetAiAdvisor} className="flex gap-2">
              <input
                type="text"
                placeholder="E.g., I'm a mechanical student, I want to learn robotics & ML."
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:border-indigo-500 bg-white"
                value={interestInput}
                onChange={e => setInterestInput(e.target.value)}
              />
              <button 
                type="submit" 
                disabled={isLoadingAi || !interestInput.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold px-5 py-3 rounded-xl text-sm shrink-0 transition-all flex items-center gap-1"
              >
                {isLoadingAi ? "Thinking..." : "Generate Guidance"}
              </button>
            </form>

            {aiError && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                <AlertCircle size={16} />
                <span>{aiError}</span>
              </div>
            )}

            {aiRoadmap && (
              <div className="bg-white p-6 rounded-2xl border border-gray-100 max-h-[450px] overflow-y-auto leading-relaxed text-sm text-gray-700 markdown-body prose prose-indigo">
                <ReactMarkdown>{aiRoadmap}</ReactMarkdown>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
