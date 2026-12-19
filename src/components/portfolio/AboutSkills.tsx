import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  Terminal,
  Coffee,
  Code2,
  Globe,
  Cpu,
  Server,
  Database,
  Layers,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";
import { PROFILE } from "@/lib/profile";

/* ================= ABOUT ================= */
const TIMELINE = [
  {
    icon: GraduationCap,
    title: "Engineering Student",
    desc: "Building strong foundations in computer science, software engineering, and systems.",
  },
  {
    icon: Coffee,
    title: "Java & Backend Engineering",
    desc: "Architecting backend applications and microservices with Java, Spring Boot, and REST APIs.",
  },
  {
    icon: Code2,
    title: "Data Structures & Algorithms",
    desc: "Practicing problem-solving daily on LeetCode with a 50+ day streak.",
  },
  {
    icon: Layers,
    title: "System Design & LLD",
    desc: "Applying OOP, SOLID principles, design patterns, and maintainable architecture.",
  },
  {
    icon: Globe,
    title: "Full-Stack Development",
    desc: "Building responsive, modern web applications with React, Next.js, TypeScript, and APIs.",
  },
  {
    icon: Terminal,
    title: "Developer Tools & Infrastructure",
    desc: "Containerizing with Docker, event streaming with Kafka, and working in Linux CLI environments.",
  },
];

const STATS = [
  { label: "Projects Completed", value: 4 },
  { label: "LeetCode Problems", value: 150 },
  { label: "Certifications", value: 3 },
  { label: "GitHub Repositories", value: 234 },
];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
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

  return (
    <span ref={ref} className="tabular-nums">
      {n}+
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="border-b border-border bg-surface-subtle/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="About"
          title="Engineering Background"
          desc="Focused on clean architecture, backend reliability, and practical software delivery."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr]">
          {/* Bio + Stats */}
          <div className="flex flex-col justify-between gap-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="surface-card p-7"
            >
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                Engineering reliable systems &amp; solving complex problems.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {PROFILE.bio}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                Whether architecting Java microservices, crafting responsive React interfaces, or
                analyzing algorithmic patterns, I focus on turning complex requirements into
                maintainable, well-tested software.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.05 }}
                  className="surface-card p-5"
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-foreground">
                    <Counter value={s.value} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Core focus areas */}
          <div className="surface-card p-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Core Engineering Areas
            </p>
            <ul className="mt-6 space-y-5">
              {TIMELINE.map((t, i) => (
                <motion.li
                  key={t.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-surface-subtle text-primary">
                    <t.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold text-foreground sm:text-base">
                      {t.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {t.desc}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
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
      { name: "JavaScript / TypeScript", note: "Proficient" },
      { name: "C", note: "Working Knowledge" },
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
      "Java 21",
      "Spring Boot",
      "Spring Cloud Gateway",
      "Spring MVC",
      "Spring Security",
      "Microservices Architecture",
      "Apache Kafka",
      "RESTful API Development",
      "JWT Authentication & Authorization",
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
      "TypeScript",
      "React.js",
      "Next.js",
      "Responsive Web Design",
      "REST API Integration",
      "Component-Based Architecture",
    ],
  },
  {
    icon: Database,
    title: "Databases & Caching",
    badge: "Storage & SQL",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQL",
      "Redis",
      "MinIO / Object Storage",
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
      "Event-Driven Architecture",
      "Software Development Life Cycle (SDLC)",
      "API Design",
      "Database Modeling",
      "Basic High-Level Design (HLD)",
      "Scalability and Maintainability Fundamentals",
    ],
  },
  {
    icon: Terminal,
    title: "Developer Tools & Testing",
    badge: "DevOps & CLI",
    skills: [
      "Git and GitHub",
      "Docker & Docker Compose",
      "Maven",
      "JUnit 5 & Mockito",
      "Postman",
      "VS Code",
      "Linux Command Line",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-b border-border bg-surface-subtle/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Technical Skills"
          title="Skills & Technology Stack"
          desc="Languages, algorithms, backend frameworks, databases, and engineering principles I work with."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, gi) => (
            <motion.div
              key={g.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ delay: gi * 0.04 }}
              className={`surface-card flex flex-col justify-between p-6 ${
                g.title.includes("System Design") ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-subtle text-primary">
                      <g.icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {g.title}
                    </h3>
                  </div>
                  {g.badge && (
                    <span className="rounded-md bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                      {g.badge}
                    </span>
                  )}
                </div>

                {g.items ? (
                  <ul className="mt-5 space-y-2">
                    {g.items.map((s) => (
                      <li
                        key={s.name}
                        className="flex items-center justify-between rounded-md border border-border bg-surface-subtle/60 px-3 py-2 text-sm"
                      >
                        <span className="font-medium text-foreground">{s.name}</span>
                        {s.note && (
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                              s.note.includes("Primary")
                                ? "bg-accent text-accent-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {s.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {g.skills?.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-md border border-border bg-surface-subtle/70 px-2.5 py-1 text-xs text-foreground/85"
                      >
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
