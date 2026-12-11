"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COLS = 28;
const ROWS = 12;
const COUNT = COLS * ROWS;

function createWaveBase() {
  const base = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const pink = new THREE.Color("#ec4899");
  const red = new THREE.Color("#ef4444");
  const rose = new THREE.Color("#fb7185");

  let idx = 0;
  for (let ix = 0; ix < COLS; ix++) {
    for (let iz = 0; iz < ROWS; iz++) {
      const x = (ix - COLS / 2) * 0.42;
      const z = (iz - ROWS / 2) * 0.42;
      base[idx * 3] = x;
      base[idx * 3 + 1] = 0;
      base[idx * 3 + 2] = z;

      const t = ix / COLS;
      const c = t < 0.45 ? pink : t < 0.8 ? red : rose;
      colors[idx * 3] = c.r;
      colors[idx * 3 + 1] = c.g;
      colors[idx * 3 + 2] = c.b;
      idx++;
    }
  }
  return { base, colors };
}

const { base: WAVE_BASE, colors: WAVE_COLORS } = createWaveBase();

function WavePoints() {
  const pointsRef = useRef<THREE.Points>(null);

  const livePositions = useMemo(() => new Float32Array(WAVE_BASE), []);

  useFrame((state) => {
    const geom = pointsRef.current?.geometry;
    if (!geom) return;

    const posAttr = geom.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < COUNT; i++) {
      const x = WAVE_BASE[i * 3];
      const z = WAVE_BASE[i * 3 + 2];
      arr[i * 3 + 1] =
        Math.sin(x * 0.65 + t * 1.45) * 0.24 +
        Math.cos(z * 0.8 + t * 1.1) * 0.18;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} position={[0, -0.5, 0]} rotation={[0.25, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[livePositions, 3]} />
        <bufferAttribute attach="attributes-color" args={[WAVE_COLORS, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.055}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function ThreeAccentCanvas() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-75"
    >
      <Canvas
        camera={{ position: [0, 1.4, 5.2], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <WavePoints />
      </Canvas>
    </div>
  );
}
