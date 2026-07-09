import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap, Shield, Bug, Terminal, Search, Coffee,
  Code2, Lock, Network, Wrench, Globe, Cpu,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";

/* ================= ABOUT ================= */
const TIMELINE = [
  { icon: GraduationCap, title: "Engineering Student", desc: "Pursuing B.E. in Cybersecurity — building a strong CS foundation." },
  { icon: Shield, title: "Cybersecurity Enthusiast", desc: "Deep-diving into offensive & defensive security domains." },
  { icon: Bug, title: "Ethical Hacking Learner", desc: "Practicing on TryHackMe, HackTheBox and CTF platforms." },
  { icon: Terminal, title: "Security Operations", desc: "Learning SIEM, threat detection, and incident response." },
  { icon: Search, title: "Digital Forensics", desc: "Exploring memory, disk, and network forensic techniques." },
  { icon: Coffee, title: "Java & DSA", desc: "Solving problems daily — Java is my primary language." },
];

const STATS = [
  { label: "Projects Completed", value: 24 },
  { label: "LeetCode Problems", value: 320 },
  { label: "Certifications", value: 8 },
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
                Securing the digital frontier, one bit at a time.
              </h3>
              <p className="mt-4 text-muted-foreground">
                I'm a cybersecurity engineering student passionate about building resilient systems and
                understanding how they break. My interests span from SOC operations and threat hunting
                to reverse engineering, digital forensics, and secure software development.
              </p>
              <p className="mt-3 text-muted-foreground">
                When I'm not analyzing packets or writing Java, you'll find me on CTF platforms,
                open-source repos, or writing about what I learn.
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
const SKILL_GROUPS = [
  {
    icon: Code2, title: "Programming",
    items: [
      { name: "Java", level: 90 },
      { name: "Python", level: 80 },
      { name: "C", level: 75 },
    ],
  },
  {
    icon: Lock, title: "Cybersecurity",
    items: [
      { name: "OWASP Top 10", level: 88 },
      { name: "VAPT", level: 82 },
      { name: "SIEM", level: 75 },
      { name: "SOC Operations", level: 78 },
      { name: "Linux", level: 88 },
      { name: "Digital Forensics", level: 72 },
    ],
  },
  {
    icon: Network, title: "Networking",
    items: [
      { name: "TCP/IP", level: 85 },
      { name: "DNS", level: 82 },
      { name: "HTTP/S", level: 88 },
      { name: "Routing", level: 75 },
      { name: "Switching", level: 72 },
    ],
  },
  {
    icon: Wrench, title: "Tools",
    items: [
      { name: "Burp Suite", level: 85 },
      { name: "Wireshark", level: 82 },
      { name: "Nmap", level: 88 },
      { name: "Metasploit", level: 75 },
      { name: "Git", level: 90 },
      { name: "Docker", level: 72 },
      { name: "Kali Linux", level: 85 },
    ],
  },
  {
    icon: Globe, title: "Web",
    items: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "React", level: 78 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="capabilities" title="Skills & Stack" desc="The languages, tools, and disciplines I work with." />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, gi) => (
            <motion.div
              key={g.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: gi * 0.06 }}
              className="glass hover-glow group rounded-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 text-neon-cyan">
                  <g.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {g.items.map((s) => (
                  <li key={s.name} title={`${s.name} — ${s.level}%`}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground/90">{s.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{s.level}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
