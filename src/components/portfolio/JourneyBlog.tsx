import { motion } from "framer-motion";
import {
  Github, Users, Star, GitFork, GitCommit, Book,
  GraduationCap, Briefcase, Award, Code2, Trophy,
  BookOpen, ExternalLink, ArrowRight, Rocket,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";

/* =============== GITHUB =============== */
const GH_STATS = [
  { label: "Repositories", value: 42, icon: Book },
  { label: "Followers", value: 128, icon: Users },
  { label: "Stars Earned", value: 214, icon: Star },
  { label: "Total Commits", value: 1240, icon: GitCommit },
];

const LANGS = [
  { name: "Java", pct: 38, color: "bg-orange-400" },
  { name: "Python", pct: 26, color: "bg-neon-cyan" },
  { name: "TypeScript", pct: 18, color: "bg-neon-blue" },
  { name: "C", pct: 10, color: "bg-neon-purple" },
  { name: "Shell", pct: 8, color: "bg-emerald-400" },
];

const PINNED = [
  { name: "siem-log-analyzer", desc: "AI-driven SIEM log correlation engine.", lang: "Python", stars: 84, forks: 12 },
  { name: "owasp-scanner", desc: "Modular OWASP Top 10 vulnerability scanner.", lang: "Python", stars: 62, forks: 9 },
  { name: "net-monitor", desc: "Real-time network monitoring dashboard.", lang: "Java", stars: 47, forks: 6 },
  { name: "dsa-java", desc: "Daily DSA solutions in Java with notes.", lang: "Java", stars: 21, forks: 4 },
];

export function GitHubSection() {
  return (
    <section id="github" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="git log" title="GitHub Activity" desc="Where I ship, break, and rebuild." />

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {GH_STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.05 }}
              className="glass hover-glow rounded-xl p-5"
            >
              <s.icon className="h-5 w-5 text-neon-cyan" />
              <p className="mt-3 font-display text-3xl font-bold">{s.value.toLocaleString()}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Language chart */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="glass rounded-2xl p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Top Languages</p>
            <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-white/5">
              {LANGS.map((l) => (
                <motion.span
                  key={l.name}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className={`h-full ${l.color}`}
                />
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {LANGS.map((l) => (
                <li key={l.name} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${l.color}`} />
                  <span>{l.name}</span>
                  <span className="ml-auto font-mono text-xs text-muted-foreground">{l.pct}%</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Contribution graph</p>
              <div className="mt-3 grid grid-flow-col grid-rows-7 gap-1">
                {Array.from({ length: 7 * 24 }).map((_, i) => {
                  const seed = (i * 2654435761) % 1000 / 1000;
                  const v = seed < 0.35 ? 0 : seed < 0.65 ? 1 : seed < 0.88 ? 2 : 3;
                  return (
                    <span
                      key={i}
                      className={`h-2.5 w-2.5 rounded-sm ${
                        v === 0 ? "bg-white/5"
                        : v === 1 ? "bg-neon-purple/25"
                        : v === 2 ? "bg-neon-purple/60"
                        : "bg-neon-purple shadow-[0_0_6px_rgba(139,92,246,0.6)]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Pinned repos */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PINNED.map((r, i) => (
              <motion.a
                key={r.name}
                href="#"
                initial="hidden" whileInView="show" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.06 }}
                className="glass hover-glow block rounded-2xl p-5"
              >
                <div className="flex items-center gap-2">
                  <Book className="h-4 w-4 text-neon-cyan" />
                  <span className="font-semibold text-neon-cyan">{r.name}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <span className={`h-2 w-2 rounded-full ${r.lang === "Java" ? "bg-orange-400" : "bg-neon-cyan"}`} />
                    {r.lang}
                  </span>
                  <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" /> {r.stars}</span>
                  <span className="inline-flex items-center gap-1"><GitFork className="h-3 w-3" /> {r.forks}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="https://github.com" className="inline-flex items-center gap-2 rounded-lg border border-border bg-white/5 px-5 py-3 text-sm font-medium transition hover:border-neon-cyan/50 hover:text-neon-cyan">
            <Github className="h-4 w-4" /> View full profile <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =============== EXPERIENCE =============== */
const EXP = [
  { type: "Education", icon: GraduationCap, title: "B.E. Cybersecurity Engineering", org: "Your University", date: "2023 — Present", desc: "Core CS, network security, cryptography, and secure software design." },
  { type: "Internship", icon: Briefcase, title: "Cybersecurity Intern", org: "Security Firm", date: "2025", desc: "Assisted SOC team with triage, log analysis, and phishing investigations." },
  { type: "Training", icon: BookOpen, title: "Ethical Hacking Bootcamp", org: "EC-Council", date: "2024", desc: "Hands-on labs across recon, exploitation, and post-exploitation." },
  { type: "Hackathon", icon: Trophy, title: "National CyberSec Hackathon — Finalist", org: "TechFest", date: "2024", desc: "Built a real-time phishing URL detector; ranked in top 10." },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="journey" title="Experience & Journey" />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-transparent md:left-1/2" />
          <ul className="space-y-8">
            {EXP.map((e, i) => {
              const right = i % 2 === 1;
              return (
                <motion.li
                  key={e.title}
                  initial="hidden" whileInView="show" viewport={{ once: true }}
                  variants={fadeUp} transition={{ delay: i * 0.06 }}
                  className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-8 ${right ? "md:[&>div]:col-start-2" : ""}`}
                >
                  <span className="absolute left-0 top-2 grid h-8 w-8 place-items-center rounded-full border border-neon-cyan/40 bg-background text-neon-cyan shadow-[0_0_15px_rgba(0,229,255,0.3)] md:left-1/2 md:-translate-x-1/2">
                    <e.icon className="h-4 w-4" />
                  </span>
                  <div className={`glass hover-glow rounded-2xl p-5 ${right ? "" : "md:text-right"}`}>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan">{e.type} · {e.date}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold">{e.title}</h3>
                    <p className="text-sm text-muted-foreground">{e.org}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{e.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* =============== ACHIEVEMENTS =============== */
const ACHIEVEMENTS = [
  { icon: Trophy, title: "School Second Rank", desc: "Ranked 2nd overall in academic performance in senior year." },
  { icon: Award, title: "Cybersecurity Projects", desc: "Shipped 6+ security projects across offensive and defensive domains." },
  { icon: Code2, title: "DSA Journey", desc: "320+ problems on LeetCode with 42-day streak." },
  { icon: Github, title: "Open Source Contributions", desc: "Merged PRs across security tooling and educational repos." },
  { icon: Rocket, title: "Problem Solving", desc: "Hackathon finalist and CTF top-100 finisher." },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="wins" title="Achievements" />
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.title}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.06 }}
              className="glass hover-glow group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 blur-2xl" />
              <a.icon className="relative h-8 w-8 text-neon-cyan" />
              <h3 className="relative mt-4 font-display text-lg font-semibold">{a.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============== BLOG =============== */
const POSTS = [
  { title: "Threat Hunting with Sigma Rules", tags: ["Cybersecurity", "SIEM"], date: "Jul 2026", gradient: "from-neon-cyan to-neon-blue" },
  { title: "Java Concurrency: A Practical Guide", tags: ["Java"], date: "Jun 2026", gradient: "from-orange-400 to-neon-purple" },
  { title: "Linux Hardening Checklist for 2026", tags: ["Linux"], date: "May 2026", gradient: "from-neon-purple to-neon-cyan" },
  { title: "DNS Deep Dive for Blue Teamers", tags: ["Networking"], date: "Apr 2026", gradient: "from-neon-blue to-neon-purple" },
  { title: "Memory Forensics with Volatility 3", tags: ["Digital Forensics"], date: "Mar 2026", gradient: "from-rose-400 to-neon-purple" },
  { title: "Using AI to Triage Security Alerts", tags: ["AI", "Cybersecurity"], date: "Feb 2026", gradient: "from-neon-cyan to-emerald-400" },
];

export function Blog() {
  return (
    <section id="blog" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="writing" title="Latest Posts" desc="Notes from the security trenches and code lab." />
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.05 }}
              className="glass hover-glow group overflow-hidden rounded-2xl"
            >
              <div className={`relative h-40 bg-gradient-to-br ${p.gradient}`}>
                <div className="absolute inset-0 grid-bg opacity-30" />
                <BookOpen className="absolute bottom-4 right-4 h-8 w-8 text-background/70" />
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground">{p.date}</p>
                <h3 className="mt-1 font-display text-lg font-semibold transition group-hover:text-neon-cyan">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md border border-border bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-neon-cyan hover:underline">
                  Read more <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
