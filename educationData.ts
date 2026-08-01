import { Resource, ProgrammingLanguage, CareerOption, Syllabus } from "../types";

export const ENGINEERING_BRANCHES = [
  { id: "cse", name: "Computer Science & Engineering", short: "CSE" },
  { id: "aids", name: "AI & Data Science", short: "AI & DS" },
  { id: "aiml", name: "AI & Machine Learning", short: "AI & ML" },
  { id: "it", name: "Information Technology", short: "IT" },
  { id: "ece", name: "Electronics & Communication", short: "ECE" },
  { id: "eee", name: "Electrical & Electronics", short: "EEE" },
  { id: "civil", name: "Civil Engineering", short: "Civil" },
  { id: "mechanical", name: "Mechanical Engineering", short: "Mech" },
  { id: "chemical", name: "Chemical Engineering", short: "Chem" },
  { id: "biotech", name: "Biotechnology", short: "Biotech" },
  { id: "robotics", name: "Robotics & Automation", short: "Robotics" }
];

export const MEDICAL_COURSES = [
  { id: "mbbs", name: "MBBS (Bachelor of Medicine, Bachelor of Surgery)", years: ["1st Year", "2nd Year", "3rd Year", "4th Year", "Internship"] },
  { id: "bds", name: "BDS (Bachelor of Dental Surgery)", years: ["1st Year", "2nd Year", "3rd Year", "4th Year"] },
  { id: "bams", name: "BAMS (Ayurveda)", years: ["1st Year", "2nd Year", "3rd Year", "Professional"] },
  { id: "pharmacy", name: "B.Pharm (Pharmacy)", years: ["1st Sem", "2nd Sem", "3rd Sem", "4th Sem", "5th Sem", "6th Sem", "7th Sem", "8th Sem"] },
  { id: "nursing", name: "B.Sc Nursing", years: ["1st Year", "2nd Year", "3rd Year", "4th Year"] },
  { id: "allied", name: "Allied Health Sciences", years: ["1st Year", "2nd Year", "3rd Year"] }
];

export const PROGRAMMING_LANGUAGES: ProgrammingLanguage[] = [
  {
    name: "Python",
    icon: "🐍",
    description: "Versatile, readable language widely used for Data Science, AI, and Automation.",
    playgroundCode: `def greet(name):\n    return f"Hello, {name}! Welcome to Student Nation."\n\nprint(greet("Student"))`,
    interviewPrep: [
      "Explain decorators in Python and how they work.",
      "What is the difference between list and tuple?",
      "How is memory managed in Python?",
      "What are generators and yield in Python?",
      "Fundamental Syntax & Flow"
    ]
  },
  {
    name: "JavaScript",
    icon: "🌐",
    description: "The core programming language of the web, running in browsers and servers.",
    playgroundCode: `function welcomeUser(name) {\n  return "Welcome, " + name + " to the Arena!";\n}\nconsole.log(welcomeUser("Student"));`,
    interviewPrep: [
      "What is closures in JS?",
      "Explain Event Loop and Call Stack.",
      "Difference between == and ===.",
      "What are promises and async/await?"
    ]
  },
  {
    name: "C++",
    icon: "⚙️",
    description: "High-performance object-oriented programming language, perfect for competitive coding.",
    playgroundCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Ready to solve data structures!" << endl;\n    return 0;\n}`,
    interviewPrep: [
      "Explain virtual functions and polymorphism.",
      "What is the difference between structure and class in C++?",
      "How does manual memory management work (new/delete vs malloc/free)?",
      "What are smart pointers?"
    ]
  },
  {
    name: "Java",
    icon: "☕",
    description: "Class-based, object-oriented language designed to run on any JVM device.",
    playgroundCode: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Java is executing successfully.");\n    }\n}`,
    interviewPrep: [
      "Difference between JVM, JRE, and JDK.",
      "Why is Java not a 100% object-oriented language?",
      "Explain Garbage Collection process in Java.",
      "What are the differences between interface and abstract class?"
    ]
  },
  {
    name: "TypeScript",
    icon: "📘",
    description: "Typed superset of JavaScript that compiles to plain JavaScript.",
    playgroundCode: `interface User {\n  id: number;\n  name: string;\n}\nconst user: User = { id: 1, name: "Student Admin" };\nconsole.log(\`Active User: \${user.name}\`);`,
    interviewPrep: [
      "What are interfaces vs type aliases?",
      "Explain generics in TypeScript.",
      "What is type assertion and utility types?",
      "Explain 'unknown' vs 'any' types."
    ]
  }
];

export const MOCK_RESOURCES: Resource[] = [
  { id: "res-1", title: "Complete Machine Learning Lecture Notes", type: "Note", subject: "Machine Learning", branch: "cse", year: "3rd Year", downloads: 1420, rating: 4.8, fileSize: "4.2 MB" },
  { id: "res-2", title: "Data Structures & Algorithms - Ultimate Textbook PDF", type: "PDF Book", subject: "Data Structures", branch: "cse", year: "1st Year", downloads: 3500, rating: 4.9, fileSize: "18.5 MB" },
  { id: "res-3", title: "Digital Communication Practical Files", type: "Practical File", subject: "Digital Communication", branch: "ece", year: "2nd Year", downloads: 850, rating: 4.5, fileSize: "2.1 MB" },
  { id: "res-4", title: "GATE 2025 Computer Science Previous Year Paper", type: "Paper", subject: "GATE Prep", downloads: 2200, rating: 4.7, fileSize: "1.8 MB" },
  { id: "res-5", title: "Microprocessors & Microcontrollers Assignment with Solutions", type: "Assignment", subject: "Microprocessors", branch: "ece", year: "3rd Year", downloads: 640, rating: 4.4, fileSize: "1.2 MB" },
  { id: "res-6", title: "Final Year Smart Healthcare Project & PPT", type: "Slide", subject: "Major Project", branch: "aiml", year: "4th Year", downloads: 1100, rating: 4.8, fileSize: "8.4 MB" },
  { id: "res-7", title: "Fluid Mechanics Viva Question Bank", type: "Note", subject: "Fluid Mechanics", branch: "mechanical", year: "2nd Year", downloads: 410, rating: 4.3, fileSize: "0.8 MB" },
  { id: "res-8", title: "Anatomy Dissection Handout & Lab Guide", type: "Practical File", subject: "Anatomy", year: "1st Year", downloads: 920, rating: 4.6, fileSize: "3.5 MB" }
];

export const COMPETITIVE_EXAMS = [
  { id: "gate", name: "GATE (Graduate Aptitude Test in Engineering)", field: "Engineering", eligibility: "B.Tech/B.Arch/M.Sc", syllabus: "Technical Subjects + General Aptitude + Math", info: "Key path to PSU jobs and M.Tech in IITs/IISc." },
  { id: "upsc", name: "UPSC Civil Services Examination", field: "Administrative", eligibility: "Any Graduate", syllabus: "General Studies, CSAT, Optional Subjects, Essay", info: "The gateway to becoming an IAS, IPS, or IFS officer." },
  { id: "jee", name: "JEE Main & Advanced", field: "Engineering", eligibility: "Intermediate (MPC)", syllabus: "Physics, Chemistry, Mathematics", info: "The ultimate pathway for admission to IITs, NITs, and IIITs." },
  { id: "neet", name: "NEET UG", field: "Medical", eligibility: "Intermediate (BiPC)", syllabus: "Physics, Chemistry, Biology", info: "Mandatory entrance exam for MBBS, BDS, and veterinary seats in India." },
  { id: "cat", name: "CAT (Common Admission Test)", field: "Management", eligibility: "Any Graduate", syllabus: "QA, DILR, VARC", info: "Highly competitive exam for admissions into prestigious IIMs." },
  { id: "gre", name: "GRE General Test", field: "Study Abroad", eligibility: "Graduate / Student", syllabus: "Quantitative Reasoning, Verbal Reasoning, Analytical Writing", info: "Required for MS and PhD courses in the US and globally." }
];

export const COMPREHENSIVE_SYLLABI: Syllabus[] = [
  {
    university: "JNTU (Jawaharlal Nehru Technological University)",
    branch: "Computer Science & Engineering",
    year: "3rd Year",
    subjects: ["Database Management Systems", "Compiler Design", "Web Technologies", "Artificial Intelligence", "Software Engineering", "DBMS Lab", "Web Tech Lab"]
  },
  {
    university: "VTU (Visvesvaraya Technological University)",
    branch: "Electronics & Communication",
    year: "3rd Year",
    subjects: ["Digital Signal Processing", "ARM Microcontroller", "Information Theory & Coding", "Computer Networks", "DSP Lab", "Embedded Controller Lab"]
  },
  {
    university: "Anna University",
    branch: "Information Technology",
    year: "2nd Year",
    subjects: ["Data Structures", "Object Oriented Programming", "Computer Architecture", "Discrete Mathematics", "Operating Systems", "DS Lab"]
  }
];

export const CAREER_ROADMAPS_DATA = {
  inter: {
    mpc: [
      { title: "B.Tech (Bachelor of Technology)", duration: "4 Years", scope: "Software Engineer, Core Engineer, Data Scientist, AI Expert", exams: "JEE Main, JEE Advanced, State CETs, BITSAT" },
      { title: "B.Arch (Bachelor of Architecture)", duration: "5 Years", scope: "Urban Planner, Architectural Designer, Project Manager", exams: "NATA, JEE Paper 2" },
      { title: "NDA (National Defence Academy)", duration: "3 Years Training", scope: "Lieutenant in Army, Sub-Lieutenant in Navy, Flying Officer in Air Force", exams: "NDA Exam (UPSC)" },
      { title: "Merchant Navy", duration: "1-4 Years Training", scope: "Deck Officer, Marine Engineer", exams: "IMU CET" }
    ],
    bipc: [
      { title: "MBBS (Medicine)", duration: "5.5 Years", scope: "General Physician, Specialist, Surgeon", exams: "NEET UG" },
      { title: "BDS (Dental)", duration: "5 Years", scope: "Dentist, Orthodontist, Oral Pathologist", exams: "NEET UG" },
      { title: "B.Pharmacy", duration: "4 Years", scope: "Pharmacist, Clinical Researcher, Drug Inspector", exams: "State Pharmacy Entrance / GPAT" },
      { title: "B.Sc Biotechnology", duration: "3-4 Years", scope: "Biotech Scientist, Geneticist, Lab Analyst", exams: "CUET, State Entrance" }
    ]
  },
  diploma: [
    { title: "Lateral Entry B.Tech", duration: "3 Years (Join 2nd Year)", scope: "Accelerated degree pathway into top engineering colleges.", exams: "ECET (Engineering Common Entrance Test)" },
    { title: "PSU Jobs (Public Sector)", duration: "Direct Job", scope: "Junior Engineer (JE) in ISRO, DRDO, ONGC, NTPC, Railway.", exams: "Specific PSU Exams" },
    { title: "Professional Certifications", duration: "3-12 Months", scope: "AWS, CCNA, RedHat Linux, CNC programming for instant jobs.", exams: "Vendor Specific Exams" }
  ],
  btech: [
    { title: "Corporate Placement (IT/Core)", duration: "Post-Graduate Job", scope: "Software Engineer, Embedded Systems Specialist, Business Analyst, Project Associate.", exams: "AMCAT, Elitmus, On-Campus / Off-Campus Drives" },
    { title: "MS Abroad (Higher Studies)", duration: "1.5 - 2 Years", scope: "Global tech careers, R&D scientist, multinational researcher.", exams: "GRE, TOEFL, IELTS" },
    { title: "M.Tech / ME (IITs/IISc)", duration: "2 Years", scope: "Research, teaching, deep specialization in robotics, VLSI, AI.", exams: "GATE" },
    { title: "MBA (IIMs / Top B-Schools)", duration: "2 Years", scope: "Product Manager, Consultant, Marketing Lead, Investment Banker.", exams: "CAT, GMAT, XAT" }
  ]
};
