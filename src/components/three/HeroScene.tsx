"use client";

import { useMemo, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  MeshDistortMaterial,
  Torus,
  TorusKnot,
  Points,
  PointMaterial,
  Environment,
  Lightformer,
} from "@react-three/drei";
import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*  Core morphing orb                                                          */
/* -------------------------------------------------------------------------- */

function Core() {
  const mesh = useRef<THREE.Mesh>(null!);
  const wire = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.16;
      mesh.current.rotation.z = Math.sin(t * 0.2) * 0.12;
    }
    if (wire.current) {
      wire.current.rotation.y = -t * 0.1;
      wire.current.rotation.x = t * 0.06;
      const s = 1.22 + Math.sin(t * 0.7) * 0.03;
      wire.current.scale.setScalar(s);
    }
  });

  return (
    <group scale={0.92}>
      <Icosahedron ref={mesh} args={[1, 24]}>
        <MeshDistortMaterial
          color="#140f2e"
          emissive="#4c1d95"
          emissiveIntensity={0.45}
          roughness={0.08}
          metalness={1}
          distort={0.34}
          speed={1.3}
        />
      </Icosahedron>

      <Icosahedron ref={wire} args={[1, 2]}>
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.3}
        />
      </Icosahedron>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Orbiting rings                                                             */
/* -------------------------------------------------------------------------- */

function Rings() {
  const a = useRef<THREE.Mesh>(null!);
  const b = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (a.current) {
      a.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.16;
      a.current.rotation.z = t * 0.24;
    }
    if (b.current) {
      b.current.rotation.x = Math.PI / 1.7;
      b.current.rotation.y = -t * 0.19;
    }
  });

  return (
    <>
      <Torus ref={a} args={[2.05, 0.008, 12, 128]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} />
      </Torus>
      <Torus ref={b} args={[2.5, 0.006, 12, 128]}>
        <meshBasicMaterial color="#d946ef" transparent opacity={0.35} />
      </Torus>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Floating satellite geometry                                                */
/* -------------------------------------------------------------------------- */

function Satellites() {
  return (
    <>
      <Float speed={1.7} rotationIntensity={1.6} floatIntensity={1.2}>
        <TorusKnot position={[2.2, 1.35, -0.6]} args={[0.24, 0.075, 128, 20]}>
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.42}
            roughness={0.2}
            metalness={0.85}
          />
        </TorusKnot>
      </Float>

      <Float speed={1.25} rotationIntensity={2.1} floatIntensity={1}>
        <mesh position={[-2.1, -1.5, -0.5]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#d946ef"
            emissive="#d946ef"
            emissiveIntensity={0.3}
            roughness={0.25}
            metalness={0.8}
            flatShading
          />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[1.85, -1.75, 0.4]}>
          <dodecahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.35}
            roughness={0.3}
            metalness={0.7}
            flatShading
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={1.8} floatIntensity={0.9}>
        <mesh position={[-1.95, 1.85, 0.1]}>
          <tetrahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.28}
            roughness={0.3}
            metalness={0.75}
            flatShading
          />
        </mesh>
      </Float>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Starfield                                                                  */
/* -------------------------------------------------------------------------- */

/** Deterministic per-index noise — keeps the starfield identical across
 *  re-renders and between server and client. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function Starfield({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // spherical shell so stars surround the camera evenly
      const r = 7 + rand(i) * 12;
      const theta = rand(i + 0.37) * Math.PI * 2;
      const phi = Math.acos(2 * rand(i + 0.91) - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.014;
    ref.current.rotation.x = state.clock.elapsedTime * 0.006;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#a5b4fc"
        size={0.028}
        sizeAttenuation
        depthWrite={false}
        opacity={0.75}
      />
    </Points>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pointer parallax rig                                                       */
/* -------------------------------------------------------------------------- */

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const { viewport } = useThree();

  useFrame((state, delta) => {
    if (!group.current) return;
    const x = (state.pointer.x * viewport.width) / 46;
    const y = (state.pointer.y * viewport.height) / 46;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      x * 0.45,
      3,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -y * 0.35,
      3,
      delta,
    );
  });

  return <group ref={group}>{children}</group>;
}

/* -------------------------------------------------------------------------- */

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <hemisphereLight args={["#8b5cf6", "#04040a", 0.9]} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#a78bfa" />
        <pointLight position={[-5, -3, -4]} intensity={1.5} color="#22d3ee" />
        <pointLight position={[4, -2, 3]} intensity={1.2} color="#d946ef" />
        <spotLight position={[0, 4, 3]} angle={0.6} penumbra={1} intensity={2.2} color="#22d3ee" />

        <Rig>
          <Core />
          <Rings />
          <Satellites />
        </Rig>

        <Starfield />

        {/* studio built from lightformers — gives the metal something to reflect
            without downloading an HDR from a CDN */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            intensity={5}
            color="#22d3ee"
            position={[0, 3.5, -4]}
            scale={[12, 3, 1]}
          />
          <Lightformer
            intensity={4}
            color="#d946ef"
            position={[-5, -1.5, -2]}
            scale={[9, 2.5, 1]}
          />
          <Lightformer
            intensity={3}
            color="#8b5cf6"
            position={[5, 2, 2]}
            scale={[7, 5, 1]}
          />
          <Lightformer
            intensity={2}
            color="#ffffff"
            position={[0, -4, 1]}
            scale={[8, 2, 1]}
          />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
