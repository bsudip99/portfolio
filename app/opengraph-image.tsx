import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { normalise, waypoints } from "@/lib/route";

export const alt = `${profile.name} — ${profile.role}, ${profile.focus}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const W = 520;
  const H = 300;
  const pts = waypoints.map((w) => {
    const n = normalise(w);
    return { x: 20 + n.x * (W - 40), y: H - (20 + n.y * (H - 40)), stop: w.stop };
  });
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const mid = pts[5];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0d1424",
          color: "#e7eaf3",
          padding: 72,
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
          <div style={{ fontSize: 30, color: "#ffb547", marginBottom: 18 }}>{profile.role}</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 30, color: "#9aa4bf", marginTop: 28, lineHeight: 1.35 }}>
            Backend, microservices and cloud systems. 7+ years in Laravel, Go and Node.js.
          </div>
        </div>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <path d={d} fill="none" stroke="#3a4870" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="#ffb547" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          {pts
            .filter((p) => p.stop)
            .map((p) => (
              <circle key={`${p.x}`} cx={p.x} cy={p.y} r={14} fill="none" stroke="#5ccfc2" strokeWidth={2} />
            ))}
          <circle cx={mid.x} cy={mid.y} r={9} fill="#ffb547" />
        </svg>
      </div>
    ),
    size,
  );
}
