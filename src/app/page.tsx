"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Globe,
  ExternalLink,
  Code2,
  Sparkles,
  Map,
  Languages,
  FileJson,
  Cpu,
  Zap,
} from "lucide-react";

const expertise = [
  {
    title: "AI Orchestration",
    skills: [
      "LangChain / LangGraph",
      "Multi-Agent Systems",
      "RAG Optimization",
      "Vector Databases",
      "LLM Fine-Tuning",
      "Prompt Engineering",
    ],
    icon: <Cpu className="w-5 h-5 text-blue-400" />,
  },
  {
    title: "Full-Stack Systems",
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Distributed Systems",
      "Turso",
      "Supabase",
      "Redis",
      "Capacitor JS",
    ],
    icon: <Globe className="w-5 h-5 text-emerald-400" />,
  },
  {
    title: "AI Product UX",
    skills: [
      "LLM Streaming Interfaces",
      "Framer Motion",
      "Data Visualization",
      "Interactive Maps",
      "Mobile Optimization",
      "Responsive Design",
    ],
    icon: <Sparkles className="w-5 h-5 text-purple-400" />,
  },
];

const projects = [
  {
    title: "TravelPlan.Pro",
    tagline: "AI-Powered Travel Planning with Interactive Maps",
    description:
      "A comprehensive travel platform leveraging LLMs to generate personalized, day-by-day itineraries. Features real-time location extraction, interactive Google Maps integration, iOS and Google Calendar sync, and cross-platform mobile support.",
    tech: [
      "Next.js",
      "React",
      "Supabase",
      "Redis",
      "Tailwind CSS",
      "Google Maps API",
      "Capacitor JS mobile versions",
      "Openrouter LLM API",
    ],
    icon: <Map className="w-6 h-6 text-blue-400" />,
    stats: "Dynamic Travel Plans • Interactive Maps • Multi-Platform Support",
    link: "https://github.com/dd52/travelplan.pro", // Private project, can be changed to demo if available
    image: "/tpp.png",
  },
  {
    title: "Multi Lingo Verse",
    tagline: "Secure Multi-Engine Translation Platform",
    description:
      "High-performance translation tool with intelligent routing between DeepL and Google Translate. Includes advanced multi-script transliteration and natural voice synthesis via ElevenLabs.",
    tech: [
      "Vite",
      "Node.js/Express",
      "DeepL API",
      "ElevenLabs API",
      "Google Translate API",
      "Redis",
    ],
    icon: <Languages className="w-6 h-6 text-purple-400" />,
    stats:
      "30+ Languages • Voice Synthesis • Multi-Script Support • Parallel API Calls",
    link: "https://github.com/dd52/multi-lingo-verse",
    image: "/mlv.png",
  },
  {
    title: "Factum",
    tagline:
      "Legal document processing with AI-driven RAG enhanced document intelligence system",
    description:
      "Enterprise-grade document processing engine using LangChain and multiple LLM providers. Features automated OCR, PII anonymization, and complex workflow orchestration for legal/financial/tax documents.",
    tech: [
      "Next.js",
      "Turso",
      "Redis",
      "Mistral Integration",
      "Legal API integrations",
    ],
    icon: <FileJson className="w-6 h-6 text-emerald-400" />,
    stats:
      "Multi-Agent Systems • OCR Integration • PII Anonymization • Document Workflows • Legal/Financial/HR Document Processing",
    link: "https://github.com/dd52/factum",
    image: "/fac1.png",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-100 selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl -z-10" />

        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-blue-400 font-medium mb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" /> Available for new opportunities
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Daniel Dropuljic <br />
              <span className="text-zinc-500 text-4xl md:text-6xl">
                Specializing in AI Orchestration
              </span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Building robust, AI-powered applications that bridge the gap
              between complex large language models and intuitive user
              experiences. Experienced in multi-agent orchestration and
              high-performance distributed systems.
            </p>

            <div className="flex items-center justify-center gap-4">
              <a
                href="https://github.com/dd52"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-zinc-100 text-zinc-900 px-6 py-3 rounded-full font-medium hover:bg-zinc-200 transition-colors"
              >
                <Github className="w-5 h-5" /> Github
              </a>
              <a
                href="https://www.linkedin.com/in/daniel-dropuljic-5932848b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-zinc-900 text-zinc-100 border border-zinc-800 px-6 py-3 rounded-full font-medium hover:bg-zinc-800 transition-colors"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-y border-zinc-900/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-zinc-800/50">{item.icon}</div>
                <h3 className="text-xl font-bold">{item.title}</h3>
              </div>
              <ul className="space-y-3">
                {item.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-zinc-400 text-sm"
                  >
                    <Zap className="w-3 h-3 text-blue-500/50" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:bg-zinc-900/80 transition-all"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    {project.icon}
                    <h3 className="text-2xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-blue-400 font-medium mb-4">
                    {project.tagline}
                  </p>
                  <p className="text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-zinc-800 text-zinc-300 text-sm rounded-full border border-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-zinc-800">
                    <span className="text-sm text-zinc-500 flex items-center gap-2 font-mono">
                      <Cpu className="w-4 h-4" /> {project.stats}
                    </span>
                    {project.link && project.link !== "#" ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-white flex items-center gap-2 transition-colors"
                      >
                        View Repository (Private){" "}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <button className="text-zinc-400 hover:text-white flex items-center gap-2 transition-colors opacity-50 cursor-not-allowed">
                        Private Repository <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Visual Placeholder or Image */}
                <div className="md:w-1/3 bg-zinc-800/50 rounded-2xl flex items-center justify-center border border-zinc-700/50 min-h-[200px] overflow-hidden relative">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <Code2 className="w-12 h-12 text-zinc-700" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 text-center border-t border-zinc-900">
        <p className="text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Daniel Dropuljic. Built with Next.js
          & Framer Motion.
        </p>
      </footer>
    </main>
  );
}
