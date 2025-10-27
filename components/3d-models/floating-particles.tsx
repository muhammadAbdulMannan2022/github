"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import type * as THREE from "three";

export function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const temp = new Float32Array(500 * 3);
    for (let i = 0; i < 500 * 3; i += 3) {
      temp[i] = (Math.random() - 0.5) * 10;
      temp[i + 1] = (Math.random() - 0.5) * 10;
      temp[i + 2] = (Math.random() - 0.5) * 10;
    }
    return temp;
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.0001;
      pointsRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <Points
      ref={pointsRef}
      positions={particles}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        color="#00ffff"
        size={0.09}
        sizeAttenuation={true}
      />
    </Points>
  );
}
