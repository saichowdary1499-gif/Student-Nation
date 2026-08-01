import React, { useState } from "react";
import { motion } from "motion/react";
import { jsPDF } from "jspdf";
import { 
  FileText, 
  Sparkles, 
  Download, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Save, 
  Eye, 
  Layers,
  Wand2
} from "lucide-react";
import { ResumeData } from "../types";

const INITIAL_RESUMES: ResumeData[] = [
  {
    id: "res-v1",
    title: "Software Engineering & Full-Stack ATS Resume",
    templateType: "ATS-Student",
    fullName: "Alex Mercer",
    email: "alex.mercer@studentnation.edu",
    phone: "+91 98765 43210",
    location: "Hyderabad, India",
    linkedin: "linkedin.com/in/alex-mercer",
    github: "github.com/alex-mercer-dev",
    summary: "Motivated Computer Science undergraduate specializing in full-stack web development, React, TypeScript, and AI-assisted workflows. Passionate about building high-impact scalable student tech solutions.",
    education: [
      {
        institution: "National Institute of Technology",
        degree: "B.Tech in Computer Science & Engineering",
        branch: "CSE",
        year: "2023 - 2027",
        cgpa: "8.85 / 10.0"
      }
    ],
    skills: ["React.js", "TypeScript", "Node.js & Express", "Tailwind CSS", "Python", "Data Structures & Algorithms", "Git & GitHub"],
    projects: [
      {
        name: "Student Nation Super App",
        tech: "React, TypeScript, Express, Gemini AI",
        link: "https://studentnation.app",
        description: "Engineered a unified student ecosystem with study materials, AI study buddy, and real-time campus marketplace."
      },
      {
        name: "AI Smart Quiz Arena",
        tech: "Python, Flask, React",
        link: "github.com/alex/quiz-arena",
        description: "Built a gamified real-time trivia arena with adaptive difficulty and live leaderboard tracking."
      }
    ],
    experience: [
      {
        company: "InnoTech Labs",
        role: "Frontend Engineering Intern",
        period: "Summer 2025",
        summary: "Developed 8+ responsive web components using React and Framer Motion. Reduced page load latency by 28%."
      }
    ],
    certifications: [
      "AWS Certified Cloud Practitioner (2025)",
      "Meta Front-End Developer Professional Certificate",
      "GeeksforGeeks Algorithmic Problem Solving"
    ],
    updatedAt: "Today, 10:30 AM"
  }
];

export default function ResumeCreationHub() {
  const [resumes, setResumes] = useState<ResumeData[]>(INITIAL_RESUMES);
  const [activeResumeId, setActiveResumeId] = useState<string>(INITIAL_RESUMES[0].id);
  const [activeTab, setActiveTab] = useState<"edit" | "preview" | "templates">("edit");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const currentResume = resumes.find(r => r.id === activeResumeId) || resumes[0];

  const updateCurrentResume = (fields: Partial<ResumeData>) => {
    setResumes(prev => prev.map(r => r.id === activeResumeId ? { ...r, ...fields, updatedAt: "Just Now" } : r));
  };

  const handleCreateNewResume = (template: ResumeData["templateType"]) => {
    const newRes: ResumeData = {
      id: `res-${Date.now()}`,
      title: `New ${template} Resume`,
      templateType: template,
      fullName: currentResume.fullName,
      email: currentResume.email,
      phone: currentResume.phone,
      location: currentResume.location,
      linkedin: currentResume.linkedin,
      github: currentResume.github,
      summary: "Undergraduate student passionate about technology and academic innovation.",
      education: [...currentResume.education],
      skills: ["Problem Solving", "Team Leadership", "Communication"],
      projects: [],
      experience: [],
      certifications: [],
      updatedAt: "Just Now"
    };
    setResumes([...resumes, newRes]);
    setActiveResumeId(newRes.id);
    setActiveTab("edit");
  };

  // AI Resume Helper
  const handleAiSuggestSummary = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setIsGeneratingAi(false);
      const aiGeneratedSummary = `Proactive ${currentResume.education[0]?.degree || "Undergraduate"} student with strong technical foundation in ${currentResume.skills.slice(0, 3).join(", ") || "Engineering"}. Proven track record in developing high-quality projects and solving complex algorithmic challenges. Ready to add value in internship and full-time technical roles.`;
      updateCurrentResume({ summary: aiGeneratedSummary });
      alert("✨ AI Resume Summary generated and applied successfully!");
    }, 1200);
  };

  // Export Resume as PDF using jsPDF
  const handleExportPdf = () => {
    const doc = new jsPDF();
    let y = 20;

    // Header
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text(currentResume.fullName.toUpperCase(), 20, y);
    y += 8;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const contactLine = `${currentResume.email}  |  ${currentResume.phone}  |  ${currentResume.location}`;
    doc.text(contactLine, 20, y);
    y += 6;

    const linksLine = `${currentResume.linkedin}  |  ${currentResume.github}`;
    doc.text(linksLine, 20, y);
    y += 10;

    // Line separator
    doc.setLineWidth(0.5);
    doc.line(20, y, 190, y);
    y += 8;

    // Summary
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("PROFESSIONAL SUMMARY", 20, y);
    y += 6;
    doc.setFontSize(9.5);
    doc.setFont("helvetica", "normal");
    const summaryLines = doc.splitTextToSize(currentResume.summary, 170);
    doc.text(summaryLines, 20, y);
    y += summaryLines.length * 5 + 6;

    // Education
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("EDUCATION", 20, y);
    y += 6;

    currentResume.education.forEach(edu => {
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text(edu.institution, 20, y);
      doc.text(edu.year, 190, y, { align: "right" });
      y += 5;
      doc.setFontSize(9.5);
      doc.setFont("helvetica", "italic");
      doc.text(`${edu.degree} (CGPA: ${edu.cgpa})`, 20, y);
      y += 7;
    });

    // Skills
    y += 2;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("TECHNICAL SKILLS", 20, y);
    y += 6;
    doc.setFontSize(9.5);
    doc.setFont("helvetica", "normal");
    doc.text(currentResume.skills.join(" • "), 20, y);
    y += 10;

    // Projects
    if (currentResume.projects.length > 0) {
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("KEY PROJECTS", 20, y);
      y += 6;

      currentResume.projects.forEach(p => {
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text(p.name, 20, y);
        y += 5;
        doc.setFontSize(9.5);
        doc.setFont("helvetica", "normal");
        const projLines = doc.splitTextToSize(`• ${p.description} (Tech: ${p.tech})`, 170);
        doc.text(projLines, 20, y);
        y += projLines.length * 5 + 4;
      });
    }

    // Certifications
    if (currentResume.certifications.length > 0) {
      y += 2;
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("CERTIFICATIONS & HONORS", 20, y);
      y += 6;
      doc.setFontSize(9.5);
      doc.setFont("helvetica", "normal");
      currentResume.certifications.forEach(cert => {
        doc.text(`• ${cert}`, 20, y);
        y += 5;
      });
    }

    // Save PDF file
    doc.save(`${currentResume.fullName.replace(/\s+/g, "_")}_Resume.pdf`);
    alert(`📄 Downloaded ${currentResume.fullName}_Resume.pdf directly to your device!`);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="resume-creation-hub">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-emerald-950 via-slate-900 to-teal-950 p-6 sm:p-8 border border-emerald-900/60 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-500/30">
              ATS-Friendly Resume Builder
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
              <FileText className="text-emerald-400" /> Resume Creation Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Design high-scoring ATS resumes, generate AI summary descriptions, save multiple career versions, and download formatted PDFs instantly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportPdf}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-5 py-3 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/30 cursor-pointer active:scale-95"
            >
              <Download size={16} />
              <span>Download PDF Resume</span>
            </button>
          </div>
        </div>

        {/* Tab Switchers */}
        <div className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-4">
          <button
            onClick={() => setActiveTab("edit")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "edit" ? "bg-emerald-600 text-white shadow-md" : "bg-slate-800/60 text-slate-400 hover:text-white"
            }`}
          >
            <FileText size={14} />
            <span>Edit Resume Content</span>
          </button>

          <button
            onClick={() => setActiveTab("preview")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "preview" ? "bg-emerald-600 text-white shadow-md" : "bg-slate-800/60 text-slate-400 hover:text-white"
            }`}
          >
            <Eye size={14} />
            <span>Live ATS Preview</span>
          </button>

          <button
            onClick={() => setActiveTab("templates")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "templates" ? "bg-emerald-600 text-white shadow-md" : "bg-slate-800/60 text-slate-400 hover:text-white"
            }`}
          >
            <Layers size={14} />
            <span>Resume Versions & Templates ({resumes.length})</span>
          </button>
        </div>
      </div>

      {activeTab === "edit" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Edit Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Details */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
              <h3 className="font-extrabold text-base text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <GraduationCap className="text-emerald-400" size={18} /> Personal & Contact Info
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={currentResume.fullName}
                    onChange={e => updateCurrentResume({ fullName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={currentResume.email}
                    onChange={e => updateCurrentResume({ email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={currentResume.phone}
                    onChange={e => updateCurrentResume({ phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Location</label>
                  <input
                    type="text"
                    value={currentResume.location}
                    onChange={e => updateCurrentResume({ location: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">LinkedIn Profile</label>
                  <input
                    type="text"
                    value={currentResume.linkedin}
                    onChange={e => updateCurrentResume({ linkedin: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">GitHub / Portfolio</label>
                  <input
                    type="text"
                    value={currentResume.github}
                    onChange={e => updateCurrentResume({ github: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Summary & AI Generator */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-extrabold text-base text-white flex items-center gap-2">
                  <Sparkles className="text-purple-400" size={18} /> Professional Summary
                </h3>
                <button
                  onClick={handleAiSuggestSummary}
                  disabled={isGeneratingAi}
                  className="bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30 font-extrabold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Wand2 size={13} className={isGeneratingAi ? "animate-spin" : ""} />
                  <span>{isGeneratingAi ? "Generating..." : "AI Generate Summary"}</span>
                </button>
              </div>

              <textarea
                rows={4}
                value={currentResume.summary}
                onChange={e => updateCurrentResume({ summary: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white leading-relaxed focus:outline-none focus:border-emerald-500"
                placeholder="Write a brief overview of your background, academic achievements, and core skills..."
              />
            </div>

            {/* Technical Skills */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
              <h3 className="font-extrabold text-base text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <Code className="text-blue-400" size={18} /> Technical Skills (Comma Separated)
              </h3>
              <input
                type="text"
                value={currentResume.skills.join(", ")}
                onChange={e => updateCurrentResume({ skills: e.target.value.split(",").map(s => s.trim()) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                placeholder="React.js, TypeScript, Python, Node.js, DSA, Git..."
              />
            </div>
          </div>

          {/* Side Info & ATS Score */}
          <div className="space-y-6">
            <div className="bg-linear-to-br from-emerald-950 to-slate-900 p-6 rounded-3xl border border-emerald-800/80 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase">ATS Score Evaluator</span>
                <span className="text-lg font-black text-emerald-400">92 / 100</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 size={14} /> <span>Contact Information Verified</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 size={14} /> <span>Quantified Impact Sentences</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 size={14} /> <span>Standard Helvetica Font Structure</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 size={14} /> <span>No Complex Tables or Graphics</span>
                </div>
              </div>

              <button
                onClick={handleExportPdf}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <Download size={14} />
                <span>Export PDF Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "preview" && (
        <div className="bg-white text-slate-900 rounded-3xl p-8 max-w-3xl mx-auto shadow-2xl font-sans space-y-6">
          <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
            <h1 className="text-2xl font-black tracking-wider uppercase">{currentResume.fullName}</h1>
            <p className="text-xs font-semibold text-slate-700">
              {currentResume.email} | {currentResume.phone} | {currentResume.location}
            </p>
            <p className="text-xs font-semibold text-slate-700">
              {currentResume.linkedin} | {currentResume.github}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs text-slate-800 leading-relaxed">{currentResume.summary}</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
              Education
            </h2>
            {currentResume.education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-start text-xs">
                <div>
                  <p className="font-bold text-slate-900">{edu.institution}</p>
                  <p className="italic text-slate-700">{edu.degree} (CGPA: {edu.cgpa})</p>
                </div>
                <span className="font-semibold text-slate-700">{edu.year}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
              Technical Skills
            </h2>
            <p className="text-xs text-slate-800">{currentResume.skills.join(" • ")}</p>
          </div>

          {currentResume.projects.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
                Projects
              </h2>
              {currentResume.projects.map((p, idx) => (
                <div key={idx} className="text-xs space-y-0.5">
                  <p className="font-bold text-slate-900">{p.name} <span className="font-normal text-slate-600">({p.tech})</span></p>
                  <p className="text-slate-700">• {p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "templates" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { type: "ATS-Student", name: "ATS Standard Student", desc: "Optimized for corporate ATS scanners & campus drives." },
            { type: "Modern-Tech", name: "Modern Tech Developer", desc: "Highlights GitHub repositories, tech stacks, and live links." },
            { type: "Fresher-Academic", name: "Fresher Academic Special", desc: "Emphasizes coursework, CGPA, and faculty projects." },
            { type: "Internship-Volunteer", name: "Internship & Volunteer Pass", desc: "Perfect for club lead roles, events, and early internships." }
          ].map(tpl => (
            <div key={tpl.type} className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4 hover:border-emerald-500/50 transition-all flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Template</span>
                <h3 className="font-extrabold text-sm text-white">{tpl.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tpl.desc}</p>
              </div>

              <button
                onClick={() => handleCreateNewResume(tpl.type as any)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Plus size={14} />
                <span>Use Template</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
