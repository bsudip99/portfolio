"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { RouteMap } from "./RouteMap";
import { useReducedMotion } from "@/lib/hooks";
import { freezeTelemetry, startTelemetry, stopTelemetry } from "@/lib/telemetry";

const RouteScene = dynamic(() => import("./RouteScene"), { ssr: false });

/** Only spend WebGL on devices that can afford it. */
function canRun3D() {
  try {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return false;
    if ((nav.hardwareConcurrency ?? 4) < 4) return false;
    if ((nav.deviceMemory ?? 4) < 4) return false;
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroVisual() {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [want3D, setWant3D] = useState(false);
  const [ready, setReady] = useState(false);

  // Telemetry clock follows visibility and motion preference.
  useEffect(() => {
    if (reduced) {
      freezeTelemetry(0.47);
      return;
    }
    if (inView) startTelemetry();
    else stopTelemetry();
  }, [reduced, inView]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load the 3D scene on the visitor's first sign of intent (pointer, touch, scroll, key),
  // so three.js never competes with first paint or blocks the main thread for idle visitors.
  useEffect(() => {
    if (reduced || !canRun3D()) return;
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;
    const go = () => {
      cleanup();
      setWant3D(true);
    };
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, go));
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return cleanup;
  }, [reduced]);

  return (
    <div ref={wrap} className="relative h-full w-full">
      <div
        className="absolute inset-0 flex items-center transition-opacity duration-700"
        style={{ opacity: ready ? 0 : 1 }}
        aria-hidden={ready}
      >
        <RouteMap live={!reduced && inView && !ready} />
      </div>
      {want3D && (
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: ready ? 1 : 0 }}
        >
          <RouteScene active={inView} onReady={() => setTimeout(() => setReady(true), 120)} />
        </div>
      )}
    </div>
  );
}
