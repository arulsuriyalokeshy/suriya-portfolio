import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github, Linkedin, Mail, MapPin, Download, Send, CheckCircle2,
  ArrowUp, Shield, Terminal, Code2,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";
import { PROFILE } from "@/lib/profile";

/* ============ CONTACT ============ */
type FormState = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Name is required";
  else if (f.name.length > 80) e.name = "Keep it under 80 characters";
  if (!f.email.trim()) e.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email";
  if (!f.subject.trim()) e.subject = "Subject is required";
  else if (f.subject.length > 120) e.subject = "Keep it under 120 characters";
  if (!f.message.trim()) e.message = "Message is required";
  else if (f.message.length > 2000) e.message = "Keep it under 2000 characters";
  return e;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eObj = validate(form);
    setErrors(eObj);
    if (Object.keys(eObj).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }
  };

  const FIELDS: { key: keyof FormState; label: string; type?: string; textarea?: boolean }[] = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email", type: "email" },
    { key: "subject", label: "Subject" },
    { key: "message", label: "Message", textarea: true },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="./contact --open" title="Let's Connect" desc="Have a project, opportunity, or just want to say hi? Drop a message." />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Info */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="glass rounded-2xl p-8">
            <h3 className="font-display text-xl font-semibold">Reach out</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              I usually respond within 24 hours. For time-sensitive matters, email is fastest.
            </p>

            <ul className="mt-6 space-y-4 text-sm">
              {[
                { Icon: Mail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
                { Icon: MapPin, label: PROFILE.location, href: null },
                { Icon: Github, label: `github.com/${PROFILE.githubUsername}`, href: PROFILE.github },
                { Icon: Linkedin, label: `linkedin.com/in/${PROFILE.linkedinUsername}`, href: PROFILE.linkedin },
                { Icon: Code2, label: `leetcode.com/u/${PROFILE.leetcodeUsername}`, href: PROFILE.leetcode },
              ].map(({ Icon, label, href }) => {
                const inner = (
                  <>
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-neon-cyan">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="truncate">{label}</span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-3 transition hover:text-neon-cyan"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 text-muted-foreground">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_25px_rgba(0,229,255,0.3)]"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            className="glass rounded-2xl p-8"
            noValidate
          >
            <div className="grid grid-cols-1 gap-5">
              {FIELDS.map((f) => (
                <div key={f.key} className="min-w-0">
                  <label htmlFor={f.key} className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {f.label}
                  </label>
                  {f.textarea ? (
                    <textarea
                      id={f.key}
                      value={form[f.key]}
                      onChange={update(f.key)}
                      rows={5}
                      maxLength={2000}
                      aria-invalid={!!errors[f.key]}
                      className={`w-full resize-none rounded-lg border bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                        errors[f.key] ? "border-destructive focus:ring-destructive/40" : "border-border focus:border-neon-cyan/50 focus:ring-neon-cyan/30"
                      }`}
                      placeholder="Tell me about your project or idea…"
                    />
                  ) : (
                    <input
                      id={f.key}
                      type={f.type ?? "text"}
                      value={form[f.key]}
                      onChange={update(f.key)}
                      maxLength={f.key === "email" ? 255 : f.key === "subject" ? 120 : 80}
                      aria-invalid={!!errors[f.key]}
                      className={`w-full rounded-lg border bg-white/5 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                        errors[f.key] ? "border-destructive focus:ring-destructive/40" : "border-border focus:border-neon-cyan/50 focus:ring-neon-cyan/30"
                      }`}
                      placeholder={f.label}
                    />
                  )}
                  <AnimatePresence>
                    {errors[f.key] && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1 text-xs text-destructive"
                      >
                        {errors[f.key]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_rgba(139,92,246,0.35)] transition hover:shadow-[0_0_40px_rgba(0,229,255,0.5)]"
            >
              {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message sent!</>) : (<>Send Message <Send className="h-4 w-4" /></>)}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
export function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative mt-16 border-t border-border/40 bg-gradient-to-b from-transparent to-black/40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-14 md:grid-cols-3">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple text-primary-foreground">
              <Shield className="h-5 w-5" />
            </span>
            <span className="gradient-text">suriya.sec</span>
          </a>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Building secure systems and exploring the edges of digital security.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-neon-cyan">
            <Terminal className="h-3.5 w-3.5" /> stay curious. stay secure.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Quick Links</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {["Home", "About", "Skills", "Projects", "Certifications", "LeetCode", "GitHub", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-muted-foreground transition hover:text-neon-cyan">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Social</p>
          <div className="mt-4 flex gap-3">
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
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {year} Suriya Prakash. Crafted with security in mind.</p>
          <p className="font-mono">v1.0.0 · secured</p>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            href="#home"
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple text-primary-foreground shadow-[0_0_25px_rgba(0,229,255,0.4)] transition hover:shadow-[0_0_35px_rgba(139,92,246,0.6)]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
}

/* ============ LOADING SCREEN ============ */
export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-background"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple"
            >
              <Shield className="h-8 w-8 text-background" />
            </motion.div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">
              initializing secure session…
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
