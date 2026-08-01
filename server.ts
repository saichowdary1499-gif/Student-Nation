import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini API client to prevent startup crashes if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required but missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Route for AI Hub services
app.post("/api/ai/service", async (req: express.Request, res: express.Response) => {
  try {
    const { type, payload } = req.body;
    
    if (!type || !payload) {
      res.status(400).json({ error: "Missing type or payload in request body." });
      return;
    }

    const ai = getGeminiClient();
    let prompt = "";
    let systemInstruction = "You are a professional, friendly, and highly supportive academic mentor on the Student Nation platform.";

    switch (type) {
      case "chat":
        prompt = `The student is asking a doubt / seeking study advice:
"${payload}"
Provide a clear, thorough, step-by-step academic explanation. Use Markdown to format math formulas, lists, code blocks, or tables. Keep it structured and easy to read.`;
        systemInstruction += " You specialize in breaking down complex educational concepts simply.";
        break;
      case "notes":
        prompt = `Generate structured revision study notes on the topic: "${payload}".
The notes should include:
1. Core Concepts & Definitions
2. Key Formulas/Theorems (if applicable)
3. Step-by-Step Explanation
4. Real-World Applications/Examples
5. 3 Practice Questions with answers.
Format the output elegantly with clear Markdown headers, bullet points, and highlight terms.`;
        systemInstruction += " You are an expert textbook writer and educator.";
        break;
      case "code":
        prompt = `The student needs help with coding. Prompt/Question:
"${payload}"
Provide:
1. Short explanation of the approach.
2. Optimized clean code with comments.
3. Complexity analysis (Time & Space).
Use standard Markdown formatting for code blocks.`;
        systemInstruction += " You are an experienced software engineering instructor.";
        break;
      case "roadmap":
        prompt = `Generate a personalized, step-by-step learning or career roadmap for: "${payload}".
Provide:
- Phase-by-phase learning milestones.
- Recommended skills, projects, and books/certifications.
- Est. timeline for each phase.
Format as a beautiful visual-like Markdown flowchart/list structure.`;
        systemInstruction += " You are an expert career counselor and curriculum designer.";
        break;
      case "quiz":
        prompt = `Create a multiple-choice quiz of 3-5 high-quality questions on the topic: "${payload}".
For each question, provide:
- The question text.
- 4 options (A, B, C, D).
- The correct answer.
- A brief explanation.
Structure this clearly so it's easy for the student to read and learn.`;
        systemInstruction += " You are a test designer and academic evaluator.";
        break;
      case "syllabus":
        prompt = `Analyze the student's syllabus/exam description and create a custom smart study planner:
"${payload}"
Give them a clear exam preparation schedule, focus areas, and high-yield topics.`;
        systemInstruction += " You are an academic strategist helping students maximize their grades.";
        break;
      default:
        prompt = payload;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || "No response received from the AI.";
    res.json({ success: true, text });
  } catch (error: any) {
    console.error("AI Service Error:", error);
    res.status(500).json({ success: false, error: error.message || "Internal server error during AI generation." });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      configFile: false,
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: {
          '@': path.resolve(process.cwd(), '.'),
        },
      },
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
