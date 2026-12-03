"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlesProps {
  count?: number;
  spread?: number;
  reducedMotion?: boolean;
}

function createPrng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Particles({
  count = 160,
  spread = 11,
  reducedMotion = false,
}: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const rand = createPrng(20260907 + count);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#22d3ee");
    const ice = new THREE.Color("#7dd3fc");
    const silver = new THREE.Color("#cbd5e1");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 2.4 + rand() * (spread * 0.5);
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = (rand() - 0.5) * spread * 0.72;
      pos[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1.2;

      const pick = i % 3 === 0 ? cyan : i % 3 === 1 ? ice : silver;
      col[i3] = pick.r;
      col[i3 + 1] = pick.g;
      col[i3 + 2] = pick.b;
    }

    return { positions: pos, colors: col };
  }, [count, spread]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.03 + state.pointer.x * 0.08;
    pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.05 + state.pointer.y * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
