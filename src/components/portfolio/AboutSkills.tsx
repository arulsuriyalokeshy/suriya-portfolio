import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap, Terminal, Coffee, Code2, Globe, Cpu,
  Server, Database, Layers,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";

/* ================= ABOUT ================= */
const TIMELINE = [
  { icon: GraduationCap, title: "Engineering Student", desc: "Building strong foundations in CS, software engineering, and systems." },
  { icon: Coffee, title: "Java & Backend Engineering", desc: "Architecting backend applications with Java, Spring Boot, and robust APIs." },
  { icon: Code2, title: "Data Structures & Algorithms", desc: "Practicing problem-solving daily on LeetCode with 50+ day streak." },
  { icon: Layers, title: "System Design & LLD", desc: "Applying OOP, SOLID principles, design patterns, and clean architecture." },
  { icon: Globe, title: "Full-Stack Development", desc: "Building responsive, modern applications with React, Next.js, and APIs." },
  { icon: Terminal, title: "Developer Tools", desc: "Containerizing with Docker, automating with Git, and utilizing Linux CLI." },
];

const STATS = [
  { label: "Projects Completed", value: 3 },
  { label: "LeetCode Problems", value: 150 },
  { label: "Certifications", value: 3 },
  { label: "GitHub Repositories", value: 42 },
];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.floor(p * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n}+</span>;
}

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="whoami" title="About Me" desc="A journey through code, security, and endless curiosity." />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-transparent" />
            <ul className="space-y-6">
              {TIMELINE.map((t, i) => (
                <motion.li
                  key={t.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.05 }}
                  className="relative pl-16"
                >
                  <span className="absolute left-0 top-1 grid h-12 w-12 place-items-center rounded-xl border border-neon-cyan/30 bg-background/70 text-neon-cyan shadow-[0_0_20px_rgba(0,229,255,0.15)]">
                    <t.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Bio + stats */}
          <div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="glass rounded-2xl p-8">
              <h3 className="font-display text-2xl font-bold">
                Engineering reliable systems & solving complex problems.
              </h3>
              <p className="mt-4 text-muted-foreground">
                I build scalable software applications, solve complex algorithmic problems, and explore
                software engineering through full-stack development, system design, and Low-Level Design (LLD).
              </p>
              <p className="mt-3 text-muted-foreground">
                I focus on writing clean, efficient code and designing reliable, maintainable systems to solve real-world problems.
                Whether architecting backend services in Java, crafting responsive full-stack interfaces, or analyzing DSA patterns,
                I thrive on turning complex challenges into robust solutions.
              </p>
            </motion.div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08 }}
                  className="glass hover-glow rounded-xl p-5"
                >
                  <p className="font-display text-3xl font-bold gradient-text">
                    <Counter value={s.value} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= SKILLS ================= */
const SKILL_GROUPS: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  badge?: string;
  items?: { name: string; note?: string }[];
  skills?: string[];
}[] = [
  {
    icon: Code2,
    title: "Programming Languages",
    badge: "Core",
    items: [
      { name: "Java", note: "Primary Language" },
      { name: "Python", note: "Proficient" },
      { name: "C", note: "Working Knowledge" },
      { name: "JavaScript", note: "Proficient" },
    ],
  },
  {
    icon: Cpu,
    title: "Data Structures & Algorithms",
    badge: "Problem Solving",
    skills: [
      "Arrays and Strings",
      "Hashing",
      "Two Pointers and Sliding Window",
      "Binary Search",
      "Linked Lists",
      "Stacks and Queues",
      "Trees and Graphs",
      "Recursion and Backtracking",
      "Dynamic Programming",
      "Time and Space Complexity Analysis",
    ],
  },
  {
    icon: Server,
    title: "Backend Development",
    badge: "Java & APIs",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "RESTful API Development",
      "Authentication and Authorization",
      "JWT",
      "CRUD Operations",
    ],
  },
  {
    icon: Globe,
    title: "Frontend Development",
    badge: "Modern Web",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Next.js",
      "Responsive Web Design",
      "REST API Integration",
      "Component-Based Architecture",
    ],
  },
  {
    icon: Database,
    title: "Databases",
    badge: "Storage & SQL",
    skills: [
      "MySQL",
      "SQL",
      "Database Design",
      "Schema Relationships",
      "Query Optimization Basics",
    ],
  },
  {
    icon: Layers,
    title: "System Design & Software Engineering",
    badge: "Architecture & LLD",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Low-Level Design (LLD)",
      "SOLID Principles",
      "Design Patterns",
      "Software Development Life Cycle (SDLC)",
      "API Design",
      "Database Modeling",
      "Basic High-Level Design (HLD)",
      "Scalability and Maintainability Fundamentals",
    ],
  },
  {
    icon: Terminal,
    title: "Developer Tools",
    badge: "DevOps & CLI",
    skills: [
      "Git and GitHub",
      "VS Code",
      "Postman",
      "Maven",
      "Docker",
      "Linux Command Line",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          eyebrow="capabilities"
          title="Skills & Tech Stack"
          desc="Languages, algorithms, full-stack frameworks, databases, and system design principles I work with."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, gi) => (
            <motion.div
              key={g.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: gi * 0.05 }}
              className={`glass hover-glow group flex flex-col justify-between rounded-2xl p-6 ${
                g.title.includes("System Design") ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 text-neon-cyan shadow-[0_0_15px_rgba(0,229,255,0.15)]">
                      <g.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-base font-semibold sm:text-lg">{g.title}</h3>
                  </div>
                  {g.badge && (
                    <span className="rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-neon-cyan">
                      {g.badge}
                    </span>
                  )}
                </div>

                {g.items ? (
                  <ul className="mt-5 space-y-2.5">
                    {g.items.map((s) => (
                      <li
                        key={s.name}
                        className="flex items-center justify-between rounded-lg border border-border/50 bg-white/5 px-3 py-2 text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan" />
                          <span className="font-medium text-foreground">{s.name}</span>
                        </div>
                        {s.note && (
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              s.note.includes("Primary")
                                ? "border border-neon-cyan/40 bg-neon-cyan/15 text-neon-cyan shadow-[0_0_10px_rgba(0,229,255,0.2)]"
                                : "border border-border/50 bg-white/5 text-muted-foreground"
                            }`}
                          >
                            {s.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.skills?.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-white/5 px-2.5 py-1 text-xs text-foreground/90 transition hover:border-neon-cyan/40 hover:bg-neon-cyan/10 hover:text-neon-cyan"
                      >
                        <span className="h-1 w-1 rounded-full bg-neon-cyan/70" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
