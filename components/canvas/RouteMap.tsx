"use client";

import { useEffect, useRef } from "react";
import { normalise, positionAt, waypoints } from "@/lib/route";
import { progress } from "@/lib/telemetry";

const W = 1000;
const H = 460;
const project = (p: { lat: number; lon: number }) => {
  const n = normalise(p);
  return { x: 50 + n.x * 900, y: H - (40 + n.y * 380) };
};
const pts = waypoints.map((w) => ({ ...w, ...project(w) }));
const d = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

/**
 * Flat SVG version of the route. Rendered on the server so the hero never waits
 * on WebGL; also the permanent view for reduced motion and low-power devices.
 */
export function RouteMap({ live, parkedAt = 0.47 }: { live: boolean; parkedAt?: number }) {
  const beacon = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);

  useEffect(() => {
    const total = trail.current?.getTotalLength() ?? 0;
    const place = (t: number) => {
      const p = project(positionAt(t));
      beacon.current?.setAttribute("transform", `translate(${p.x} ${p.y})`);
      if (trail.current) {
        trail.current.style.strokeDasharray = `${total}`;
        trail.current.style.strokeDashoffset = `${total * (1 - t)}`;
      }
    };
    if (!live) {
      place(parkedAt);
      return;
    }
    let raf = 0;
    const loop = () => {
      place(progress());
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [live, parkedAt]);

  const start = project(positionAt(parkedAt));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-labelledby="route-title">
      <title id="route-title">Kathmandu to Pokhara route with a tracked bus and geofenced stops</title>
      <path d={d} fill="none" stroke="var(--line)" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth={2} className="dash-flow" />
      <path
        ref={trail}
        d={d}
        fill="none"
        stroke="var(--amber)"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {pts
        .filter((p) => p.stop)
        .map((p) => (
          <g key={p.name} transform={`translate(${p.x} ${p.y})`}>
            <circle r={22} fill="color-mix(in oklab, var(--teal) 10%, transparent)" stroke="var(--teal)" strokeWidth={1.5} />
            <circle r={3} fill="var(--teal)" />
            <text y={-32} textAnchor="middle" fontSize={15} fill="var(--muted)" fontFamily="var(--font-sans)">
              {p.name}
            </text>
          </g>
        ))}
      <g ref={beacon} transform={`translate(${start.x} ${start.y})`}>
        <circle r={10} fill="var(--amber)" className={live ? "beacon-pulse" : undefined} opacity={0.5} />
        <circle r={7} fill="var(--amber)" stroke="var(--ink)" strokeWidth={2} />
      </g>
    </svg>
  );
}
