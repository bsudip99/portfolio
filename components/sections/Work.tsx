"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { trackSpotlight } from "@/components/ui/spotlight";
import { CaseStudy } from "./CaseStudy";

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const [featured, ...rest] = projects;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const p = projects.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (p) setOpen(p);
    };
    window.addEventListener("case:open", onOpen);
    return () => window.removeEventListener("case:open", onOpen);
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealHeading
            id="work-title"
            text="Selected work"
            className="font-display text-step-4 font-semibold leading-[1.02] tracking-[-0.03em]"
          />
          <p className="max-w-[26rem] text-muted text-pretty">
            Open any project for the problem, what I built and the stack behind it.
          </p>
        </div>

        {/* Featured: the system that defines my current work */}
        <article
          onPointerMove={trackSpotlight}
          className="spotlight group mt-14 overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-line-strong"
        >
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm text-amber">{featured.kind}</p>
              <h3 className="mt-2 font-display text-step-4 font-semibold leading-none tracking-[-0.03em]">
                {featured.name}
              </h3>
              <p className="mt-1 text-faint">
                {featured.client}, {featured.year}
              </p>
              <p className="mt-6 max-w-[34rem] text-step-1 leading-snug text-pretty">{featured.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.stack.slice(0, 6).map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {s}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-cursor="Read case"
                onClick={() => setOpen(featured)}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-5 py-3 font-medium text-amber-ink transition-[filter] hover:brightness-110"
              >
                Read the case study
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </button>
            </div>
            <div className="lg:col-span-7 lg:self-center">
              {featured.architecture && <ArchitectureDiagram arch={featured.architecture} compact />}
            </div>
          </div>
        </article>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                data-cursor="Read case"
                onPointerMove={trackSpotlight}
                onClick={() => setOpen(p)}
                className="spotlight group flex h-full w-full flex-col rounded-3xl border border-line bg-surface p-6 text-left transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong sm:p-8"
                aria-haspopup="dialog"
              >
                <span className="flex w-full items-start justify-between gap-4">
                  <span>
                    <span className="block text-sm text-amber">{p.kind}</span>
                    <span className="mt-2 block font-display text-step-2 font-semibold leading-tight tracking-[-0.02em]">
                      {p.name}
                    </span>
                    <span className="mt-1 block text-sm text-faint">
                      {p.client}, {p.year}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-faint transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber"
                    aria-hidden
                  />
                </span>
                <span className="mt-5 block max-w-[34rem] leading-relaxed text-muted text-pretty">{p.tagline}</span>
                <span className="mt-auto flex flex-wrap gap-2 pt-6">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {s}
                    </span>
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <CaseStudy project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
