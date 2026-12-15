"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { education, experience, skillGroups, skillUsage } from "@/lib/data";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { trackSpotlight } from "@/components/ui/spotlight";

const spanClass = {
  wide: "lg:col-span-2",
  tall: "lg:row-span-2",
  base: "",
} as const;

export function Skills() {
  const [picked, setPicked] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const current = hovered ?? picked;
  const used = current ? skillUsage[current] ?? [] : [];

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealHeading
            id="skills-title"
            text="The toolkit, and where it was used"
            className="max-w-[44rem] font-display text-step-4 font-semibold leading-[1.02] tracking-[-0.03em] text-balance"
          />
          <p className="max-w-[24rem] text-muted text-pretty">
            Select any skill to see which roles it came from.
          </p>
        </div>

        <div className="mt-14 grid grid-flow-row-dense gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Usage panel: answers "where did you actually use this?" */}
          <div
            className="rounded-3xl border border-line bg-surface p-6 sm:col-span-2 lg:row-span-2"
            aria-live="polite"
          >
            <p className="text-sm text-faint">Used at</p>
            <p className="mt-1 min-h-[2.4rem] font-display text-step-2 font-semibold tracking-[-0.02em]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current ?? "none"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  {current ?? "Pick a skill"}
                </motion.span>
              </AnimatePresence>
            </p>
            <ol className="mt-6 space-y-1.5">
              {experience.map((r) => {
                const on = used.includes(r.id);
                return (
                  <li
                    key={r.id}
                    className={`flex items-center justify-between gap-4 rounded-lg border px-3 py-2.5 text-sm transition-[border-color,background-color,color] duration-300 ${
                      on ? "border-amber/60 bg-amber/10 text-text" : "border-line text-faint"
                    }`}
                  >
                    <span className="font-medium">{r.company}</span>
                    <span className="text-xs">{r.period}</span>
                  </li>
                );
              })}
            </ol>
            {current && used.length === 0 && (
              <p className="mt-4 text-sm text-muted">Used across projects rather than tied to one role.</p>
            )}
          </div>

          {skillGroups.map((g) => (
            <section
              key={g.id}
              aria-labelledby={`sg-${g.id}`}
              onPointerMove={trackSpotlight}
              className={`spotlight rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-line-strong ${spanClass[g.span]}`}
            >
              <h3 id={`sg-${g.id}`} className="font-display text-step-1 font-semibold tracking-[-0.01em]">
                {g.title}
              </h3>
              {g.blurb && <p className="mt-1 text-sm text-muted text-pretty">{g.blurb}</p>}
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      aria-pressed={picked === s}
                      onClick={() => setPicked((p) => (p === s ? null : s))}
                      onMouseEnter={() => setHovered(s)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(s)}
                      onBlur={() => setHovered(null)}
                      className="rounded-full border border-line px-3 py-1.5 text-[0.85rem] text-muted transition-[border-color,color,background-color] hover:border-line-strong hover:text-text aria-pressed:border-amber aria-pressed:bg-amber aria-pressed:text-amber-ink"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="edu-title" className="rounded-3xl border border-line bg-surface p-6 sm:col-span-2">
            <h3 id="edu-title" className="font-display text-step-1 font-semibold tracking-[-0.01em]">
              Education
            </h3>
            <ul className="mt-4 divide-y divide-line">
              {education.map((e) => (
                <li key={e.degree} className="flex items-baseline justify-between gap-4 py-3">
                  <span>
                    <span className="block text-[0.95rem] text-text">{e.degree}</span>
                    <span className="block text-sm text-faint">{e.school}</span>
                  </span>
                  <span className="text-sm text-muted">{e.year}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
