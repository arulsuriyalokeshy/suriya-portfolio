import { motion } from "framer-motion";
import {
  Github,
  Users,
  Book,
  GraduationCap,
  Briefcase,
  Award,
  Code2,
  Trophy,
  ArrowUpRight,
  Rocket,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";
import { PROFILE } from "@/lib/profile";

/* =============== GITHUB =============== */
const GH_STATS = [
  { label: "Public Repositories", value: 234, icon: Book },
  { label: "Following", value: 1, icon: Users },
  { label: "Primary Language", value: "Java", icon: Code2 },
];

const LANGS = [
  { name: "Java", pct: 38, color: "bg-orange-500" },
  { name: "Python", pct: 26, color: "bg-blue-600 dark:bg-blue-500" },
  { name: "TypeScript", pct: 18, color: "bg-sky-500" },
  { name: "C", pct: 10, color: "bg-slate-500" },
  { name: "Shell", pct: 8, color: "bg-emerald-600 dark:bg-emerald-500" },
];

const PINNED = [
  {
    name: "DO-KIT",
    desc: "Event-driven document intelligence microservices platform built with Java 21, Spring Boot, Kafka, and React.",
    lang: "Java",
    url: "https://github.com/arulsuriyalokeshy/DO-KIT",
  },
  {
    name: "LLD-PREPARATIONS",
    desc: "Low-Level Design patterns and object-oriented system preparation material in Java.",
    lang: "Java",
    url: `${PROFILE.github}/LLD-PREPARATIONS`,
  },
  {
    name: "suriya-portfolio",
    desc: "Personal engineering portfolio built with React, TypeScript, and TanStack Start.",
    lang: "TypeScript",
    url: `${PROFILE.github}/suriya-portfolio`,
  },
  {
    name: "javascript-projects",
    desc: "Collection of JavaScript web applications and algorithmic exercises.",
    lang: "JavaScript",
    url: `${PROFILE.github}/javascript-projects`,
  },
];

function langDotColor(lang: string) {
  if (lang === "Java") return "bg-orange-500";
  if (lang === "JavaScript") return "bg-amber-400";
  return "bg-blue-600 dark:bg-blue-400";
}

export function GitHubSection() {
  return (
    <section id="github" className="border-b border-border bg-surface-subtle/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Open Source"
          title="GitHub Activity"
          desc="Public repositories spanning Java backend services, algorithms, and full-stack tooling."
          action={
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition hover:border-border-strong hover:bg-muted"
            >
              <Github className="h-3.5 w-3.5" />@{PROFILE.githubUsername}
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {GH_STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.04 }}
              className="surface-card p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
                <s.icon className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-foreground">
                {typeof s.value === "number" ? s.value.toLocaleString() : s.value}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.45fr]">
          {/* Language breakdown */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="surface-card p-6"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Language Distribution
            </p>
            <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
              {LANGS.map((l) => (
                <motion.span
                  key={l.name}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className={`h-full ${l.color}`}
                />
              ))}
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {LANGS.map((l) => (
                <li key={l.name} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${l.color}`} />
                  <span className="font-medium text-foreground">{l.name}</span>
                  <span className="ml-auto font-mono text-xs tabular-nums text-muted-foreground">
                    {l.pct}%
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-border pt-5">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Commit Cadence
              </p>
              <div className="mt-3 overflow-x-auto pb-1">
                <div className="grid w-max grid-flow-col grid-rows-7 gap-1 sm:w-full">
                  {Array.from({ length: 7 * 24 }).map((_, i) => {
                    const seed = ((i * 2654435761) % 1000) / 1000;
                    const v = seed < 0.35 ? 0 : seed < 0.65 ? 1 : seed < 0.88 ? 2 : 3;
                    return (
                      <span
                        key={i}
                        className={`h-2.5 w-2.5 rounded-[2px] ${
                          v === 0
                            ? "bg-muted"
                            : v === 1
                              ? "bg-blue-200 dark:bg-blue-950"
                              : v === 2
                                ? "bg-blue-400 dark:bg-blue-700"
                                : "bg-primary"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Pinned repositories */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PINNED.map((r, i) => (
              <motion.a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.05 }}
                className="surface-interactive group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Book className="h-4 w-4 text-primary" />
                      <span className="font-display text-sm font-semibold text-foreground group-hover:text-primary">
                        {r.name}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {r.desc}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className={`h-2 w-2 rounded-full ${langDotColor(r.lang)}`} />
                  <span className="font-mono text-[11px]">{r.lang}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============== EXPERIENCE =============== */
const EXP: {
  type: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  org: string;
  date: string;
  desc?: string;
  tech?: string[];
  bullets?: string[];
}[] = [
  {
    type: "Education",
    icon: GraduationCap,
    title: "B.E. Cybersecurity Engineering",
    org: "Saveetha Engineering College, Chennai",
    date: "2023 — Present",
    desc: "Building a strong foundation in computer science, programming, data structures and algorithms, database systems, and software engineering, with an interest in scalable application development and secure software design.",
  },
  {
    type: "Internship",
    icon: Briefcase,
    title: "Web Developer Intern",
    org: "Connect Infosystems",
    date: "2024",
    tech: ["HTML", "CSS", "JavaScript", "Java"],
    bullets: [
      "Developed and styled web pages using HTML and CSS, gaining practical experience in frontend development and responsive web design.",
      "Worked with JavaScript to implement web functionality and improve user interactions while debugging and refining application behavior.",
      "Collaborated on assigned development tasks and gained exposure to version control and software development practices.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Background"
          title="Experience & Education"
          desc="Academic engineering foundation and hands-on industry internship."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXP.map((e, i) => (
            <motion.article
              key={e.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.06 }}
              className="surface-card flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-md bg-accent px-2.5 py-1 font-mono text-[11px] font-medium text-accent-foreground">
                    <e.icon className="h-3.5 w-3.5" />
                    {e.type}
                  </span>
                  <span className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                    {e.date}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{e.title}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{e.org}</p>

                {e.desc && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
                )}

                {e.bullets && (
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                    {e.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {e.tech && (
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {e.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-foreground/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============== ACHIEVEMENTS =============== */
const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: "School Second Rank",
    desc: "Ranked 2nd overall in academic performance in senior year.",
  },
  {
    icon: Award,
    title: "Microservices & Security Systems",
    desc: "Built event-driven Java microservices, interactive learning platforms, network tools, and AI-driven security systems.",
  },
  {
    icon: Code2,
    title: "DSA Consistency",
    desc: "150+ problems solved on LeetCode with consistent daily practice.",
  },
  {
    icon: Github,
    title: "Active on GitHub",
    desc: "234+ public repositories covering Java, Python, algorithms, and web development.",
  },
  {
    icon: Rocket,
    title: "Cloud & Security Certified",
    desc: "Google Cloud, Google Cybersecurity, and AWS Academy certified with a focus on software engineering.",
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-b border-border bg-surface-subtle/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Highlights"
          title="Achievements & Milestones"
          desc="Academic recognition, engineering output, and continuous technical growth."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.05 }}
              className="surface-card p-6"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-subtle text-primary">
                <a.icon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                {a.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
