import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { PROFILE } from "@/lib/profile";

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

/* =========================================================
   SCROLL PROGRESS BAR
   ========================================================= */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-primary"
      aria-hidden
    />
  );
}

/* =========================================================
   THEME TOGGLE
   ========================================================= */
function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition hover:border-border-strong hover:text-foreground"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

/* =========================================================
   NAVBAR
   ========================================================= */
const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Credentials" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground font-display text-xs font-bold tracking-tight text-background">
            SP
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-foreground">
            {PROFILE.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3.5 py-2 text-xs font-semibold text-background transition hover:opacity-90"
          >
            Get in Touch <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-6 py-4">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* =========================================================
   HERO
   ========================================================= */
const PROFILE_SUMMARY = [
  { label: "Focus", value: "Backend Systems, Microservices & Full-Stack" },
  { label: "Primary Stack", value: "Java 21 · Spring Boot · Python · React · TypeScript" },
  { label: "Education", value: "B.E. Cybersecurity Engineering (2023–Present)" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-border bg-background pb-20 pt-28 sm:pb-24 sm:pt-36"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {PROFILE.tagline}
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {PROFILE.name}
          </h1>

          <p className="mt-3 font-display text-lg font-medium text-primary sm:text-xl">
            Software Development Engineer · Java &amp; Full-Stack Systems
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-90"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-border-strong hover:bg-muted"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <Mail className="h-4 w-4" /> Contact
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-border pt-6">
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
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-border-strong hover:text-foreground"
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Engineering Overview Dossier */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="surface-card overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-5 py-3.5">
            <span className="font-mono text-xs font-medium text-foreground">
              Engineering Overview
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {PROFILE.location}
            </span>
          </div>

          <div className="divide-y divide-border px-5">
            {PROFILE_SUMMARY.map((item) => (
              <div key={item.label} className="py-4">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">{item.value}</p>
              </div>
            ))}

            <div className="py-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Recent Project
              </p>
              <a
                href="#projects"
                className="group mt-1.5 flex items-center justify-between rounded-md border border-border bg-surface-subtle px-3.5 py-2.5 transition hover:border-primary/40"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary">
                    DOKit — Document Intelligence Platform
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Java 21 · Spring Boot Microservices · Kafka · React
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-surface-subtle/60 text-center">
            {[
              { value: "234+", label: "GitHub Repos" },
              { value: "150+", label: "LeetCode" },
              { value: "3", label: "Certifications" },
            ].map((stat) => (
              <div key={stat.label} className="px-3 py-3.5">
                <p className="font-display text-lg font-bold tabular-nums text-foreground">
                  {stat.value}
                </p>
                <p className="text-[11px] text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION HEADING
   ========================================================= */
export function SectionHead({
  eyebrow,
  title,
  desc,
  action,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  action?: React.ReactNode;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        {desc && (
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {desc}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
