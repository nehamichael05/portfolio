import { useState, useEffect, useRef } from 'react'
import {
  Github, Linkedin, Mail, ExternalLink, Code2, Brain,
  Database, Cloud, Award, ChevronDown, MessageCircle,
  X, Send, Loader2, Sparkles, Calendar, Trophy
} from 'lucide-react'

// ============================================================
// ✏️  EDIT YOUR INFO HERE — no coding knowledge needed!
// ============================================================

// 🔗 YOUR LIVE PROJECT LINKS — paste your Vercel URLs below
const PROJECTS_WEB = [
  {
    title: "CodeReview AI",
    desc: "AI-powered code reviewer — instant feedback on bugs, style, and performance.",
    tags: ["React", "FastAPI", "Claude AI"],
    link: "https://codereview-ai-smoky.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/codereview-ai",
    icon: "🔍"
  },
  {
    title: "BugFixer AI",
    desc: "Paste broken code and an error message — get an AI explanation and working fix.",
    tags: ["React", "FastAPI", "Claude AI"],
    link: "https://bugfixer-ai.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/bugfixer-ai",
    icon: "🐛"
  },
  {
    title: "SummarAI",
    desc: "AI text summarizer that condenses long content into clean, readable summaries.",
    tags: ["React", "FastAPI"],
    link: "https://summarai-two.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/summarai",
    icon: "📝"
  },
  {
    title: "FinTrack AI",
    desc: "Personal finance tracker with AI insights and expense categorization.",
    tags: ["React", "FastAPI", "SQLite"],
    link: "https://fin-track-ai-mu.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/fintrack-ai",
    icon: "💰"
  },
  {
    title: "TypeRacer Pro",
    desc: "Competitive typing speed test with real-time WPM tracking.",
    tags: ["React", "FastAPI"],
    link: "https://YOUR-TYPERACER-URL.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/typeracer",
    icon: "⌨️"
  },
  {
    title: "FlashGenius",
    desc: "Smart flashcard quiz app for accelerated learning.",
    tags: ["React", "Tailwind"],
    link: "https://flashgenius-ten.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/flashgenius",
    icon: "🧠"
  },
  {
    title: "ResumeScore",
    desc: "Resume analyser that scores and gives actionable improvement suggestions.",
    tags: ["React", "Tailwind"],
    link: "https://YOUR-RESUMESCORE-URL.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05/resumescore",
    icon: "📊"
  },
  {
    title: "TechFolio",
    desc: "Personal portfolio website showcasing projects, skills and experience.",
    tags: ["React", "Tailwind"],
    link: "https://techfolio-gilt.vercel.app", // ← paste Vercel URL here
    github: "https://github.com/nehamichael05",
    icon: "🌐"
  },
  // ➕ ADD A NEW PROJECT — copy the block above and paste it here!
  // {
  //   title: "Your New Project",
  //   desc: "What it does in one sentence.",
  //   tags: ["React", "FastAPI"],
  //   link: "https://your-live-url.vercel.app",
  //   github: "https://github.com/nehamichael05/your-repo",
  //   icon: "🚀"
  // },
]

// ============================================================
// Featured research & academic projects
// ============================================================
const PROJECTS_MAIN = [
  {
    title: "Real-Time Traffic Prediction & Route Optimization",
    subtitle: "Published at ICAFT 2025 · Jan–Dec 2025",
    desc: "Co-authored a smart-city ML framework using a custom hybrid XatBoost algorithm achieving 85.6% traffic prediction accuracy. Built a Python route optimizer using graph algorithms and real-time data across Chennai's urban road network.",
    tags: ["Python", "XGBoost", "CatBoost", "Random Forest", "Pandas", "NumPy"],
    badge: "📄 Published · ICAFT 2025",
    badgeColor: "pink",
    icon: "🚦",
  },
  {
    title: "AI Smart Waste Bin Management · Digital Twin",
    subtitle: "IoT + ML + Digital Twin · Jan–May 2026",
    desc: "IoT-driven smart waste system using sensors and digital twins to monitor 10 Chennai garbage bins in real time. Integrated a Random Forest classifier and priority engine to predict bin overflows and optimize routes with 95.78% ML accuracy.",
    tags: ["Python", "Flask", "Random Forest", "Firebase", "ESP8266", "SMOTE"],
    badge: "🏆 95.78% Accuracy",
    badgeColor: "blue",
    icon: "🗑️",
  },
]

const SKILLS = [
  { category: "Languages", icon: <Code2 size={15}/>, items: ["Python", "JavaScript", "C++", "Java", "SQL"] },
  { category: "Frontend", icon: <Sparkles size={15}/>, items: ["React", "HTML5", "CSS3", "Tailwind CSS", "Chart.js"] },
  { category: "Backend & DB", icon: <Database size={15}/>, items: ["FastAPI", "Node.js", "Express.js", "MySQL", "MongoDB", "Firebase"] },
  { category: "ML & AI", icon: <Brain size={15}/>, items: ["Random Forest", "XGBoost", "CatBoost", "Scikit-learn", "Pandas", "NumPy"] },
  { category: "Cloud & DevOps", icon: <Cloud size={15}/>, items: ["AWS", "Docker", "GitHub", "CI/CD", "Firebase"] },
]

const CERTS = [
  { name: "Fortinet Certified Professional – Cloud Security", org: "Fortinet Training Institute", date: "Apr 2026", id: "964265258NM" },
  { name: "Azure Data Fundamentals", org: "Microsoft", date: "Apr 2026", id: "y5Qp-DwWh" },
  { name: "Programming in Java – Elite Status", org: "NPTEL · IIT Kharagpur", date: "Oct 2024", id: "NPTEL24CS105S161300401" },
  { name: "Python, Oracle Cloud, Cisco Networking, Infosys AI", org: "Udemy · Oracle · Cisco · Infosys", date: "2024–2025", id: "" },
]

const HACKATHONS = [
  { name: "IntelliHack SRM 2025", org: "Nyx Wolves & Meetstream.ai · SRMIST", date: "Apr 2025", desc: "National-level hackathon" },
  { name: "ForgeML 1.0", org: "CADES Club · SRMIST", date: "Mar 2025", desc: "ML Bootcamp & Competitive Hackathon" },
  { name: "AI Agents Workshop", org: "gr.ai.ce & DevRev · SRMIST", date: "Sep 2025", desc: "Build with AI — prompt engineering & agentic AI" },
]

const ABOUT_CONTEXT = `You are an AI assistant on Neha Michael's portfolio website. Answer questions about her warmly and professionally. Keep answers concise — 2-4 sentences max unless they ask for detail.

About Neha Michael:
- B.Tech Computer Science (Cloud Computing) at SRM Institute of Science and Technology, graduating 2027. CGPA: 7.6/10
- Based in Chennai, India
- Web Development Intern at Cognifyz Technologies (Jun–Jul 2025, Remote)
- GitHub: github.com/nehamichael05 | LinkedIn: linkedin.com/in/neha-michael-62b478286
- Email: nm1485@srmist.edu.in

Research & Academic Projects:
1. Urban Chennai Traffic Optimizer — Published at ICAFT 2025. Custom hybrid XatBoost algorithm, 85.6% traffic prediction accuracy. Python, XGBoost, CatBoost, Random Forest, Pandas, NumPy.
2. AI Smart Waste Bin Management — IoT + Digital Twin, 10 bins, 95.78% ML accuracy, ESP8266, HC-SR04, Firebase, Random Forest, Flask, SMOTE.

Deployed Web Apps (all on Vercel + Render):
CodeReview AI, BugFixer AI, SummarAI, FinTrack AI, TypeRacer Pro, FlashGenius, ResumeScore, TechFolio

Skills: Python, JavaScript, React, FastAPI, Node.js, MySQL, MongoDB, Firebase, AWS, Docker, Random Forest, XGBoost, CatBoost, Scikit-learn, Chart.js

Certifications: Fortinet Cloud Security (Apr 2026), Azure Data Fundamentals Microsoft (Apr 2026), NPTEL Java Elite IIT Kharagpur (Oct 2024)

Hackathons: IntelliHack SRM 2025 (national-level), ForgeML 1.0 ML Bootcamp, AI Agents Workshop (gr.ai.ce & DevRev)

If asked about availability or hiring, say she is open to internships and full-time opportunities and to reach out via email.`

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#080c14]/90 backdrop-blur-md border-b border-[#21262d]' : ''}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-sm gradient-text font-bold tracking-wide">nm.dev</span>
        <div className="hidden md:flex items-center gap-8 text-sm text-[#8b949e]">
          {['about','projects','skills','experience','contact'].map(s => (
            <a key={s} href={`#${s}`} className="hover:text-white capitalize transition-colors duration-200">{s}</a>
          ))}
        </div>
        <a href="mailto:nm1485@srmist.edu.in"
          className="text-xs px-4 py-2 rounded-full border border-[#a371f7]/50 text-[#a371f7] hover:bg-[#a371f7]/10 transition-all duration-200">
          Hire Me
        </a>
      </div>
    </nav>
  )
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  return (
    <section id="about" className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-pink-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-[#161b22] border border-[#21262d] rounded-full px-4 py-2 text-xs text-[#8b949e] mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Open to opportunities · Chennai, India
        </div>
        <div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-[#a371f7] via-[#f778ba] to-[#58a6ff] p-0.5 float">
          <div className="w-full h-full rounded-2xl bg-[#0d1117] flex items-center justify-center text-3xl font-black gradient-text">NM</div>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight tracking-tight">
          Neha <span className="gradient-text">Michael</span>
        </h1>
        <p className="text-xl md:text-2xl text-[#8b949e] font-light mb-5">
          Full Stack Developer &amp; ML Engineer
        </p>
        <p className="text-[#8b949e] max-w-2xl mx-auto leading-relaxed mb-10 text-base">
          B.Tech CSE student at SRMIST building AI-powered web apps and published ML research.
          I turn real-world problems into deployed, working solutions.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a href="#projects" className="px-7 py-3 rounded-full bg-gradient-to-r from-[#a371f7] to-[#f778ba] text-white text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-purple-500/20">
            View My Work
          </a>
          <a href="mailto:nm1485@srmist.edu.in" className="px-7 py-3 rounded-full border border-[#30363d] text-[#c9d1d9] text-sm font-semibold hover:border-[#a371f7]/50 hover:text-white transition-all">
            Get In Touch
          </a>
        </div>
        <div className="flex items-center justify-center gap-4">
          {[
            { icon: <Github size={18}/>, href: "https://github.com/nehamichael05", label: "GitHub" },
            { icon: <Linkedin size={18}/>, href: "https://www.linkedin.com/in/neha-michael-62b478286/", label: "LinkedIn" },
            { icon: <Mail size={18}/>, href: "mailto:nm1485@srmist.edu.in", label: "Email" },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-[#30363d] flex items-center justify-center text-[#8b949e] hover:text-white hover:border-[#a371f7]/50 transition-all">
              {s.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#484f58] animate-bounce">
        <ChevronDown size={20}/>
      </div>
    </section>
  )
}

// ============================================================
// PROJECTS
// ============================================================
function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="tag mb-3 inline-block">Work</span>
          <h2 className="text-4xl font-bold mt-2">Things I've Built</h2>
          <p className="text-[#8b949e] mt-3 max-w-xl mx-auto">From published ML research to deployed AI web apps.</p>
        </div>

        {/* Featured */}
        <div className="flex items-center gap-2 text-xs text-[#8b949e] uppercase tracking-widest mb-5">
          <Trophy size={12} className="text-[#f778ba]"/>
          Featured Projects
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {PROJECTS_MAIN.map(p => (
            <div key={p.title} className="relative bg-[#0d1117] border border-[#21262d] rounded-2xl p-6 hover:border-[#a371f7]/40 transition-all duration-300 overflow-hidden group">
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${p.badgeColor === 'pink' ? 'bg-gradient-to-br from-pink-500/5 to-purple-500/5' : 'bg-gradient-to-br from-blue-500/5 to-cyan-500/5'}`}></div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{p.icon}</span>
                  <span className={`text-xs px-3 py-1 rounded-full border ${p.badgeColor === 'pink' ? 'bg-[#f778ba]/10 text-[#f778ba] border-[#f778ba]/30' : 'bg-[#58a6ff]/10 text-[#58a6ff] border-[#58a6ff]/30'}`}>{p.badge}</span>
                </div>
                <h3 className="font-bold text-lg mb-1 leading-snug">{p.title}</h3>
                <p className="text-xs text-[#a371f7] font-mono mb-3">{p.subtitle}</p>
                <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Web apps */}
        <div className="flex items-center gap-2 text-xs text-[#8b949e] uppercase tracking-widest mb-5">
          <Code2 size={12} className="text-[#58a6ff]"/>
          Deployed Web Apps
          <span className="text-[#484f58] normal-case tracking-normal font-normal">— click to visit live site</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROJECTS_WEB.map(p => (
            <div key={p.title} className="bg-[#0d1117] border border-[#21262d] rounded-2xl p-5 hover:border-[#a371f7]/40 transition-all duration-300 group flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{p.icon}</span>
                <div className="flex items-center gap-2">
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="text-[#484f58] hover:text-[#8b949e] transition-colors" title="GitHub">
                    <Github size={12}/>
                  </a>
                  <a href={p.link} target="_blank" rel="noopener noreferrer"
                    className="text-[#484f58] group-hover:text-[#a371f7] transition-colors" title="Live site">
                    <ExternalLink size={12}/>
                  </a>
                </div>
              </div>
              <h3 className="font-semibold text-sm mb-2">{p.title}</h3>
              <p className="text-[#8b949e] text-xs leading-relaxed mb-3 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-1">
                {p.tags.map(t => <span key={t} className="tag text-[10px] px-2 py-0.5">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// SKILLS
// ============================================================
function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0a0f1a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="tag mb-3 inline-block">Toolkit</span>
          <h2 className="text-4xl font-bold mt-2">Skills & Technologies</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map(s => (
            <div key={s.category} className="bg-[#0d1117] border border-[#21262d] rounded-2xl p-6 hover:border-[#a371f7]/30 transition-all duration-300">
              <div className="flex items-center gap-2 mb-4 text-[#a371f7]">
                {s.icon}
                <span className="font-semibold text-sm text-white">{s.category}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map(i => (
                  <span key={i} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-xs px-3 py-1 rounded-full">{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// CERTIFICATIONS
// ============================================================
function Certifications() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-[#8b949e] uppercase tracking-widest mb-6">
          <Award size={12} className="text-[#f778ba]"/>
          Certifications
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTS.map(c => (
            <div key={c.name} className="bg-[#0d1117] border border-[#21262d] rounded-2xl p-5 hover:border-[#f778ba]/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-[#f778ba]/10 border border-[#f778ba]/20 flex items-center justify-center mb-3">
                <Award size={14} className="text-[#f778ba]"/>
              </div>
              <p className="text-sm font-semibold text-[#e6edf3] mb-1 leading-snug">{c.name}</p>
              <p className="text-xs text-[#8b949e] mb-1">{c.org}</p>
              <p className="text-xs text-[#484f58] font-mono">{c.date}{c.id ? ` · ${c.id}` : ''}</p>
            </div>
          ))}
        </div>

        {/* Hackathons */}
        <div className="flex items-center gap-2 text-xs text-[#8b949e] uppercase tracking-widest mt-12 mb-6">
          <Trophy size={12} className="text-[#58a6ff]"/>
          Hackathons & Events
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HACKATHONS.map(h => (
            <div key={h.name} className="bg-[#0d1117] border border-[#21262d] rounded-2xl p-5 hover:border-[#58a6ff]/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-semibold text-[#e6edf3]">{h.name}</p>
                <span className="text-xs text-[#484f58] font-mono whitespace-nowrap ml-2">{h.date}</span>
              </div>
              <p className="text-xs text-[#58a6ff] mb-1">{h.desc}</p>
              <p className="text-xs text-[#8b949e]">{h.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// EXPERIENCE
// ============================================================
function Experience() {
  const items = [
    {
      dot: "from-[#a371f7] to-[#f778ba]",
      hover: "hover:border-[#a371f7]/30",
      title: "Web Development Intern",
      sub: "Cognifyz Technologies",
      subColor: "text-[#a371f7]",
      date: "Jun – Jul 2025 · Remote",
      body: "Delivered web development assignments across the full project lifecycle. Demonstrated strong technical execution, attention to detail, and proactive problem-solving throughout the internship."
    },
    {
      dot: "from-[#58a6ff] to-[#a371f7]",
      hover: "hover:border-[#58a6ff]/30",
      title: "B.Tech — Computer Science & Engineering",
      sub: "SRM Institute of Science and Technology · Kattankulathur",
      subColor: "text-[#58a6ff]",
      date: "2023 – 2027",
      body: "Specialization: Cloud Computing · CGPA: 7.6/10",
      tags: ["C", "C++", "Python", "Java", "DSA", "DBMS", "OS", "IoT"]
    },
    {
      dot: "from-[#f778ba] to-[#ff9a3c]",
      hover: "hover:border-[#f778ba]/30",
      title: "Research Publication — ICAFT 2025",
      sub: "International Conference on Advanced Frontiers of Technology",
      subColor: "text-[#f778ba]",
      date: "Dec 2025",
      body: "Co-authored a smart-city ML framework using a custom hybrid XatBoost algorithm achieving 85.6% traffic prediction accuracy across Chennai's urban road network."
    },
  ]
  return (
    <section id="experience" className="py-24 px-6 bg-[#0a0f1a]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="tag mb-3 inline-block">Journey</span>
          <h2 className="text-4xl font-bold mt-2">Experience & Education</h2>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-[#a371f7] via-[#f778ba] to-[#58a6ff] opacity-20"></div>
          <div className="space-y-6 pl-14">
            {items.map((item, i) => (
              <div key={i} className="relative">
                <div className={`absolute -left-9 top-5 w-4 h-4 rounded-full bg-gradient-to-br ${item.dot}`}></div>
                <div className={`bg-[#0d1117] border border-[#21262d] rounded-2xl p-6 ${item.hover} transition-all duration-300`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-base">{item.title}</h3>
                      <p className={`text-sm font-medium ${item.subColor}`}>{item.sub}</p>
                    </div>
                    <span className="text-xs text-[#8b949e] font-mono flex items-center gap-1 whitespace-nowrap">
                      <Calendar size={11}/>{item.date}
                    </span>
                  </div>
                  <p className="text-[#8b949e] text-sm leading-relaxed">{item.body}</p>
                  {item.tags && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.tags.map(t => <span key={t} className="tag tag-blue text-[10px]">{t}</span>)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// CONTACT
// ============================================================
function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <span className="tag mb-3 inline-block">Say Hi</span>
        <h2 className="text-4xl font-bold mt-2 mb-4">Let's Work Together</h2>
        <p className="text-[#8b949e] mb-10 leading-relaxed max-w-lg mx-auto">
          I'm open to internships and full-time opportunities. Whether you have a project in mind, want to collaborate, or just want to connect — my inbox is always open.
        </p>
        <a href="mailto:nm1485@srmist.edu.in"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#a371f7] to-[#f778ba] text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-purple-500/20 mb-10">
          <Mail size={16}/> nm1485@srmist.edu.in
        </a>
        <div className="flex items-center justify-center gap-6 mt-2">
          <a href="https://github.com/nehamichael05" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#8b949e] hover:text-white transition-colors">
            <Github size={15}/> GitHub
          </a>
          <a href="https://www.linkedin.com/in/neha-michael-62b478286/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#8b949e] hover:text-white transition-colors">
            <Linkedin size={15}/> LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// AI CHAT
// ============================================================
function AiChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm Neha's AI assistant 👋 Ask me anything about her skills, projects, or background!" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setLoading(true)
    try {
      const history = messages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text }))
      history.push({ role: 'user', content: userMsg })
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 1000, system: ABOUT_CONTEXT, messages: history })
      })
      const data = await res.json()
      const reply = data.content?.[0]?.text || "I'm not sure about that — feel free to email Neha directly!"
      setMessages(prev => [...prev, { role: 'assistant', text: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: "Something went wrong. Please try again!" }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && (
        <div className="chat-window">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#21262d] bg-[#0d1117]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#a371f7] to-[#f778ba] flex items-center justify-center text-[10px] font-bold text-white">NM</div>
              <div>
                <p className="text-xs font-semibold">Neha's AI Assistant</p>
                <p className="text-[10px] text-[#8b949e]">Ask me anything about Neha</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-[#8b949e] hover:text-white transition-colors"><X size={15}/></button>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-gradient-to-br from-[#a371f7] to-[#f778ba] text-white rounded-br-sm'
                    : 'bg-[#161b22] border border-[#21262d] text-[#c9d1d9] rounded-bl-sm'
                }`}>{m.text}</div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#161b22] border border-[#21262d] px-3 py-2.5 rounded-2xl rounded-bl-sm">
                  <Loader2 size={12} className="animate-spin text-[#a371f7]"/>
                </div>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>
          <div className="flex items-center gap-2 px-3 py-3 border-t border-[#21262d]">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask about Neha..."
              className="flex-1 bg-[#161b22] border border-[#30363d] rounded-full px-4 py-2 text-xs text-[#e6edf3] placeholder-[#484f58] focus:outline-none focus:border-[#a371f7]/50"/>
            <button onClick={send} disabled={loading || !input.trim()}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-[#a371f7] to-[#f778ba] flex items-center justify-center disabled:opacity-40 hover:opacity-90 transition-all">
              <Send size={12} className="text-white"/>
            </button>
          </div>
        </div>
      )}
      <div className="chat-bubble">
        <button onClick={() => setOpen(!open)}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#a371f7] to-[#f778ba] flex items-center justify-center shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 transition-transform pulse-glow">
          {open ? <X size={20} className="text-white"/> : <MessageCircle size={20} className="text-white"/>}
        </button>
        {!open && <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-[#080c14]"></div>}
      </div>
    </>
  )
}

// ============================================================
// APP
// ============================================================
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar/>
      <Hero/>
      <Projects/>
      <Skills/>
      <Certifications/>
      <Experience/>
      <Contact/>
      <footer className="py-8 text-center text-xs text-[#484f58] border-t border-[#21262d]">
        <p>Neha Michael · Built with React + Vite + Tailwind · {new Date().getFullYear()}</p>
      </footer>
      <AiChat/>
    </div>
  )
}
