/**
 * Approximate Kathmandu → Pokhara corridor (Prithvi Highway), the route the
 * Eyaatri tracking chain was tested on. Coordinates are rounded waypoints,
 * good enough for an illustration — not survey data.
 */
export type Waypoint = { name: string; lat: number; lon: number; stop?: boolean };

export const waypoints: Waypoint[] = [
  { name: "Kathmandu", lat: 27.7172, lon: 85.324, stop: true },
  { name: "Thankot", lat: 27.6895, lon: 85.2085 },
  { name: "Naubise", lat: 27.7325, lon: 85.1123, stop: true },
  { name: "Galchhi", lat: 27.7935, lon: 84.9433 },
  { name: "Benighat", lat: 27.8152, lon: 84.7713 },
  { name: "Mugling", lat: 27.8549, lon: 84.5612, stop: true },
  { name: "Abukhaireni", lat: 27.8978, lon: 84.5272 },
  { name: "Dumre", lat: 27.9611, lon: 84.4118 },
  { name: "Damauli", lat: 27.9765, lon: 84.2672, stop: true },
  { name: "Khairenitar", lat: 28.0311, lon: 84.1012 },
  { name: "Pokhara", lat: 28.2096, lon: 83.9856, stop: true },
];

const LON_MIN = 83.95;
const LON_MAX = 85.36;
const LAT_MIN = 27.66;
const LAT_MAX = 28.24;

/** Normalised 0..1 position (x east, y north). */
export function normalise(p: { lat: number; lon: number }) {
  return {
    x: (p.lon - LON_MIN) / (LON_MAX - LON_MIN),
    y: (p.lat - LAT_MIN) / (LAT_MAX - LAT_MIN),
  };
}

/** Cumulative fraction along the polyline at each waypoint. */
export const waypointFractions: number[] = (() => {
  const pts = waypoints.map(normalise);
  const seg: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    seg.push(total);
  }
  return seg.map((d) => d / total);
})();

/** Interpolated lat/lon at fraction t (0..1) along the route. */
export function positionAt(t: number) {
  const f = Math.min(Math.max(t, 0), 1);
  let i = 1;
  while (i < waypointFractions.length - 1 && waypointFractions[i] < f) i++;
  const a = waypoints[i - 1];
  const b = waypoints[i];
  const span = waypointFractions[i] - waypointFractions[i - 1] || 1;
  const k = (f - waypointFractions[i - 1]) / span;
  return { lat: a.lat + (b.lat - a.lat) * k, lon: a.lon + (b.lon - a.lon) * k };
}

/** Road distance on the real highway is ~200 km; used only to label the illustration. */
export const ROUTE_KM = 200;
