"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { normalise, waypoints } from "@/lib/route";
import { progress } from "@/lib/telemetry";
import { useIsLight } from "@/components/ui/ThemeToggle";

// Terrain: soft hills that climb toward the north, like the Mahabharat range giving way to the Himalaya.
function height(x: number, z: number) {
  const ridge = Math.max(0, -z - 0.4) * 0.42;
  return (
    0.16 * Math.sin(x * 1.25 + 0.6) * Math.cos(z * 1.6) +
    0.08 * Math.sin(x * 3.2 + z * 2.4) +
    ridge * (0.7 + 0.3 * Math.sin(x * 2.1))
  );
}

const SPAN_X = 10;
const SPAN_Z = 4.4;
const toWorld = (p: { lat: number; lon: number }) => {
  const n = normalise(p);
  const x = (n.x - 0.5) * SPAN_X;
  const z = -(n.y - 0.5) * SPAN_Z;
  return new THREE.Vector3(x, height(x, z) + 0.05, z);
};

function usePalette() {
  const light = useIsLight();
  return light
    ? { ink: "#f6f7fa", dots: "#8a93a8", road: "#bcc3d3", amber: "#a35400", teal: "#00716a" }
    : { ink: "#0d1424", dots: "#3a4870", road: "#34426b", amber: "#ffb547", teal: "#5ccfc2" };
}

function Terrain({ color }: { color: string }) {
  const geometry = useMemo(() => {
    const cols = 140;
    const rows = 64;
    const pos = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1) - 0.5) * 13;
        const z = (r / (rows - 1) - 0.5) * 7.5;
        pos[i++] = x;
        pos[i++] = height(x, z);
        pos[i++] = z;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial color={color} size={0.028} sizeAttenuation transparent opacity={0.9} depthWrite={false} />
    </points>
  );
}

const STOPS = waypoints.filter((w) => w.stop);

function Route({
  road,
  amber,
  teal,
  labels,
}: {
  road: string;
  amber: string;
  teal: string;
  labels: RefObject<(HTMLSpanElement | null)[]>;
}) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(waypoints.map(toWorld), false, "centripetal", 0.3), []);
  const points = useMemo(() => curve.getSpacedPoints(240), [curve]);
  const stops = useMemo(
    () => waypoints.map((w, i) => ({ ...w, pos: toWorld(w), i })).filter((w) => w.stop),
    [],
  );

  // drei's Line renders an instanced Line2: limiting instanceCount draws only the travelled segments.
  const trail = useRef<THREE.Mesh & { geometry: THREE.InstancedBufferGeometry }>(null);
  const beacon = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const scale = useMemo(() => new THREE.Vector3(), []);

  const proj = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = progress();
    // Project stop labels onto the DOM overlay.
    stops.forEach((s, idx) => {
      const el = labels.current?.[idx];
      if (!el) return;
      proj.copy(s.pos).setY(s.pos.y + 0.32).project(state.camera);
      const x = (proj.x * 0.5 + 0.5) * state.size.width;
      const y = (-proj.y * 0.5 + 0.5) * state.size.height;
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    curve.getPointAt(t, tmp);
    beacon.current?.position.copy(tmp);
    if (trail.current) trail.current.geometry.instanceCount = Math.max(1, Math.round(t * (points.length - 1)));
    const k = (state.clock.elapsedTime % 1.6) / 1.6;
    if (pulse.current) {
      pulse.current.scale.setScalar(1 + k * 3.2);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k);
    }
    stops.forEach((s, idx) => {
      const ring = rings.current[idx];
      if (!ring) return;
      const near = Math.max(0, 1 - s.pos.distanceTo(tmp) / 0.7);
      const target = 1 + near * 0.6;
      ring.scale.lerp(scale.setScalar(target), 0.15);
      (ring.material as THREE.MeshBasicMaterial).opacity = 0.35 + near * 0.65;
    });
  });

  return (
    <group>
      <Line points={points} color={road} lineWidth={8} />
      <Line ref={trail as never} points={points} color={amber} lineWidth={3} renderOrder={2} depthTest={false} />
      {stops.map((s, idx) => (
        <group key={s.name} position={s.pos}>
          <mesh
            ref={(m) => {
              rings.current[idx] = m;
            }}
            rotation-x={-Math.PI / 2}
          >
            <ringGeometry args={[0.2, 0.235, 48]} />
            <meshBasicMaterial color={teal} transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <group ref={beacon}>
        <mesh>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshBasicMaterial color={amber} toneMapped={false} />
        </mesh>
        <mesh ref={pulse} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.07, 0.1, 40]} />
          <meshBasicMaterial color={amber} transparent depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
        <pointLight color={amber} intensity={2} distance={1.5} />
      </group>
    </group>
  );
}

/** Camera leans with the pointer (window-wide, so it works even under the hero text). */
function Rig() {
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame(({ camera, size }) => {
    // Fit the whole route horizontally whatever the band's aspect ratio.
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(size.height, 1);
    const halfV = THREE.MathUtils.degToRad(cam.fov / 2);
    const dist = Math.max(6.5, (SPAN_X * 0.7) / (Math.tan(halfV) * aspect));
    const baseY = dist * 0.62;
    const baseZ = dist * 0.78;
    camera.position.x += (target.current.x * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (baseY + target.current.y * 0.5 - camera.position.y) * 0.04;
    camera.position.z += (baseZ - camera.position.z) * 0.08;
    camera.lookAt(0, -0.1, 0.15);
  });
  return null;
}

export default function RouteScene({ active, onReady }: { active: boolean; onReady?: () => void }) {
  const palette = usePalette();
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  return (
    <div className="relative h-full w-full" aria-hidden>
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 5, 6.3], fov: 32, near: 0.1, far: 60 }}
      onCreated={() => onReady?.()}
    >
      <fog attach="fog" args={[palette.ink, 9, 20]} />
      <Terrain color={palette.dots} />
      <Route road={palette.road} amber={palette.amber} teal={palette.teal} labels={labels} />
      <Rig />
    </Canvas>
      {STOPS.map((s, i) => (
        <span
          key={s.name}
          ref={(el) => {
            labels.current[i] = el;
          }}
          className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-[11px] text-muted will-change-transform"
          style={{ transform: "translate(-9999px, 0)" }}
        >
          {s.name}
        </span>
      ))}
    </div>
  );
}
