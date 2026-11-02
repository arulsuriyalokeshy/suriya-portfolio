import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github, ExternalLink, Search, Filter, Cpu, Shield, Code2, Coffee, Terminal,
  Bug, Network, Activity, FileSearch, Zap,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";
import { PROFILE } from "@/lib/profile";

type Category = "All" | "Algorithms" | "AI & Agents" | "Security" | "Python" | "Full Stack";

const PROJECTS: {
  title: string; desc: string; tags: string[]; categories: Category[];
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; accent: string;
  github?: string; demo?: string;
}[] = [
  {
    title: "DSA Visualizer – Interactive Algorithm Learning Platform",
    desc: "An interactive web-based platform that visualizes sorting, searching algorithms, data structures, and tree traversals through step-by-step animations. Features include code tracing, variable monitoring, performance counters, adjustable animation speed, and optional AI-powered code analysis.",
    tags: ["React", "TypeScript", "Algorithms", "DSA", "Data Structures", "AI Code Analysis", "Tailwind CSS"],
    categories: ["Algorithms", "Full Stack", "AI & Agents"],
    icon: Code2, accent: "from-neon-cyan via-neon-blue to-neon-purple",
    github: `${PROFILE.github}?tab=repositories`,
  },
  {
    title: "Python Port Scanner – Network Security Analysis Tool",
    desc: "Developed a multithreaded TCP port scanner using Python to identify open ports, detect common services, analyze service banners, and inspect SSL/TLS details. Built a web interface with configurable scan parameters and support for exporting results in TXT, JSON, and CSV formats.",
    tags: ["Python", "Multithreading", "TCP Sockets", "Network Security", "SSL/TLS", "Web Interface"],
    categories: ["Security", "Python"],
    icon: Terminal, accent: "from-neon-blue to-neon-cyan",
    github: `${PROFILE.github}?tab=repositories`,
  },
  {
    title: "Powered Autonomous SOC – Multi-Agent Threat Detection & Incident Response Platform",
    desc: "Developing an AI-powered Security Operations Center using multi-agent AI to analyze real endpoint logs, detect anomalies, correlate security alerts, and enrich threats with MITRE ATT&CK, CVE, and IOC intelligence. Building an interactive SIEM dashboard with explainable threat analysis, incident investigation, and analyst-approved response recommendations using Python, React, and AI-driven workflows.",
    tags: ["Python", "React", "Multi-Agent AI", "SIEM", "Threat Detection", "MITRE ATT&CK", "Incident Response"],
    categories: ["Security", "AI & Agents", "Python", "Full Stack"],
    icon: Shield, accent: "from-neon-purple via-neon-blue to-neon-cyan",
    github: `${PROFILE.github}?tab=repositories`,
  },
];

const CATS: Category[] = ["All", "Algorithms", "AI & Agents", "Security", "Python", "Full Stack"];

export function Projects() {
  const [cat, setCat] = useState<Category>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const okCat = cat === "All" || p.categories.includes(cat);
      const okQ = q.trim() === "" ||
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()));
      return okCat && okQ;
    });
  }, [cat, q]);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="./projects" title="Featured Projects" desc="Interactive platforms, security tooling, and AI-driven systems." />

        <div className="mt-10 flex flex-col items-stretch gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  cat === c
                    ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                    : "border-border bg-white/5 text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative flex items-center md:w-72">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects…"
              aria-label="Search projects"
              className="w-full rounded-lg border border-border bg-white/5 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/30"
            />
          </label>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="glass hover-glow group relative flex flex-col overflow-hidden rounded-2xl"
              >
                <div className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${p.accent}`}>
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <p.icon className="relative h-16 w-16 text-background/90" strokeWidth={1.5} />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold transition group-hover:text-neon-cyan">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md border border-border bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    {p.github && (
                      <a
                        href={p.github}
                        target={p.github.startsWith("http") ? "_blank" : undefined}
                        rel={p.github.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white/5 px-3 py-1.5 text-xs font-medium transition hover:border-neon-cyan/50 hover:text-neon-cyan"
                      >
                        <Github className="h-3.5 w-3.5" /> Source Code
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target={p.demo.startsWith("http") ? "_blank" : undefined}
                        rel={p.demo.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted-foreground">No projects match your filters.</p>
        )}
      </div>
    </section>
  );
}
