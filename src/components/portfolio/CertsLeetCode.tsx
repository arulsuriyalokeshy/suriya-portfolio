import { motion } from "framer-motion";
import {
  Award, Calendar, ExternalLink, Trophy, Flame, TrendingUp,
  CheckCircle2, Clock,
} from "lucide-react";
import { SectionHead, fadeUp } from "./Core";
import { PROFILE } from "@/lib/profile";

/* ============ CERTIFICATIONS ============ */
const CERTS = [
  { name: "Google Cloud Career Launchpad", issuer: "Google Cloud", date: "2024", status: "Earned" },
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google", date: "2025", status: "Earned" },
  { name: "AWS Academy Graduate - Cloud Foundations", issuer: "AWS Academy", date: "2026", status: "Earned" },
];

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="credentials" title="Certifications" desc="Verified skills and continuous learning milestones." />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTS.map((c, i) => {
            const earned = c.status === "Earned";
            return (
              <motion.div
                key={c.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.06 }}
                className="glass hover-glow relative overflow-hidden rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl ${
                    earned
                      ? "bg-gradient-to-br from-neon-cyan/30 to-neon-purple/30 text-neon-cyan shadow-[0_0_20px_rgba(0,229,255,0.3)]"
                      : "bg-white/5 text-muted-foreground"
                  }`}>
                    <Award className="h-6 w-6" />
                  </span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    earned ? "border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan" : "border border-border bg-white/5 text-muted-foreground"
                  }`}>
                    {earned ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                    {c.status}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold leading-snug">{c.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" /> {c.date}
                  </span>
                  {earned && (
                    <a
                      href={PROFILE.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neon-cyan hover:underline"
                    >
                      Credential <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ LEETCODE ============ */
const LC = {
  total: 150, easy: 70, medium: 50, hard: 30,
  streak: 50, acceptance: 68,
};

const RECENT = [
  { name: "Trapping Rain Water", diff: "Hard", when: "2h ago" },
  { name: "LRU Cache", diff: "Medium", when: "1d ago" },
  { name: "Two Sum", diff: "Easy", when: "2d ago" },
  { name: "Median of Two Sorted Arrays", diff: "Hard", when: "3d ago" },
];

function diffColor(d: string) {
  return d === "Easy" ? "text-emerald-400" : d === "Medium" ? "text-amber-400" : "text-rose-400";
}

// pseudo heatmap
const HEATMAP = Array.from({ length: 7 * 20 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280 / 233280;
  const v = seed < 0.35 ? 0 : seed < 0.6 ? 1 : seed < 0.85 ? 2 : 3;
  return v;
});

export function LeetCode() {
  const pct = (n: number) => (n / LC.total) * 100;
  return (
    <section id="leetcode" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">// dsa.grind</p>
            <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
              <span className="gradient-text">LeetCode Dashboard</span>
            </h2>
            <p className="mt-2 text-muted-foreground">Daily practice, tracked and honest.</p>
          </div>
          <a
            href={PROFILE.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-2 text-sm font-medium text-neon-cyan transition hover:bg-neon-cyan/20 shadow-[0_0_15px_rgba(0,229,255,0.2)]"
          >
            @{PROFILE.leetcodeUsername} <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Solved breakdown */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="glass rounded-2xl p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Problems Solved</p>
            <p className="mt-2 font-display text-5xl font-bold gradient-text">{LC.total}+</p>
            <div className="mt-6 space-y-3">
              {[
                { label: "Easy", n: LC.easy, color: "bg-emerald-400" },
                { label: "Medium", n: LC.medium, color: "bg-amber-400" },
                { label: "Hard", n: LC.hard, color: "bg-rose-400" },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between text-sm">
                    <span>{r.label}</span>
                    <span className="font-mono text-muted-foreground">{r.n}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct(r.n)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                      className={`h-full ${r.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-lg border border-border bg-white/5 p-3">
                <Flame className="mx-auto h-4 w-4 text-amber-400" />
                <p className="mt-1 font-display text-lg font-bold">{LC.streak} Days</p>
                <p className="text-[10px] text-muted-foreground">Current Streak</p>
              </div>
              <div className="rounded-lg border border-border bg-white/5 p-3">
                <Trophy className="mx-auto h-4 w-4 text-neon-cyan" />
                <p className="mt-1 font-display text-lg font-bold">{LC.acceptance}%</p>
                <p className="text-[10px] text-muted-foreground">Accepted</p>
              </div>
            </div>
          </motion.div>

          {/* Heatmap */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Activity — last 20 weeks</p>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <span>Less</span>
                {[0, 1, 2, 3].map((v) => (
                  <span key={v} className={`h-2.5 w-2.5 rounded-sm ${
                    v === 0 ? "bg-white/5" : v === 1 ? "bg-neon-cyan/25" : v === 2 ? "bg-neon-cyan/60" : "bg-neon-cyan"
                  }`} />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="mt-4 grid grid-flow-col grid-rows-7 gap-1">
              {HEATMAP.map((v, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: (i % 20) * 0.01 }}
                  className={`h-3 w-3 rounded-sm ${
                    v === 0 ? "bg-white/5" : v === 1 ? "bg-neon-cyan/25" : v === 2 ? "bg-neon-cyan/60" : "bg-neon-cyan shadow-[0_0_6px_rgba(0,229,255,0.6)]"
                  }`}
                />
              ))}
            </div>

            <div className="mt-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Recent Submissions</p>
              <ul className="divide-y divide-border/40">
                {RECENT.map((r) => (
                  <li key={r.name} className="flex items-center justify-between py-2.5">
                    <span className="truncate text-sm">{r.name}</span>
                    <span className="flex shrink-0 items-center gap-3 text-xs">
                      <span className={`font-medium ${diffColor(r.diff)}`}>{r.diff}</span>
                      <span className="text-muted-foreground">{r.when}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
