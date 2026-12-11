"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import * as THREE from "three";

const PARTICLE_COUNT = 300;
const positions = new Float32Array(PARTICLE_COUNT * 3);
const colors = new Float32Array(PARTICLE_COUNT * 3);
const colorPink = new THREE.Color("#ec4899");
const colorRed = new THREE.Color("#ef4444");
const colorWhite = new THREE.Color("#ffffff");

function seededValue(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  positions[i * 3] = (seededValue(i * 3 + 1) - 0.5) * 18;
  positions[i * 3 + 1] = (seededValue(i * 3 + 2) - 0.5) * 12;
  positions[i * 3 + 2] = (seededValue(i * 3 + 3) - 0.5) * 8 - 1;

  const pick = seededValue(i * 7 + 5);
  const color = pick < 0.42 ? colorPink : pick < 0.78 ? colorRed : colorWhite;

  colors[i * 3] = color.r;
  colors[i * 3 + 1] = color.g;
  colors[i * 3 + 2] = color.b;
}

function RouteReactiveParticles({
  pathname,
  pointerRef,
}: {
  pathname: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const particlesRef = useRef<THREE.Points>(null);
  const boostRef = useRef(0);

  useEffect(() => {
    boostRef.current = 1;
  }, [pathname]);

  useFrame((_state, delta) => {
    boostRef.current = Math.max(0, boostRef.current - delta * 1.4);
    const speedMultiplier = 1 + boostRef.current * 4.5;

    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.025 * delta * speedMultiplier;
      particlesRef.current.rotation.x += 0.01 * delta * speedMultiplier;
      particlesRef.current.position.x = THREE.MathUtils.lerp(
        particlesRef.current.position.x,
        pointerRef.current.x * 0.35,
        0.04
      );
      particlesRef.current.position.y = THREE.MathUtils.lerp(
        particlesRef.current.position.y,
        pointerRef.current.y * 0.25,
        0.04
      );
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.046}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function ThreeBackground() {
  const pathname = usePathname();
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 58 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        className="w-full h-full"
      >
        <RouteReactiveParticles pathname={pathname} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
