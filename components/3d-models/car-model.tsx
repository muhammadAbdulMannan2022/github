"use client";

import React, { useRef, Suspense } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function CarModel(props: { [key: string]: any }) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/car.glb");

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={group} {...props}>
      <primitive object={scene} dispose={null} />
    </group>
  );
}

useGLTF.preload("/car.glb");
