import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, Trophy, Flame, CheckCircle2 } from "lucide-react";
import { SectionHead, fadeUp } from "./Core";
import { PROFILE } from "@/lib/profile";

/* ============ CERTIFICATIONS ============ */
const CERTS = [
  {
    name: "Google Cloud Career Launchpad",
    issuer: "Google Cloud",
    date: "2024",
    status: "Earned",
  },
  {
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    date: "2025",
    status: "Earned",
  },
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
    date: "2026",
    status: "Earned",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Credentials"
          title="Certifications"
          desc="Verified cloud infrastructure and cybersecurity credentials."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.05 }}
              className="surface-interactive flex flex-col justify-between p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-surface-subtle text-primary">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    {c.status}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold leading-snug text-foreground">
                  {c.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Calendar className="h-3.5 w-3.5" /> {c.date}
                </span>
                <span className="font-medium text-foreground">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ LEETCODE ============ */
const LC = {
  total: 150,
  easy: 70,
  medium: 50,
  hard: 30,
  streak: 50,
  acceptance: 68,
};

const RECENT = [
  { name: "Trapping Rain Water", diff: "Hard" },
  { name: "LRU Cache", diff: "Medium" },
  { name: "Two Sum", diff: "Easy" },
  { name: "Median of Two Sorted Arrays", diff: "Hard" },
];

function diffBadge(d: string) {
  if (d === "Easy") {
    return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
  }
  if (d === "Medium") {
    return "bg-amber-500/10 text-amber-700 dark:text-amber-400";
  }
  return "bg-rose-500/10 text-rose-700 dark:text-rose-400";
}

const HEATMAP = Array.from({ length: 7 * 20 }, (_, i) => {
  const seed = ((i * 9301 + 49297) % 233280) / 233280;
  return seed < 0.35 ? 0 : seed < 0.6 ? 1 : seed < 0.85 ? 2 : 3;
});

export function LeetCode() {
  const pct = (n: number) => (n / LC.total) * 100;

  return (
    <section id="leetcode" className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Problem Solving"
          title="LeetCode Progress"
          desc="Consistent practice across arrays, trees, graphs, and dynamic programming."
          action={
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition hover:border-border-strong hover:bg-muted"
            >
              @{PROFILE.leetcodeUsername} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Solved breakdown */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="surface-card p-6"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Problems Solved
            </p>
            <p className="mt-2 font-display text-4xl font-bold tabular-nums text-foreground">
              {LC.total}+
            </p>

            <div className="mt-6 space-y-3.5">
              {[
                { label: "Easy", n: LC.easy, color: "bg-emerald-600 dark:bg-emerald-500" },
                { label: "Medium", n: LC.medium, color: "bg-amber-500" },
                { label: "Hard", n: LC.hard, color: "bg-rose-500" },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-foreground">{r.label}</span>
                    <span className="font-mono tabular-nums text-muted-foreground">{r.n}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct(r.n)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                      className={`h-full rounded-full ${r.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-md border border-border bg-surface-subtle p-3">
                <Flame className="mx-auto h-4 w-4 text-amber-500" />
                <p className="mt-1 font-display text-base font-bold tabular-nums text-foreground">
                  {LC.streak} Days
                </p>
                <p className="text-[11px] text-muted-foreground">Max Streak</p>
              </div>
              <div className="rounded-md border border-border bg-surface-subtle p-3">
                <Trophy className="mx-auto h-4 w-4 text-primary" />
                <p className="mt-1 font-display text-base font-bold tabular-nums text-foreground">
                  {LC.acceptance}%
                </p>
                <p className="text-[11px] text-muted-foreground">Acceptance</p>
              </div>
            </div>
          </motion.div>

          {/* Activity + Notable Problems */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.06 }}
            className="surface-card p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Practice Cadence — 20 Weeks
              </p>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <span>Less</span>
                {[0, 1, 2, 3].map((v) => (
                  <span
                    key={v}
                    className={`h-2.5 w-2.5 rounded-[2px] ${
                      v === 0
                        ? "bg-muted"
                        : v === 1
                          ? "bg-emerald-200 dark:bg-emerald-900"
                          : v === 2
                            ? "bg-emerald-400 dark:bg-emerald-700"
                            : "bg-emerald-600 dark:bg-emerald-500"
                    }`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto pb-1">
              <div className="grid w-max grid-flow-col grid-rows-7 gap-1 sm:w-full">
                {HEATMAP.map((v, i) => (
                  <span
                    key={i}
                    className={`h-3 w-3 rounded-[2px] ${
                      v === 0
                        ? "bg-muted"
                        : v === 1
                          ? "bg-emerald-200 dark:bg-emerald-900"
                          : v === 2
                            ? "bg-emerald-400 dark:bg-emerald-700"
                            : "bg-emerald-600 dark:bg-emerald-500"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Notable Problems Solved
              </p>
              <ul className="divide-y divide-border">
                {RECENT.map((r) => (
                  <li key={r.name} className="flex items-center justify-between py-2.5">
                    <span className="truncate text-sm font-medium text-foreground">{r.name}</span>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-medium ${diffBadge(r.diff)}`}
                    >
                      {r.diff}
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
