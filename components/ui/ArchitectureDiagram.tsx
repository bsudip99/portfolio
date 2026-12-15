"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";

type Arch = NonNullable<Project["architecture"]>;

/**
 * Data-flow diagram. Hovering or focusing a node lights up the hops it takes part in.
 * Wide screens get the spatial layout; narrow ones get the same flow as an ordered list.
 */
export function ArchitectureDiagram({ arch, compact = false }: { arch: Arch; compact?: boolean }) {
  const [focus, setFocus] = useState<string | null>(null);
  const byId = Object.fromEntries(arch.nodes.map((n) => [n.id, n]));
  const lit = (from: string, to: string) => !focus || focus === from || focus === to;

  return (
    <>
      <div className={`relative hidden w-full md:block ${compact ? "aspect-[3.2/1]" : "aspect-[2.6/1]"}`}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {arch.edges.map((e) => {
            const a = byId[e.from];
            const b = byId[e.to];
            const on = lit(e.from, e.to);
            return (
              <g key={`${e.from}-${e.to}`} style={{ opacity: on ? 1 : 0.2, transition: "opacity .3s" }}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--line-strong)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="var(--amber)"
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                  className="dash-flow"
                />
              </g>
            );
          })}
        </svg>
        <ul aria-label="System components">
          {arch.nodes.map((n) => (
            <li
              key={n.id}
              tabIndex={0}
              onMouseEnter={() => setFocus(n.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(n.id)}
              onBlur={() => setFocus(null)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-surface px-3 py-2 text-center transition-[border-color,opacity] duration-300 ${
                focus === n.id ? "border-amber" : "border-line"
              } ${focus && focus !== n.id && !arch.edges.some((e) => (e.from === focus && e.to === n.id) || (e.to === focus && e.from === n.id)) ? "opacity-40" : ""}`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              <span className="block whitespace-nowrap text-[0.8rem] font-medium text-text">{n.label}</span>
              <span className="block whitespace-nowrap font-mono text-[0.68rem] text-faint">{n.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <ol className="space-y-2 md:hidden" aria-label="System components, in data-flow order">
        {arch.nodes.map((n, i) => (
          <li key={n.id} className="flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2">
            <span className="font-mono text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-sm text-text">{n.label}</span>
            <span className="ml-auto font-mono text-[0.68rem] text-faint">{n.detail}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
