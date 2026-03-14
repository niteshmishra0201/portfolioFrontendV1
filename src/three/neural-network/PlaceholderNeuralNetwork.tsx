"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";

type NetworkProps = {
  count: number;
};

const Network = ({ count }: NetworkProps) => {
  const pointsRef = React.useRef<THREE.Points | null>(null);
  const linesRef = React.useRef<THREE.LineSegments | null>(null);
  const { mouse } = useThree();

  const { positions, lineIndices } = React.useMemo(() => {
    const positionsArray = new Float32Array(count * 3);
    const indices: number[] = [];

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      positionsArray[i3] = (Math.random() - 0.5) * 18;
      positionsArray[i3 + 1] = (Math.random() - 0.5) * 10;
      positionsArray[i3 + 2] = (Math.random() - 0.5) * 8;

      if (i % 3 === 0 && i + 2 < count) {
        indices.push(i, i + 1, i + 1, i + 2);
      }
    }

    return { positions: positionsArray, lineIndices: new Uint16Array(indices) };
  }, [count]);

  const speeds = React.useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      arr[i] = 0.015 + Math.random() * 0.03;
    }
    return arr;
  }, [count]);

  useFrame(() => {
    const points = pointsRef.current;
    const lines = linesRef.current;
    if (!points || !lines) return;

    const positionsAttr = points.geometry.attributes.position as THREE.BufferAttribute;
    const posArray = positionsAttr.array as Float32Array;

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      posArray[i3 + 1] += speeds[i] * 0.25;
      if (posArray[i3 + 1] > 5) {
        posArray[i3 + 1] = -5;
      }
    }

    positionsAttr.needsUpdate = true;
    (lines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    const group = points.parent;
    if (group) {
      group.rotation.x = mouse.y * 0.1;
      group.rotation.y = mouse.x * 0.15;
    }
  });

  const positionAttribute = React.useMemo(
    () => new THREE.BufferAttribute(positions, 3),
    [positions]
  );

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" {...positionAttribute} />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color={new THREE.Color("#22d3ee")}
          opacity={0.85}
          transparent
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" {...positionAttribute} />
          <bufferAttribute
            attach="index"
            array={lineIndices}
            count={lineIndices.length}
            itemSize={1}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={new THREE.Color("#7c3aed")}
          opacity={0.32}
          transparent
          linewidth={1}
        />
      </lineSegments>
    </group>
  );
};

export const NeuralNetwork = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 768);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const count = isMobile ? 220 : 820;

  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 16], zoom: 55 }}
      >
        <Suspense fallback={null}>
          <OrthographicCamera makeDefault position={[0, 0, 20]} />
          <ambientLight intensity={0.9} />
          <Network count={count} />
        </Suspense>
      </Canvas>
    </div>
  );
};

