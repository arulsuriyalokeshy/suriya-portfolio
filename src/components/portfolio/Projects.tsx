import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  Search,
  ArrowUpRight,
  Layers,
  Shield,
  Code2,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import { SectionHead } from "./Core";
import { PROFILE } from "@/lib/profile";

type Category =
  "All" | "Java & Backend" | "Full Stack" | "Security" | "AI & Agents" | "Python" | "Algorithms";

type Project = {
  id: string;
  title: string;
  domain: string;
  period?: string;
  featured?: boolean;
  desc: string;
  highlights: { label: string; detail: string }[];
  tags: string[];
  categories: Category[];
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  github?: string;
  demo?: string;
};

const PROJECTS: Project[] = [
  {
    id: "dokit",
    title: "DOKit – Document Intelligence Platform",
    domain: "Microservices · Java & React",
    period: "Recent Project",
    featured: true,
    desc: "Event-driven microservices platform for automated PDF, DOCX, and TXT ingestion, text extraction, NLP readability and keyword analytics, and A4 PDF report generation — engineered to run both locally without Docker and in full distributed container mode.",
    highlights: [
      {
        label: "6 Microservices + Shared Contracts",
        detail:
          "API Gateway (:8080), Auth, File Upload, Metadata & Audit, Processing, and Notification services built on Java 21 and Spring Boot 3.4.",
      },
      {
        label: "Dual-Mode Infrastructure",
        detail:
          "Runs standalone with H2, local storage, and @Async REST dispatch, or via Docker Compose with PostgreSQL 16, Apache Kafka, Redis 7, and MinIO S3.",
      },
      {
        label: "Extraction, Security & Testing",
        detail:
          "Apache Tika & PDFBox extraction, JWT refresh/blacklist, 120 req/min rate limiting, 3x retry pipeline, and JUnit 5 + Mockito test coverage.",
      },
    ],
    tags: [
      "Java 21",
      "Spring Boot 3.4",
      "Spring Cloud Gateway",
      "Apache Kafka",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "Docker",
      "React",
      "TypeScript",
      "Apache Tika",
      "PDFBox",
    ],
    categories: ["Java & Backend", "Full Stack", "Security"],
    icon: Layers,
    github: "https://github.com/arulsuriyalokeshy/DO-KIT",
  },
  {
    id: "autonomous-soc",
    title: "AI-Powered Autonomous SOC – Multi-Agent Threat Detection & Incident Response",
    domain: "Security Operations · Multi-Agent AI",
    desc: "Developing an AI-powered Security Operations Center using multi-agent workflows to analyze real endpoint logs, detect anomalies, correlate security alerts, and enrich threats with MITRE ATT&CK, CVE, and IOC intelligence.",
    highlights: [
      {
        label: "Threat Intelligence Correlation",
        detail: "Enriches endpoint alerts with MITRE ATT&CK tactics, CVEs, and IOC context.",
      },
      {
        label: "Interactive SIEM Dashboard",
        detail:
          "Provides explainable incident investigation and analyst-approved response recommendations.",
      },
    ],
    tags: [
      "Python",
      "React",
      "Multi-Agent AI",
      "SIEM",
      "Threat Detection",
      "MITRE ATT&CK",
      "Incident Response",
    ],
    categories: ["Security", "AI & Agents", "Python", "Full Stack"],
    icon: Shield,
    github: PROFILE.github,
  },
  {
    id: "dsa-visualizer",
    title: "DSA Visualizer – Interactive Algorithm Learning Platform",
    domain: "Algorithms · Interactive Web App",
    desc: "An interactive web platform that visualizes sorting, searching algorithms, data structures, and tree traversals through step-by-step animations with code tracing, variable monitoring, and performance counters.",
    highlights: [
      {
        label: "Live Execution Controls",
        detail:
          "Adjustable animation speed, step-by-step tracing, and real-time variable inspection.",
      },
      {
        label: "AI Code Analysis",
        detail: "Optional AI-assisted complexity and code analysis alongside visual walkthroughs.",
      },
    ],
    tags: [
      "React",
      "TypeScript",
      "Algorithms",
      "DSA",
      "Data Structures",
      "AI Code Analysis",
      "Tailwind CSS",
    ],
    categories: ["Algorithms", "Full Stack", "AI & Agents"],
    icon: Code2,
    github: PROFILE.github,
  },
  {
    id: "port-scanner",
    title: "Python Port Scanner – Network Security Analysis Tool",
    domain: "Network Security · Python Tooling",
    desc: "Developed a multithreaded TCP port scanner in Python to identify open ports, detect common services, analyze service banners, and inspect SSL/TLS details with configurable scans through a web interface.",
    highlights: [
      {
        label: "Concurrent Inspection",
        detail: "Multithreaded TCP socket scanning with banner grabbing and SSL/TLS inspection.",
      },
      {
        label: "Structured Exports",
        detail: "Web interface supporting configurable scan ranges and TXT, JSON, and CSV exports.",
      },
    ],
    tags: [
      "Python",
      "Multithreading",
      "TCP Sockets",
      "Network Security",
      "SSL/TLS",
      "Web Interface",
    ],
    categories: ["Security", "Python"],
    icon: Terminal,
    github: PROFILE.github,
  },
];

const CATS: Category[] = [
  "All",
  "Java & Backend",
  "Full Stack",
  "Security",
  "AI & Agents",
  "Python",
  "Algorithms",
];

export function Projects() {
  const [cat, setCat] = useState<Category>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const okCat = cat === "All" || p.categories.includes(cat);
      const okQ =
        term === "" ||
        p.title.toLowerCase().includes(term) ||
        p.desc.toLowerCase().includes(term) ||
        p.tags.some((t) => t.toLowerCase().includes(term));
      return okCat && okQ;
    });
  }, [cat, q]);

  const featuredProjects = filtered.filter((p) => p.featured);
  const regularProjects = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Selected Work"
          title="Projects & Architecture"
          desc="Production-minded microservices, security tooling, and full-stack software systems."
        />

        {/* Filter & search controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                  cat === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="relative flex items-center lg:w-72">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filter by name or stack..."
              aria-label="Filter projects"
              className="w-full rounded-md border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
        </div>

        {/* Featured spotlight */}
        <AnimatePresence mode="popLayout">
          {featuredProjects.map((p) => (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="surface-interactive mt-8 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1 font-mono text-[11px] font-medium text-accent-foreground">
                        <p.icon className="h-3.5 w-3.5" />
                        {p.domain}
                      </span>
                      {p.period && (
                        <span className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                          {p.period}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {p.desc}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-foreground/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-xs font-semibold text-background transition hover:opacity-90"
                      >
                        <Github className="h-3.5 w-3.5" />
                        View Repository
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <span className="font-mono text-xs text-muted-foreground">
                      github.com/arulsuriyalokeshy/DO-KIT
                    </span>
                  </div>
                </div>

                <div className="border-t border-border bg-surface-subtle/70 p-6 sm:p-8 lg:border-l lg:border-t-0">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Architecture &amp; Implementation
                  </p>
                  <ul className="mt-4 space-y-4">
                    {p.highlights.map((h) => (
                      <li key={h.label} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">{h.label}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {h.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {/* Remaining projects grid */}
        {regularProjects.length > 0 && (
          <div
            className={`mt-6 grid grid-cols-1 gap-6 ${
              regularProjects.length === 1
                ? "md:grid-cols-1"
                : regularProjects.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {regularProjects.map((p, i) => (
                <motion.article
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="surface-interactive flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                        <p.icon className="h-3.5 w-3.5 text-primary" />
                        {p.domain}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>

                    <ul className="mt-4 space-y-2 border-t border-border pt-4">
                      {p.highlights.map((h) => (
                        <li key={h.label} className="text-xs leading-relaxed text-muted-foreground">
                          <span className="font-semibold text-foreground">{h.label}: </span>
                          {h.detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-border-strong hover:bg-muted"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Source Code
                          <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                        </a>
                      )}
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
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
        )}

        {filtered.length === 0 && (
          <div className="surface-card mt-8 p-10 text-center">
            <p className="text-sm text-muted-foreground">
              No projects match your current filter or search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setCat("All");
                setQ("");
              }}
              className="mt-3 text-xs font-semibold text-primary hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
