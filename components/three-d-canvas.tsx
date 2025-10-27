"use client";

import type React from "react";
import dynamic from "next/dynamic";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

interface ThreeDCanvasProps {
  children: React.ReactNode;
  className?: string;
}

function ThreeDCanvasInner({ children, className = "" }: ThreeDCanvasProps) {
  return (
    <Canvas
      className={className}
      camera={{ position: [0, 0, 25], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}

const ThreeDCanvas = dynamic(() => Promise.resolve(ThreeDCanvasInner), {
  ssr: false,
});

export default ThreeDCanvas;
