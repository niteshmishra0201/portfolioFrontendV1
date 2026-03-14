"use client";

import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { TechNode } from "./TechNode";

const TECH_CONFIG = [
  { label: "React", category: "Frontend", radius: 3.2, speed: 0.45, color: "#22d3ee" },
  { label: "Next.js", category: "Frontend", radius: 3.6, speed: 0.42, color: "#7c3aed" },
  { label: "Tailwind", category: "Frontend", radius: 3.0, speed: 0.48, color: "#22d3ee" },
  { label: "Node.js", category: "Backend", radius: 4.1, speed: 0.32, color: "#22c55e" },
  { label: "Express", category: "Backend", radius: 3.9, speed: 0.34, color: "#f59e0b" },
  { label: "MongoDB", category: "Database", radius: 4.5, speed: 0.28, color: "#22c55e" },
  { label: "PostgreSQL", category: "Database", radius: 4.7, speed: 0.26, color: "#38bdf8" },
  { label: "LLM APIs", category: "AI", radius: 3.4, speed: 0.38, color: "#f97316" },
  { label: "AI Chat", category: "AI", radius: 3.8, speed: 0.36, color: "#e11d48" },
  { label: "AWS", category: "DevOps", radius: 5.1, speed: 0.24, color: "#f59e0b" },
  { label: "Docker", category: "DevOps", radius: 5.3, speed: 0.22, color: "#38bdf8" }
];

const CentralSphere = () => {
  const glowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#0ea5e9"),
        emissive: new THREE.Color("#22d3ee"),
        emissiveIntensity: 1.4,
        metalness: 0.4,
        roughness: 0.15
      }),
    []
  );

  return (
    <group>
      <mesh material={glowMaterial}>
        <sphereGeometry args={[1.15, 64, 64]} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshBasicMaterial
          color={new THREE.Color("#22d3ee")}
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
      <Text
        position={[0, -1.9, 0]}
        fontSize={0.34}
        color="#e5e7eb"
        anchorX="center"
        anchorY="top"
        maxWidth={5}
      >
        Nitesh&apos;s Tech Stack
      </Text>
    </group>
  );
};

export const TechGalaxyScene = () => {
  return (
    <div className="h-80 w-full overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 shadow-[0_0_40px_rgba(15,23,42,1)] md:h-96">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={["#020617"]} />
          <ambientLight intensity={0.7} />
          <directionalLight position={[6, 8, 4]} intensity={1.1} />
          <pointLight position={[-6, -6, -3]} intensity={0.7} color="#7c3aed" />

          <CentralSphere />

          {TECH_CONFIG.map((tech, index) => (
            <TechNode
              key={tech.label}
              label={tech.label}
              category={tech.category}
              radius={tech.radius}
              speed={tech.speed}
              initialAngle={(index / TECH_CONFIG.length) * Math.PI * 2}
              color={tech.color}
            />
          ))}

          <OrbitControls
            enablePan={false}
            minDistance={8}
            maxDistance={14}
            enableZoom={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.6}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

