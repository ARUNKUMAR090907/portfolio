"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Particles } from "./Particles";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";
import type { DeviceTier } from "@/hooks/useDeviceCapability";

interface HeroSceneProps {
  dpr: number;
  particleCount: number;
  tier: DeviceTier;
  reducedMotion: boolean;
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

function NeuralDeveloperCore({
  tier,
  reducedMotion,
}: {
  tier: DeviceTier;
  reducedMotion: boolean;
}) {
  const assemblyRef = useRef<THREE.Group>(null);
  const tensorCoreRef = useRef<THREE.Mesh>(null);
  const neuralNetRef = useRef<THREE.Group>(null);
  const dataRingRef = useRef<THREE.Mesh>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 600);
      scrollProgressRef.current = Math.min(window.scrollY / maxScroll, 1.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Deterministic 3D Neural Network Topology (nodes + synaptic connections)
  const { nodes, linePositions } = useMemo(() => {
    const rand = createPrng(90907);
    const nodeCount = tier === "mobile" ? 16 : 26;
    const pts: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const layerRadius = i % 3 === 0 ? 1.32 : i % 3 === 1 ? 1.75 : 2.15;
      const theta = (i / nodeCount) * Math.PI * 2 + rand() * 0.45;
      const phi = Math.acos(2 * rand() - 1);
      pts.push(
        new THREE.Vector3(
          layerRadius * Math.sin(phi) * Math.cos(theta),
          layerRadius * Math.cos(phi) * 0.85,
          layerRadius * Math.sin(phi) * Math.sin(theta)
        )
      );
    }

    const segments: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist = pts[i].distanceTo(pts[j]);
        if (dist < 1.65) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
      // Connect inner-layer nodes to the central AI Tensor Core
      if (pts[i].length() < 1.5) {
        segments.push(0, 0, 0, pts[i].x, pts[i].y, pts[i].z);
      }
    }

    return {
      nodes: pts.map((p, idx) => ({
        pos: [p.x, p.y, p.z] as [number, number, number],
        isPrimary: idx % 3 === 0,
      })),
      linePositions: new Float32Array(segments),
    };
  }, [tier]);

  // Holographic Code / Compute Module Wafers
  const modulePlates = useMemo(() => {
    const count = tier === "mobile" ? 3 : 4;
    const plates: Array<{
      pos: [number, number, number];
      rot: [number, number, number];
    }> = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.5;
      plates.push({
        pos: [
          Math.cos(angle) * 1.55,
          (i % 2 === 0 ? 1 : -1) * 0.42,
          Math.sin(angle) * 1.55,
        ],
        rot: [0.25, -angle + Math.PI / 2, 0.12],
      });
    }
    return plates;
  }, [tier]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;

    if (assemblyRef.current) {
      const targetRotX = reducedMotion
        ? 0.14
        : state.pointer.y * 0.24 + scroll * 0.42;
      const targetRotY = reducedMotion
        ? -0.3
        : state.pointer.x * 0.36 + t * 0.12;
      const targetPosY = reducedMotion ? 0 : -scroll * 0.65;

      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        targetRotX,
        clampedDelta * 3.5
      );
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        targetRotY,
        clampedDelta * 3.5
      );
      assemblyRef.current.position.y = THREE.MathUtils.lerp(
        assemblyRef.current.position.y,
        targetPosY,
        clampedDelta * 4
      );
    }

    if (reducedMotion) return;

    if (tensorCoreRef.current) {
      tensorCoreRef.current.rotation.y -= clampedDelta * 0.38;
      tensorCoreRef.current.rotation.x += clampedDelta * 0.16;
    }
    if (neuralNetRef.current) {
      neuralNetRef.current.rotation.y += clampedDelta * 0.14;
    }
    if (dataRingRef.current) {
      dataRingRef.current.rotation.z += clampedDelta * 0.2;
    }
  });

  const positionX = tier === "desktop" ? 1.55 : tier === "tablet" ? 0.95 : 0;
  const scale = tier === "mobile" ? 0.72 : tier === "tablet" ? 0.86 : 1;

  return (
    <group position={[positionX, 0.04, 0]} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.32}
      >
        <group ref={assemblyRef}>
          {/* Central AI Tensor Processor Cube */}
          <mesh ref={tensorCoreRef}>
            <boxGeometry args={[0.92, 0.92, 0.92]} />
            <meshPhysicalMaterial
              color="#1e3a5f"
              metalness={0.35}
              roughness={0.12}
              transmission={0.55}
              thickness={0.8}
              ior={1.45}
              clearcoat={1}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Inner Luminous Compute Nucleus */}
          <mesh>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.35}
              metalness={0.2}
              roughness={0.15}
            />
          </mesh>

          {/* Precision Tensor Cage */}
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <boxGeometry args={[1.18, 1.18, 1.18]} />
            <meshStandardMaterial
              color="#7dd3fc"
              wireframe
              transparent
              opacity={0.32}
            />
          </mesh>

          {/* Orbital Data Bus Ring */}
          <mesh ref={dataRingRef} rotation={[Math.PI / 2.25, 0.28, 0]}>
            <torusGeometry args={[1.82, 0.016, 16, 112]} />
            <meshStandardMaterial
              color="#bae6fd"
              metalness={0.9}
              roughness={0.16}
            />
          </mesh>

          {/* Holographic Software Module Plates */}
          {modulePlates.map((plate, idx) => (
            <mesh key={idx} position={plate.pos} rotation={plate.rot}>
              <boxGeometry args={[0.46, 0.28, 0.025]} />
              <meshPhysicalMaterial
                color="#7dd3fc"
                metalness={0.15}
                roughness={0.1}
                transmission={0.62}
                thickness={0.3}
                clearcoat={1}
                transparent
                opacity={0.78}
              />
            </mesh>
          ))}

          {/* 3D Neural Network Graph (Synapses + Nodes) */}
          <group ref={neuralNetRef}>
            <lineSegments>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[linePositions, 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial
                color="#38bdf8"
                transparent
                opacity={0.36}
              />
            </lineSegments>

            {nodes.map((node, idx) => (
              <mesh key={idx} position={node.pos}>
                <sphereGeometry
                  args={[node.isPrimary ? 0.055 : 0.036, 14, 14]}
                />
                <meshStandardMaterial
                  color={node.isPrimary ? "#38bdf8" : "#e0f2fe"}
                  emissive={node.isPrimary ? "#38bdf8" : "#7dd3fc"}
                  emissiveIntensity={node.isPrimary ? 1.5 : 0.9}
                />
              </mesh>
            ))}
          </group>
        </group>
      </Float>
    </group>
  );
}

function HeroFallbackVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute right-[-8%] top-[16%] h-[440px] w-[440px] rounded-full border border-sky-400/25 bg-radial from-sky-400/20 via-sky-500/8 to-transparent blur-xl md:right-[6%] md:h-[540px] md:w-[540px]" />
      <div className="absolute right-[8%] top-[24%] h-72 w-72 rounded-2xl border border-sky-300/30 md:right-[14%] md:h-96 md:w-96" />
    </div>
  );
}

export function HeroScene({
  dpr,
  particleCount,
  tier,
  reducedMotion,
}: HeroSceneProps) {
  return (
    <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: tier !== "mobile",
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <fog attach="fog" args={["#0d1422", 6.5, 17]} />
          <ambientLight intensity={0.75} />
          <directionalLight
            position={[5, 6, 4]}
            intensity={2.5}
            color="#f0f9ff"
          />
          <directionalLight
            position={[-5, -3, -2]}
            intensity={1.35}
            color="#38bdf8"
          />
          <pointLight
            position={[1.5, 0.4, 2.8]}
            intensity={2.6}
            distance={9}
            color="#7dd3fc"
          />

          <NeuralDeveloperCore tier={tier} reducedMotion={reducedMotion} />
          <Particles
            count={particleCount}
            spread={10}
            reducedMotion={reducedMotion}
          />
          {tier === "desktop" && !reducedMotion ? (
            <Sparkles
              count={42}
              scale={7.5}
              size={1.7}
              speed={0.28}
              opacity={0.55}
              color="#bae6fd"
            />
          ) : null}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
