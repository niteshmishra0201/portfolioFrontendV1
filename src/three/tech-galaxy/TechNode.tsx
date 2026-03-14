"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Html, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type TechNodeProps = {
  label: string;
  category: string;
  radius: number;
  speed: number;
  initialAngle: number;
  color: string;
};

export const TechNode = ({ label, category, radius, speed, initialAngle, color }: TechNodeProps) => {
  const groupRef = React.useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const angleRef = React.useRef(initialAngle);

  const position = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (!hovered) {
      angleRef.current += speed * delta;
    }

    position.set(
      Math.cos(angleRef.current) * radius,
      Math.sin(angleRef.current * 0.9) * 0.4,
      Math.sin(angleRef.current) * radius
    );

    groupRef.current.position.copy(position);
    groupRef.current.lookAt(0, 0, 0);
  });

  const handlePointerOver = useCallback((event: THREE.Event) => {
    event.stopPropagation();
    setHovered(true);
  }, []);

  const handlePointerOut = useCallback(() => {
    setHovered(false);
  }, []);

  return (
    <group ref={groupRef}>
      <mesh
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        scale={hovered ? 1.25 : 1}
      >
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={new THREE.Color(color)}
          emissiveIntensity={hovered ? 1.4 : 0.8}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      <Text
        position={[0, -0.7, 0]}
        fontSize={0.24}
        color="#e5e7eb"
        anchorX="center"
        anchorY="top"
        outlineColor="#020617"
        outlineWidth={0.004}
      >
        {label}
      </Text>

      {hovered && (
        <Html
          position={[0, 0.85, 0]}
          center
          style={{
            pointerEvents: "none"
          }}
        >
          <div className="rounded-full border border-slate-700/80 bg-slate-900/90 px-3 py-1 text-[10px] text-slate-200 shadow-[0_0_18px_rgba(148,163,184,0.4)]">
            <span className="font-medium">{label}</span>
            <span className="mx-1 text-slate-500">•</span>
            <span className="text-slate-400">{category}</span>
          </div>
        </Html>
      )}
    </group>
  );
};

