import React, { useState } from "react";
import { Sparkles, HelpCircle, FileText, Code2, CalendarRange, Layers, MessageSquare, AlertCircle, RefreshCw } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Props {
  unlockBadge: (badgeId: string) => void;
}

export default function AIHub({ unlockBadge }: Props) {
  const [activeAssistantMode, setActiveAssistantMode] = useState<'chat' | 'notes' | 'code' | 'planner' | 'quiz'>('chat');
  const [inputValue, setInputValue] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRunAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setIsLoading(true);
    setAiOutput("");
    setErrorMsg("");

    try {
      const response = await fetch("/api/ai/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: activeAssistantMode,
          payload: inputValue
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiOutput(data.text);
        unlockBadge("ai-collaborator"); // Unlock Super Mind badge for asking Gemini
      } else {
        setErrorMsg(data.error || "Something went wrong on the Gemini servers. Please try again.");
      }
    } catch (err: any) {
      setErrorMsg("Failed to connect to the Student Nation API. Ensure the development server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const getPlaceholderText = () => {
    switch (activeAssistantMode) {
      case 'chat':
        return "Ask any academic doubt (e.g. Explain how mitochondria generate ATP in cellular respiration)";
      case 'notes':
        return "Enter a topic to generate detailed study notes (e.g. Red Black Trees, Photosynthesis)";
      case 'code':
        return "Enter your coding question (e.g. Write an optimized Dijkstra algorithm in C++)";
      case 'planner':
        return "Enter your subjects and days remaining (e.g. DBMS and DSA exams in 10 days, build a study plan)";
      case 'quiz':
        return "Enter a topic to generate 3-5 quiz questions (e.g. Kali Linux, Cryptography)";
      default:
        return "Ask anything...";
    }
  };

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-700 text-white p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
        <div className="space-y-2">
          <span className="text-[10px] bg-indigo-500 text-indigo-100 px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">Uncapped Server-Side Intel</span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">Gemini AI Academic Hub</h2>
          <p className="text-indigo-100 text-xs sm:text-sm max-w-xl">
            Get instant textbook-quality notes, customized quizzes, and coding assistance. Powered server-side by <strong>Gemini 3.5 Flash</strong>.
          </p>
        </div>
        <div className="p-4 bg-indigo-500/30 rounded-2xl text-indigo-200">
          <Sparkles size={40} className="animate-spin" style={{ animationDuration: '6s' }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left column: Mode Selectors */}
        <div className="lg:col-span-1 space-y-2">
          <h4 className="font-bold text-gray-800 text-xs tracking-wider uppercase font-mono px-1.5 mb-3">AI Assistants</h4>
          
          <button
            onClick={() => { setActiveAssistantMode('chat'); setAiOutput(""); setInputValue(""); setErrorMsg(""); }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              activeAssistantMode === 'chat' 
                ? "bg-violet-50 border-violet-200 text-violet-900 shadow-2xs font-semibold" 
                : "bg-white border-gray-100 text-gray-700 hover:bg-slate-50"
            }`}
          >
            <HelpCircle className="text-violet-600 shrink-0" size={18} />
            <span className="text-xs sm:text-sm">Doubt Solver & Tutor</span>
          </button>

          <button
            onClick={() => { setActiveAssistantMode('notes'); setAiOutput(""); setInputValue(""); setErrorMsg(""); }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              activeAssistantMode === 'notes' 
                ? "bg-violet-50 border-violet-200 text-violet-900 shadow-2xs font-semibold" 
                : "bg-white border-gray-100 text-gray-700 hover:bg-slate-50"
            }`}
          >
            <FileText className="text-violet-600 shrink-0" size={18} />
            <span className="text-xs sm:text-sm">Notes Generator</span>
          </button>

          <button
            onClick={() => { activeAssistantMode !== 'code' && setActiveAssistantMode('code'); setAiOutput(""); setInputValue(""); setErrorMsg(""); }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              activeAssistantMode === 'code' 
                ? "bg-violet-50 border-violet-200 text-violet-900 shadow-2xs font-semibold" 
                : "bg-white border-gray-100 text-gray-700 hover:bg-slate-50"
            }`}
          >
            <Code2 className="text-violet-600 shrink-0" size={18} />
            <span className="text-xs sm:text-sm">Code Assistant</span>
          </button>

          <button
            onClick={() => { activeAssistantMode !== 'planner' && setActiveAssistantMode('planner'); setAiOutput(""); setInputValue(""); setErrorMsg(""); }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              activeAssistantMode === 'planner' 
                ? "bg-violet-50 border-violet-200 text-violet-900 shadow-2xs font-semibold" 
                : "bg-white border-gray-100 text-gray-700 hover:bg-slate-50"
            }`}
          >
            <CalendarRange className="text-violet-600 shrink-0" size={18} />
            <span className="text-xs sm:text-sm">Smart Study Planner</span>
          </button>

          <button
            onClick={() => { activeAssistantMode !== 'quiz' && setActiveAssistantMode('quiz'); setAiOutput(""); setInputValue(""); setErrorMsg(""); }}
            className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
              activeAssistantMode === 'quiz' 
                ? "bg-violet-50 border-violet-200 text-violet-900 shadow-2xs font-semibold" 
                : "bg-white border-gray-100 text-gray-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="text-violet-600 shrink-0" size={18} />
            <span className="text-xs sm:text-sm">Custom Quiz Creator</span>
          </button>
        </div>

        {/* Right column: Playground interface */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-gray-800 flex items-center gap-1.5 capitalize">
              <MessageSquare className="text-indigo-600" size={18} />
              {activeAssistantMode} Generator Panel
            </h3>

            <form onSubmit={handleRunAi} className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-violet-500"
                placeholder={getPlaceholderText()}
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 shadow-xs"
              >
                Generate
              </button>
            </form>

            {/* Error notifications */}
            {errorMsg && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Output console board */}
          {(isLoading || aiOutput) && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs min-h-[300px] flex flex-col justify-between">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center space-y-4 py-16">
                  <RefreshCw className="animate-spin text-violet-600" size={36} />
                  <div className="text-center">
                    <p className="text-sm font-bold text-gray-700">Formulating detailed response...</p>
                    <p className="text-xs text-gray-500 mt-1">Sourcing verified guidelines and structural solutions.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <span className="text-[10px] font-black font-mono uppercase bg-green-50 text-green-700 px-2 py-0.5 rounded-md">
                      Verified Academic Output
                    </span>
                    <button
                      onClick={() => { navigator.clipboard.writeText(aiOutput); alert("Copied to clipboard!"); }}
                      className="text-xs text-indigo-600 hover:underline font-semibold"
                    >
                      Copy Markdown text
                    </button>
                  </div>

                  {/* Rendered output markdown */}
                  <div className="markdown-body prose prose-indigo max-w-none text-xs sm:text-sm leading-relaxed text-gray-700">
                    <ReactMarkdown>{aiOutput}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
