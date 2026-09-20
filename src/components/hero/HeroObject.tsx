"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { seeded } from "@/lib/utils";

/**
 * "Signal from noise" — a point cloud that resolves toward a sphere shell.
 * Deliberately cheap: one buffer, one draw call, no post-processing, and it is
 * only mounted on large fine-pointer screens.
 */
function Cloud() {
  const points = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const { positions, sizes } = useMemo(() => {
    const COUNT = 1800;
    const rand = seeded("hearsay-hero-field");
    const positions = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const r = 2.1 + Math.pow(rand(), 3) * 1.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      positions[i * 3 + 2] = r * Math.cos(phi);
      sizes[i] = rand() * 0.03 + 0.008;
    }
    return { positions, sizes };
  }, []);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y += delta * 0.055;
    p.rotation.x += delta * 0.016;
    const mx = (state.pointer.x * viewport.width) / 26;
    const my = (state.pointer.y * viewport.height) / 26;
    p.position.x += (mx - p.position.x) * 0.04;
    p.position.y += (my - p.position.y) * 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        sizeAttenuation
        color="#ff1f5a"
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroObject() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: false, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <Cloud />
    </Canvas>
  );
}
