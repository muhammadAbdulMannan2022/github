"use client";

import dynamic from "next/dynamic";
import React, { useRef } from "react";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

const DynamicCarModel = dynamic(
  () => import("./car-model").then((mod) => mod.CarModel),
  {
    ssr: false,
    loading: () => null,
  }
);

export function CarScene() {
  const sceneRef = useRef<THREE.Group>(null);

  return (
    <group ref={sceneRef}>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5}>
        <object3D />
      </directionalLight>
      <pointLight position={[-10, -10, -5]} intensity={1}>
        <object3D />
      </pointLight>

      {/* Environment */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* Car Model */}
      <group position={[0, -2, 0]} scale={2}>
        <DynamicCarModel />
      </group>

      {/* Controls */}
      <OrbitControls
        makeDefault
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        zoomSpeed={0.5}
        panSpeed={0.5}
        rotateSpeed={0.5}
      />
    </group>
  );
}
