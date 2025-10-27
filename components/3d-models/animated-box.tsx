"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type { Mesh } from "three"

interface AnimatedBoxProps {
  position?: [number, number, number]
  scale?: number
  color?: string
}

export function AnimatedBox({ position = [0, 0, 0], scale = 1, color = "#00ffff" }: AnimatedBoxProps) {
  const meshRef = useRef<Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhongMaterial color={color} emissive={color} wireframe={false} />
    </mesh>
  )
}
