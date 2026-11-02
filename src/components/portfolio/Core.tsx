import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Shield, Terminal, Github, Linkedin, Mail, MapPin, Download,
  ArrowRight, Code2, Lock, Bug, Network, Eye, Cpu, Server,
  ExternalLink, Star, GitFork, Award, Calendar, TrendingUp,
  Flame, Trophy, BookOpen, Briefcase, GraduationCap, ChevronUp,
  Search, Menu, X, Sparkles, Zap, Wifi, HardDrive, Fingerprint,
} from "lucide-react";
import { PROFILE } from "@/lib/profile";

/* ---------- Utility: reveal on scroll ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

/* =========================================================
   SCROLL PROGRESS BAR
   ========================================================= */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  return (
    <motion.div
      style={{ scaleX: width }}
      className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple"
      aria-hidden
    />
  );
}

/* =========================================================
   ANIMATED BACKGROUND (grid + orbs)
   ========================================================= */
export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 grid-bg opacity-60" />
      <motion.div
        className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-neon-purple/25 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-neon-cyan/20 blur-[140px]"
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-neon-blue/15 blur-[120px]"
        animate={{ x: [0, 20, 0], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* =========================================================
   NAVBAR
   ========================================================= */
const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certs" },
  { href: "#leetcode", label: "LeetCode" },
  { href: "#github", label: "GitHub" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border/40" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="group flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple text-primary-foreground shadow-[0_0_20px_rgba(0,229,255,0.4)]">
            <Shield className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="gradient-text">suriya.sec</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-lg border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-2 text-sm font-medium text-neon-cyan transition hover:bg-neon-cyan/20"
          >
            Hire Me <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          className="rounded-md p-2 lg:hidden"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border/40 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-6 py-4">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* =========================================================
   HERO
   ========================================================= */
const ROLES = [
  "Software Development Engineer",
  "Full Stack Developer",
  "Java Developer",
  "Problem Solver",
  "System Design Enthusiast",
  "Backend Developer",
];

function useTyping(words: string[], speed = 80, pause = 1500) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI((v) => v + 1);
      return;
    }
    const t = setTimeout(() => {
      setText(word.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);
  return text;
}

const FLOAT_ICONS = [Lock, Bug, Network, Terminal, Eye, Cpu, Server, Fingerprint];

export function Hero() {
  const typed = useTyping(ROLES);
  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden pt-28">
      {/* floating security icons */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {FLOAT_ICONS.map((Icon, idx) => {
          const positions = [
            "left-[6%] top-[22%]", "right-[8%] top-[18%]", "left-[12%] bottom-[18%]",
            "right-[14%] bottom-[22%]", "left-[40%] top-[10%]", "right-[38%] bottom-[12%]",
            "left-[22%] top-[55%]", "right-[24%] top-[50%]",
          ];
          return (
            <motion.div
              key={idx}
              className={`absolute ${positions[idx]} text-neon-cyan/25`}
              animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 6 + idx, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }}
            >
              <Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.5} />
            </motion.div>
          );
        })}
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-3 py-1 text-xs font-medium text-neon-cyan">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
            </span>
            Available for internships & collaborations
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="gradient-text animate-gradient-shift">Suriya Prakash</span>
          </h1>

          <div className="mt-4 flex min-h-[2.75rem] items-center gap-2 font-mono text-xl sm:text-2xl">
            <span className="text-neon-purple">&gt;</span>
            <span className="text-foreground/90">{typed}</span>
            <span className="animate-blink text-neon-cyan">▍</span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build scalable software applications, solve complex algorithmic problems, and explore
            software engineering through full-stack development, system design, and Low-Level Design (LLD).
            I focus on writing clean, efficient code and designing reliable, maintainable systems to solve real-world problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_rgba(0,229,255,0.35)] transition hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]">
              View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white/5 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur transition hover:bg-white/10"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-neon-purple/40 bg-neon-purple/10 px-5 py-3 text-sm font-semibold text-neon-purple transition hover:bg-neon-purple/20">
              <Mail className="h-4 w-4" /> Contact
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4 text-muted-foreground">
            {[
              { Icon: Github, href: PROFILE.github, label: "GitHub" },
              { Icon: Linkedin, href: PROFILE.linkedin, label: "LinkedIn" },
              { Icon: Code2, href: PROFILE.leetcode, label: "LeetCode" },
              { Icon: Mail, href: `mailto:${PROFILE.email}`, label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-white/5 transition hover:border-neon-cyan/50 hover:text-neon-cyan"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Portrait / illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-cyan/30 via-neon-blue/20 to-neon-purple/30 blur-3xl animate-pulse-glow" />
          <div className="glass-strong relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl p-8">
            {/* concentric rings */}
            {[0, 1, 2].map((r) => (
              <motion.div
                key={r}
                className="absolute rounded-full border border-neon-cyan/20"
                style={{ inset: `${10 + r * 12}%` }}
                animate={{ rotate: r % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 20 + r * 10, repeat: Infinity, ease: "linear" }}
              >
                <span
                  className="absolute h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                  style={{ top: -4, left: "50%" }}
                />
              </motion.div>
            ))}
            <div className="relative z-10 grid h-32 w-32 place-items-center rounded-2xl bg-gradient-to-br from-neon-purple to-neon-cyan shadow-[0_0_60px_rgba(139,92,246,0.5)]">
              <Code2 className="h-16 w-16 text-background" strokeWidth={2} />
            </div>
            <p className="relative z-10 mt-6 font-mono text-xs text-neon-cyan/80">
              [ STATUS: BUILDING SCALABLE SYSTEMS ]
            </p>
            <div className="relative z-10 mt-2 grid grid-cols-3 gap-2 text-center">
              {["LLD", "DSA", "FULL STACK"].map((t) => (
                <span key={t} className="rounded border border-neon-cyan/30 bg-neon-cyan/5 px-2 py-1 font-mono text-[10px] text-neon-cyan">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION HEADING
   ========================================================= */
function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">// {eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </motion.div>
  );
}
export { SectionHead, fadeUp };
