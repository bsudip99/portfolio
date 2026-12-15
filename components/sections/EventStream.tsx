"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { snapshotEvents, subscribe, type TelemetryEvent } from "@/lib/telemetry";
import { useReducedMotion } from "@/lib/hooks";

const KIND_COLOR: Record<TelemetryEvent["kind"], string> = {
  gps: "text-faint",
  geofence: "text-teal",
  journey: "text-text",
  notify: "text-amber",
};

const MAX = 6;

export function EventStream() {
  const reduced = useReducedMotion();
  const [events, setEvents] = useState<TelemetryEvent[]>([]);

  useEffect(() => {
    if (reduced) return;
    return subscribe((e) => setEvents((prev) => [e, ...prev].slice(0, MAX)));
  }, [reduced]);

  const rows: (Omit<TelemetryEvent, "id" | "at"> & { id: number | string })[] =
    reduced || events.length === 0
      ? snapshotEvents().map((e, i) => ({ ...e, id: `s${i}` }))
      : events;

  return (
    <figure className="glass overflow-hidden rounded-xl border border-line">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            {!reduced && <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber opacity-60" />}
            <span className="relative inline-flex size-2 rounded-full bg-amber" />
          </span>
          Simulated trip feed
        </span>
        <span className="text-faint">modeled on the Eyaatri pipeline</span>
      </figcaption>
      <ol className="h-[13.5rem] space-y-0.5 overflow-hidden px-2 py-2 font-mono text-[11.5px] leading-snug" aria-live="off">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((e) => (
            <motion.li
              key={e.id}
              layout={!reduced}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className="rounded-md px-2 py-1.5"
            >
              <span className={`block ${KIND_COLOR[e.kind]}`}>{e.subject}</span>
              <span className="block truncate text-faint">{e.payload}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </figure>
  );
}
