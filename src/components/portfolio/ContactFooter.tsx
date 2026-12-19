import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  Send,
  CheckCircle2,
  ArrowUp,
  Code2,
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

  const update =
    (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    <section id="contact" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Contact"
          title="Get in Touch"
          desc="Open to software engineering internships, entry-level SDE roles, and project collaborations."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Direct contact details */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="surface-card flex flex-col justify-between p-7"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Direct Channels
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                I typically respond within 24 hours. Email is the fastest way to reach me.
              </p>

              <ul className="mt-6 space-y-3.5 text-sm">
                {[
                  { Icon: Mail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
                  { Icon: MapPin, label: PROFILE.location, href: null },
                  {
                    Icon: Github,
                    label: `github.com/${PROFILE.githubUsername}`,
                    href: PROFILE.github,
                  },
                  {
                    Icon: Linkedin,
                    label: `linkedin.com/in/${PROFILE.linkedinUsername}`,
                    href: PROFILE.linkedin,
                  },
                  {
                    Icon: Code2,
                    label: `leetcode.com/u/${PROFILE.leetcodeUsername}`,
                    href: PROFILE.leetcode,
                  },
                ].map(({ Icon, label, href }) => {
                  const inner = (
                    <>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border bg-surface-subtle text-primary">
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
                          className="flex items-center gap-3 text-foreground transition hover:text-primary"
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
            </div>

            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition hover:opacity-90"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </motion.div>

          {/* Message form */}
          <motion.form
            onSubmit={onSubmit}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="surface-card p-7"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4">
              {FIELDS.map((f) => (
                <div key={f.key} className="min-w-0">
                  <label
                    htmlFor={f.key}
                    className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                  >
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
                      className={`w-full resize-none rounded-md border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                        errors[f.key]
                          ? "border-destructive focus:ring-destructive/30"
                          : "border-input focus:border-primary focus:ring-ring"
                      }`}
                      placeholder="Share details about a role, project, or collaboration..."
                    />
                  ) : (
                    <input
                      id={f.key}
                      type={f.type ?? "text"}
                      value={form[f.key]}
                      onChange={update(f.key)}
                      maxLength={f.key === "email" ? 255 : f.key === "subject" ? 120 : 80}
                      aria-invalid={!!errors[f.key]}
                      className={`w-full rounded-md border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                        errors[f.key]
                          ? "border-destructive focus:ring-destructive/30"
                          : "border-input focus:border-primary focus:ring-ring"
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
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Message recorded — thank you!
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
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
    <footer className="border-t border-border bg-surface-subtle/60">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <a href="#home" className="inline-flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground font-display text-xs font-bold tracking-tight text-background">
              SP
            </span>
            <span className="font-display text-sm font-semibold text-foreground">
              {PROFILE.name}
            </span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Software Development Engineer focused on reliable backend services, microservices, and
            full-stack applications.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Navigation
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {[
              { label: "About", href: "#about" },
              { label: "Projects", href: "#projects" },
              { label: "Experience", href: "#experience" },
              { label: "Skills", href: "#skills" },
              { label: "Credentials", href: "#certifications" },
              { label: "GitHub", href: "#github" },
              { label: "LeetCode", href: "#leetcode" },
              { label: "Contact", href: "#contact" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-muted-foreground transition hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Connect
          </p>
          <div className="mt-3 flex gap-2.5">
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
                className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-muted-foreground transition hover:border-border-strong hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            href="#home"
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-md transition hover:border-border-strong hover:bg-muted"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
}
