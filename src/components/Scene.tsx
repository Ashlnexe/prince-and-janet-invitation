"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const PALETTE = ["#FF5719", "#FF2D7A", "#6B21A8", "#3B1A78", "#FFB020", "#FF5719"].map((c) => new THREE.Color(c));

/* Seeded PRNG (mulberry32): same field on every render, keeps render pure. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Square "pixel" particles: PointsMaterial renders square sprites by default. */
function PixelField({ count, seed, size, speed }: { count: number; seed: number; size: number; speed: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const rand = seeded(seed);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 26;
      pos[i * 3 + 1] = (rand() - 0.5) * 15;
      pos[i * 3 + 2] = -rand() * 12 + 2;
      const c = PALETTE[Math.floor(rand() * PALETTE.length)];
      const dim = 0.35 + rand() * 0.65;
      col[i * 3] = c.r * dim;
      col[i * 3 + 1] = c.g * dim;
      col[i * 3 + 2] = c.b * dim;
    }
    return { positions: pos, colors: col };
  }, [count, seed]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed;
    const { x, y } = state.pointer;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, x * 0.6 * (speed > 0 ? 1 : -1), 0.03);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, y * 0.4, 0.03);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial vertexColors size={size} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.75]} gl={{ antialias: false, alpha: true }}>
      <PixelField count={2600} seed={8} size={0.11} speed={0.008} />
      <PixelField count={700} seed={21} size={0.2} speed={-0.012} />
    </Canvas>
  );
}
