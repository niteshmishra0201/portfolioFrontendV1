"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export const PlaceholderScene = () => {
  return (
    <div className="h-64 w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 4, 4]} intensity={1.2} />
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#22d3ee" wireframe />
        </mesh>
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  );
};

