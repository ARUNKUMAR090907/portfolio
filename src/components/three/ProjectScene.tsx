"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";

interface ProjectSceneProps {
  visualType: "vynora" | "sparkcakes" | "atlantis";
}

function VynoraArtifact({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.35;
    groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.12;
  });

  return (
    <group ref={groupRef}>
      {/* Central RAG Core */}
      <mesh>
        <octahedronGeometry args={[0.85, 0]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          metalness={0.25}
          roughness={0.1}
          transmission={0.55}
          thickness={0.7}
          clearcoat={1}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Multilingual Orbital Nodes (EN / TA / HI) */}
      {[0, 1, 2].map((idx) => {
        const angle = (idx / 3) * Math.PI * 2;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 1.45, Math.sin(angle) * 0.35, Math.sin(angle) * 1.45]}
          >
            <boxGeometry args={[0.28, 0.28, 0.28]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.9}
              roughness={0.2}
              emissive="#0891b2"
              emissiveIntensity={0.45}
            />
          </mesh>
        );
      })}
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.02, 16, 96]} />
        <meshStandardMaterial color="#7dd3fc" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

function SparkCakesArtifact({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.4;
  });

  return (
    <group ref={groupRef} position={[0, -0.25, 0]}>
      {/* Metallic Display Pedestal */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[1.35, 1.45, 0.14, 48]} />
        <meshStandardMaterial color="#1e293b" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Sculpted Multi-Tier 3D Product Form */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.92, 0.96, 0.56, 48]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.15} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.64, 0.68, 0.46, 48]} />
        <meshStandardMaterial color="#7dd3fc" metalness={0.25} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.38, 0.4, 0.34, 48]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.2} roughness={0.2} />
      </mesh>
      {/* Glass Showcase Halo */}
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.32, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

function AtlantisArtifact({ reducedMotion }: { reducedMotion: boolean }) {
  const globeRef = useRef<THREE.Group>(null);
  useFrame((_state, delta) => {
    if (!globeRef.current || reducedMotion) return;
    globeRef.current.rotation.y += Math.min(delta, 0.05) * 0.26;
  });

  return (
    <group ref={globeRef}>
      {/* Ocean Wireframe Sphere */}
      <mesh>
        <sphereGeometry args={[1.05, 24, 24]} />
        <meshStandardMaterial
          color="#0284c7"
          emissive="#0369a1"
          emissiveIntensity={0.45}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
      {/* Solid Inner Earth Core */}
      <mesh>
        <sphereGeometry args={[0.98, 32, 32]} />
        <meshStandardMaterial color="#07111e" metalness={0.65} roughness={0.4} />
      </mesh>
      {/* SAR Satellite Orbit Ring */}
      <mesh rotation={[0.65, 0.4, 0]}>
        <torusGeometry args={[1.48, 0.016, 12, 96]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.85}
        />
      </mesh>
      {/* Satellite Node */}
      <mesh position={[1.48, 0, 0]}>
        <boxGeometry args={[0.14, 0.14, 0.24]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function ProjectScene({ visualType }: ProjectSceneProps) {
  const reducedMotion = useReducedMotion();
  const { dpr, webglSupported } = useDeviceCapability();

  if (!webglSupported) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/80 p-6 text-center font-mono-tech text-xs text-slate-400">
        Interactive 3D preview requires WebGL.
      </div>
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/80 p-6 font-mono-tech text-xs text-slate-400">
          3D Preview Unavailable
        </div>
      }
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.4, 4.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 4]} intensity={2} color="#e0f2fe" />
        <directionalLight position={[-4, -2, -3]} intensity={1} color="#22d3ee" />
        <Float
          speed={reducedMotion ? 0 : 1.4}
          rotationIntensity={reducedMotion ? 0 : 0.12}
          floatIntensity={reducedMotion ? 0 : 0.25}
        >
          {visualType === "vynora" ? (
            <VynoraArtifact reducedMotion={reducedMotion} />
          ) : visualType === "sparkcakes" ? (
            <SparkCakesArtifact reducedMotion={reducedMotion} />
          ) : (
            <AtlantisArtifact reducedMotion={reducedMotion} />
          )}
        </Float>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
