import { positionAt, waypointFractions, waypoints } from "./route";

/**
 * A tiny client-side simulation of one bus trip, modeled on the Eyaatri pipeline:
 * GPS fix → geofence match → journey stage → notification.
 * Both the 3D route and the event feed read from this one clock so they stay in sync.
 */

export type TelemetryEvent = {
  id: number;
  at: number;
  subject: string;
  payload: string;
  kind: "gps" | "geofence" | "journey" | "notify";
};

type Listener = (e: TelemetryEvent) => void;

const LOOP_MS = 48_000;
const GEOFENCE = 0.022; // fraction of route treated as "inside" a stop

const stops = waypoints
  .map((w, i) => ({ ...w, t: waypointFractions[i] }))
  .filter((w) => w.stop);

let startedAt = 0;
let pausedProgress: number | null = null;
let running = false;
let raf = 0;
let seq = 0;
let lastGps = 0;
let lastTrip = -1;
const inside = new Set<string>();
const listeners = new Set<Listener>();

const tripId = (n: number) => `KTM-PKR-${String(2400 + (n % 100)).padStart(4, "0")}`;

function emit(kind: TelemetryEvent["kind"], subject: string, payload: string) {
  const e: TelemetryEvent = { id: ++seq, at: Date.now(), subject, payload, kind };
  listeners.forEach((l) => l(e));
}

export function progress(now = performance.now()): number {
  if (pausedProgress !== null) return pausedProgress;
  return ((now - startedAt) % LOOP_MS) / LOOP_MS;
}

function tick() {
  const now = performance.now();
  const t = progress(now);
  const trip = Math.floor((now - startedAt) / LOOP_MS);
  const id = tripId(trip);

  if (trip !== lastTrip) {
    lastTrip = trip;
    inside.clear();
    emit("journey", "journey.stage.changed", `{"trip":"${id}","stage":"boarding"}`);
  }

  if (now - lastGps > 1600) {
    lastGps = now;
    const p = positionAt(t);
    const speed = 28 + Math.round(Math.abs(Math.sin(t * 40)) * 34);
    emit(
      "gps",
      "gps.position",
      `{"trip":"${id}","lat":${p.lat.toFixed(4)},"lon":${p.lon.toFixed(4)},"kmh":${speed}}`,
    );
  }

  for (const s of stops) {
    const near = Math.abs(t - s.t) < GEOFENCE;
    if (near && !inside.has(s.name)) {
      inside.add(s.name);
      emit("geofence", "geofence.entered", `{"trip":"${id}","zone":"${s.name}"}`);
      if (s.name === "Pokhara") {
        emit("journey", "journey.stage.changed", `{"trip":"${id}","stage":"arrived"}`);
        emit("notify", "notify.sms.sent", `{"trip":"${id}","template":"arrived"}`);
      } else if (s.name !== "Kathmandu") {
        emit("notify", "notify.sms.queued", `{"trip":"${id}","template":"approaching_stop"}`);
      }
    } else if (!near && inside.has(s.name)) {
      inside.delete(s.name);
      emit("geofence", "geofence.exited", `{"trip":"${id}","zone":"${s.name}"}`);
      if (s.name === "Kathmandu") {
        emit("journey", "journey.stage.changed", `{"trip":"${id}","stage":"in_transit"}`);
      }
    }
  }

  raf = requestAnimationFrame(tick);
}

export function startTelemetry() {
  if (running) return;
  running = true;
  if (!startedAt) startedAt = performance.now() - LOOP_MS * 0.02;
  if (pausedProgress !== null) {
    startedAt = performance.now() - pausedProgress * LOOP_MS;
    pausedProgress = null;
  }
  raf = requestAnimationFrame(tick);
}

export function stopTelemetry() {
  if (!running) return;
  pausedProgress = progress();
  running = false;
  cancelAnimationFrame(raf);
}

/** For reduced motion: park the bus at a fixed point with no animation. */
export function freezeTelemetry(at: number) {
  stopTelemetry();
  pausedProgress = at;
}

export function subscribe(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** Static snapshot shown when motion is reduced. */
export function snapshotEvents(): Omit<TelemetryEvent, "id" | "at">[] {
  const id = tripId(0);
  const p = positionAt(0.47);
  return [
    { kind: "journey", subject: "journey.stage.changed", payload: `{"trip":"${id}","stage":"in_transit"}` },
    { kind: "geofence", subject: "geofence.entered", payload: `{"trip":"${id}","zone":"Mugling"}` },
    { kind: "notify", subject: "notify.sms.queued", payload: `{"trip":"${id}","template":"approaching_stop"}` },
    { kind: "gps", subject: "gps.position", payload: `{"trip":"${id}","lat":${p.lat.toFixed(4)},"lon":${p.lon.toFixed(4)},"kmh":41}` },
  ];
}
