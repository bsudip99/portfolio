"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { RevealHeading } from "@/components/ui/RevealHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function yearsBetween(start: string, end: string | null) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = (end ?? "2026-12").split("-").map(Number);
  const months = (ey - sy) * 12 + (em - sm) + 1;
  if (months < 12) return `${months} mo`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
}

export function Experience() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(experience[0].id);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".roles", start: "top 60%", end: "bottom 60%", scrub: 0.4 },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>(".role").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(el.dataset.id!),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="experience" ref={root} aria-labelledby="experience-title" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <RevealHeading
                id="experience-title"
                text="Seven years, five teams."
                className="font-display text-step-4 font-semibold leading-[1.02] tracking-[-0.03em]"
              />
              <p className="mt-5 max-w-[28rem] text-muted text-pretty">
                From CodeIgniter sites in 2019 to Go services on ECS Fargate today. Most of the years in between
                were PHP and Laravel.
              </p>

              <nav aria-label="Roles" className="mt-10 hidden lg:block">
                <ol className="space-y-1">
                  {experience.map((r) => (
                    <li key={r.id}>
                      <a
                        href={`#role-${r.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToId(`role-${r.id}`);
                        }}
                        aria-current={active === r.id ? "step" : undefined}
                        className="group flex items-baseline justify-between gap-4 rounded-lg px-3 py-2.5 text-muted transition-colors hover:bg-surface-2 hover:text-text aria-[current]:bg-surface aria-[current]:text-text"
                      >
                        <span className="font-display font-medium">{r.company}</span>
                        <span className="shrink-0 text-xs text-faint group-aria-[current]:text-amber">
                          {r.start.slice(0, 4)}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>

          <ol className="roles relative lg:col-span-8">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
            <span
              aria-hidden
              className="rail-fill absolute bottom-2 left-[7px] top-2 w-px origin-top bg-amber"
            />
            {experience.map((r, i) => (
              <li
                key={r.id}
                id={`role-${r.id}`}
                data-id={r.id}
                className={`role relative scroll-mt-28 pl-10 sm:pl-14 ${i ? "pt-20" : ""}`}
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-[0.4rem] grid size-[15px] place-items-center rounded-full border transition-colors duration-500 ${
                    i ? "top-[5.4rem]" : ""
                  } ${active === r.id ? "border-amber bg-ink" : "border-line-strong bg-ink"}`}
                >
                  <span className={`size-[5px] rounded-full transition-colors ${active === r.id ? "bg-amber" : "bg-transparent"}`} />
                </span>

                <article aria-labelledby={`role-${r.id}-title`}>
                  <header>
                    <p className="text-sm text-faint">
                      <time dateTime={r.start}>{r.period}</time>
                      <span className="mx-2" aria-hidden>
                        /
                      </span>
                      {yearsBetween(r.start, r.end)}
                      <span className="mx-2" aria-hidden>
                        /
                      </span>
                      {r.location}
                    </p>
                    <h3 id={`role-${r.id}-title`} className="mt-2 font-display text-step-3 font-semibold tracking-[-0.02em]">
                      {r.company}
                      {r.product ? <span className="text-muted">, {r.product}</span> : null}
                    </h3>
                    <p className="mt-1 text-muted">{r.title}</p>
                  </header>

                  <p className="mt-5 max-w-[42rem] text-step-1 leading-snug text-text text-pretty">{r.summary}</p>

                  <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
                    {r.groups.map((g) => (
                      <div key={g.theme}>
                        <h4 className="mb-3 text-sm font-medium text-teal">{g.theme}</h4>
                        <ul className="space-y-3 text-[0.95rem] leading-relaxed text-muted">
                          {g.points.map((p) => (
                            <li key={p} className="relative pl-4 text-pretty">
                              <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2 bg-line-strong" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Stack at ${r.company}`}>
                    {r.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
