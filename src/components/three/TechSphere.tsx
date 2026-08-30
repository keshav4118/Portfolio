"use client";

import { useMemo, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import { techSphere } from "@/data/site";

const PALETTE = ["#22d3ee", "#8b5cf6", "#d946ef", "#38bdf8", "#a78bfa"];

function Word({
  position,
  children,
  color,
}: {
  position: THREE.Vector3;
  children: string;
  color: string;
}) {
  return (
    <Billboard position={position}>
      <Text
        fontSize={0.4}
        letterSpacing={-0.01}
        color={color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.008}
        outlineColor="#04040a"
      >
        {children}
      </Text>
    </Billboard>
  );
}

function Cloud({ radius = 4.1 }: { radius?: number }) {
  const group = useRef<THREE.Group>(null!);
  const { viewport } = useThree();

  // the sphere spans ~2.6 * radius once labels are drawn — shrink it so the
  // outermost words never clip on narrow viewports
  const fit = Math.min(1, viewport.width / (radius * 2.75));

  // Fibonacci sphere — even distribution, no clustering at the poles
  const words = useMemo(() => {
    const count = techSphere.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return techSphere.map((label, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        label,
        color: PALETTE[i % PALETTE.length],
        position: new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius,
          Math.sin(theta) * r * radius,
        ),
      };
    });
  }, [radius]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.4,
      2.5,
      delta,
    );
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      state.pointer.x * 0.16,
      2.5,
      delta,
    );
  });

  return (
    <group ref={group} scale={fit}>
      {words.map((w) => (
        <Word key={w.label} position={w.position} color={w.color}>
          {w.label}
        </Word>
      ))}
    </group>
  );
}

export default function TechSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10.5], fov: 48 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <fog attach="fog" args={["#04040a", 8, 17]} />
        <Cloud />
      </Suspense>
    </Canvas>
  );
}
