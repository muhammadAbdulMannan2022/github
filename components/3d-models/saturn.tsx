// @ts-nocheck
"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// Procedural texture for the planet with more detail
const createSaturnTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");

  if (context) {
    // Create a gradient for the base colors
    const gradient = context.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, "#FAD5A5");
    gradient.addColorStop(0.4, "#D4B996");
    gradient.addColorStop(0.6, "#C7A88A");
    gradient.addColorStop(1, "#B59B7C");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 1024, 512);

    // Add noise and finer bands
    for (let i = 0; i < 30; i++) {
      context.fillStyle = `rgba(${150 + Math.random() * 50}, ${
        130 + Math.random() * 40
      }, ${110 + Math.random() * 30}, ${Math.random() * 0.2})`;
      context.fillRect(0, Math.random() * 512, 1024, Math.random() * 15);
    }

    // Add some turbulence
    const imageData = context.getImageData(0, 0, 1024, 512);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 20;
      data[i] += noise;
      data[i + 1] += noise;
      data[i + 2] += noise;
    }
    context.putImageData(imageData, 0, 0);
  }

  return new THREE.CanvasTexture(canvas);
};

// Saturn Planet Component
function SaturnPlanet({ rotationSpeed = 0.01 }) {
  const planetRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => createSaturnTexture(), []);

  useFrame(() => {
    if (planetRef.current) {
      planetRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <mesh ref={planetRef} position={[0, 0, 0]}>
      <sphereGeometry args={[6, 256, 256]} />
      <meshStandardMaterial
        map={texture}
        emissive={"#111111"}
        emissiveIntensity={0.02}
        roughness={0.9}
        metalness={0.05}
      />
    </mesh>
  );
}

// Saturn Rings Component with moving particles
function SaturnRings() {
  const ringRef = useRef<THREE.Group>(null);

  const particleSystems = useMemo(() => {
    const systems = [];
    const ringData = [
      { inner: 7, outer: 8.5, count: 2500, color: "#D4C5B0", size: 0.06 },
      { inner: 8.7, outer: 10.5, count: 3500, color: "#C4B5A0", size: 0.04 },
      { inner: 10.7, outer: 12.5, count: 2000, color: "#9B8B7E", size: 0.03 },
    ];

    ringData.forEach((data) => {
      const positions = new Float32Array(data.count * 3);
      const particleData = [];

      for (let i = 0; i < data.count; i++) {
        const radius = Math.random() * (data.outer - data.inner) + data.inner;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.01 + Math.random() * 0.05;

        particleData.push({ radius, angle, speed });

        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 0.15; // A bit more vertical spread
        positions[i * 3 + 2] = Math.sin(angle) * radius;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      systems.push({ geometry, particleData, ...data });
    });

    return systems;
  }, []);

  useFrame(() => {
    particleSystems.forEach((system) => {
      const positions = system.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < system.count; i++) {
        const data = system.particleData[i];
        data.angle += data.speed * 0.015;

        positions[i * 3] = Math.cos(data.angle) * data.radius;
        positions[i * 3 + 2] = Math.sin(data.angle) * data.radius;
      }
      system.geometry.attributes.position.needsUpdate = true;
    });
  });

  return (
    // Adjusted rotation for a more side-on view
    <group ref={ringRef} rotation={[Math.PI * 2.2, 0.1, 0]}>
      {particleSystems.map((system, index) => (
        <points key={index} geometry={system.geometry}>
          <pointsMaterial
            attach="material"
            color={system.color}
            size={system.size}
            transparent
            opacity={0.7}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ))}
    </group>
  );
}

export function SaturnScene() {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (sceneRef.current) {
      // Subtle rotation of the whole scene for a more dynamic feel
      sceneRef.current.rotation.y =
        Math.sin(clock.getElapsedTime() * 0.1) * 0.1;
    }
  });

  return (
    // Group to control the overall scene rotation
    <group ref={sceneRef} rotation={[-0.2, 0, 0]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[50, 40, 50]} intensity={2.8} color="#FFFFFF" />
      <pointLight position={[-45, -35, 35]} intensity={1.5} color="#FFE4B5" />
      <pointLight position={[0, 0, 50]} intensity={1.0} color="#FFA500" />

      <Stars
        radius={700}
        depth={500}
        count={25000}
        factor={18}
        saturation={0.8}
        fade
        speed={0.5}
      />

      <group position={[0, 0, 0]}>
        <SaturnPlanet rotationSpeed={0.004} />
        <SaturnRings />
      </group>
    </group>
  );
}
