"use client";

/*
 * This file is a WebGL render loop, not a React render tree.
 *
 * `useFrame` runs up to 60 times a second outside React's reconciler and
 * animates three.js objects by mutating them in place — that is r3f's
 * documented model, and the only one that does not allocate a new Vector3,
 * Color and 7,200-element Float32Array on every single frame. The React
 * Compiler's immutability rules assume values from hooks are read-only, which
 * is right everywhere else in this codebase and wrong here, so they are turned
 * off for this file alone. Every mutation below is confined to `useFrame`.
 */
/* eslint-disable react-hooks/immutability */

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Billboard,
  Environment,
  Icosahedron,
  Lightformer,
  MeshDistortMaterial,
  Text,
  Torus,
} from "@react-three/drei";
import * as THREE from "three";
import { CHAPTERS, type FormationKey } from "./chapters";

/** troika's Text exposes these outside three's material model. */
type TroikaText = THREE.Mesh & { fillOpacity: number; outlineOpacity: number };
import { buildFormations } from "./formations";
import { story } from "./storyState";
import { techSphere } from "@/data/site";

/**
 * Particle ceiling — ui-ux-pro-max threejs rule: start at 3000, profile before
 * raising. Phones get a third of that and a lower pixel ratio: the field is
 * atmosphere there, not the subject, and a mid-range Android should not be
 * asked to shade 2,400 additive points every frame.
 */
const COUNT_DESKTOP = 2400;
const COUNT_MOBILE = 800;
const isSmallScreen = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;

const FORMATION_ORDER: FormationKey[] = CHAPTERS.map((c) => c.formation);
const ACCENTS = CHAPTERS.map((c) => new THREE.Color(c.accent));
const CAMERAS = CHAPTERS.map((c) => new THREE.Vector3(...c.camera));

/** Chapter position, clamped, plus the blend factor between it and the next. */
function chapterSpan() {
  const raw = THREE.MathUtils.clamp(story.chapter, 0, CHAPTERS.length - 1);
  const from = Math.floor(raw);
  const to = Math.min(from + 1, CHAPTERS.length - 1);
  // ease the blend so formations settle inside a chapter instead of always drifting
  const t = THREE.MathUtils.smoothstep(raw - from, 0, 1);
  return { from, to, t };
}

/* -------------------------------------------------------------------------- */
/*  Particle field — morphs between the eight formations                       */
/* -------------------------------------------------------------------------- */

function Constellation() {
  const points = useRef<THREE.Points>(null!);
  const material = useRef<THREE.PointsMaterial>(null!);

  const count = useMemo(() => (isSmallScreen() ? COUNT_MOBILE : COUNT_DESKTOP), []);
  const formations = useMemo(() => buildFormations(count), [count]);
  // the live buffer the GPU reads, plus a scratch target we lerp toward
  const live = useMemo(() => new Float32Array(formations.core), [formations]);
  const target = useMemo(() => new Float32Array(count * 3), [count]);
  const color = useMemo(() => new THREE.Color(CHAPTERS[0].accent), []);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(live, 3));
    return g;
  }, [live]);

  useFrame((state, delta) => {
    if (!points.current || story.reduced) return;
    const { from, to, t } = chapterSpan();

    const a = formations[FORMATION_ORDER[from]];
    const b = formations[FORMATION_ORDER[to]];

    // resolve the blended target, then damp the live buffer toward it so the
    // morph keeps a little inertia rather than snapping to the scrollbar
    for (let i = 0; i < target.length; i++) {
      target[i] = a[i] + (b[i] - a[i]) * t;
      live[i] = THREE.MathUtils.damp(live[i], target[i], 2.6, delta);
    }
    geometry.attributes.position.needsUpdate = true;

    points.current.rotation.y += delta * 0.045;
    points.current.rotation.x = THREE.MathUtils.damp(
      points.current.rotation.x,
      -story.pointerY * 0.14,
      2,
      delta,
    );

    if (material.current) {
      color.copy(ACCENTS[from]).lerp(ACCENTS[to], t);
      material.current.color.copy(color);
    }
    void state;
  });

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={material}
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0.82}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* -------------------------------------------------------------------------- */
/*  Core — the through-line of the whole story                                 */
/* -------------------------------------------------------------------------- */

const CORE_EMISSIVE = new THREE.Color("#4c1d95");

function Core() {
  const group = useRef<THREE.Group>(null!);
  const solid = useRef<THREE.Mesh>(null!);
  const wire = useRef<THREE.Mesh>(null!);
  const material = useRef<React.ComponentRef<typeof MeshDistortMaterial>>(null!);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { from, to, t: blend } = chapterSpan();

    const scale = THREE.MathUtils.lerp(
      CHAPTERS[from].coreScale,
      CHAPTERS[to].coreScale,
      blend,
    );
    const distort = THREE.MathUtils.lerp(
      CHAPTERS[from].distort,
      CHAPTERS[to].distort,
      blend,
    );

    if (group.current) {
      group.current.scale.setScalar(
        THREE.MathUtils.damp(group.current.scale.x, scale, 3, delta),
      );
    }
    if (solid.current) {
      solid.current.rotation.y = t * 0.16;
      solid.current.rotation.z = Math.sin(t * 0.2) * 0.12;
    }
    if (wire.current) {
      wire.current.rotation.y = -t * 0.1;
      wire.current.rotation.x = t * 0.06;
      wire.current.scale.setScalar(1.22 + Math.sin(t * 0.7) * 0.03);
    }
    if (material.current) {
      material.current.distort = THREE.MathUtils.damp(
        material.current.distort,
        distort,
        3,
        delta,
      );
      color.copy(ACCENTS[from]).lerp(ACCENTS[to], blend);
      material.current.emissive
        .copy(CORE_EMISSIVE)
        .lerp(color, 0.45)
        .multiplyScalar(0.85);
    }
  });

  return (
    <group ref={group}>
      <Icosahedron ref={solid} args={[1, 24]}>
        <MeshDistortMaterial
          ref={material}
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
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.28} />
      </Icosahedron>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Orbit rings — tilt and fade with the chapter                               */
/* -------------------------------------------------------------------------- */

function Rings() {
  const a = useRef<THREE.Mesh>(null!);
  const b = useRef<THREE.Mesh>(null!);
  const matA = useRef<THREE.MeshBasicMaterial>(null!);
  const matB = useRef<THREE.MeshBasicMaterial>(null!);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { from, to, t: blend } = chapterSpan();
    color.copy(ACCENTS[from]).lerp(ACCENTS[to], blend);

    // rings recede while the field is spread out, return as it converges
    const spread = CHAPTERS[from].coreScale;
    const fade = THREE.MathUtils.clamp(spread * 0.8, 0.12, 0.6);

    if (a.current) {
      a.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.16;
      a.current.rotation.z = t * 0.24;
    }
    if (b.current) {
      b.current.rotation.x = Math.PI / 1.7;
      b.current.rotation.y = -t * 0.19;
    }
    if (matA.current) {
      matA.current.color.copy(color);
      matA.current.opacity = THREE.MathUtils.damp(matA.current.opacity, fade, 2, delta);
    }
    if (matB.current) {
      matB.current.color.copy(color);
      matB.current.opacity = THREE.MathUtils.damp(
        matB.current.opacity,
        fade * 0.6,
        2,
        delta,
      );
    }
  });

  return (
    <>
      <Torus ref={a} args={[2.05, 0.008, 12, 128]}>
        <meshBasicMaterial ref={matA} color="#22d3ee" transparent opacity={0.5} />
      </Torus>
      <Torus ref={b} args={[2.5, 0.006, 12, 128]}>
        <meshBasicMaterial ref={matB} color="#d946ef" transparent opacity={0.35} />
      </Torus>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tech labels — only legible during the toolkit chapter                      */
/* -------------------------------------------------------------------------- */

const TOOLKIT_CHAPTER = CHAPTERS.findIndex((c) => c.id === "toolkit");
const LABEL_PALETTE = ["#22d3ee", "#8b5cf6", "#d946ef", "#38bdf8", "#a78bfa"];

function TechLabels() {
  const group = useRef<THREE.Group>(null!);
  // troika renders text with its own shader — material.opacity does nothing,
  // so the fade has to go through fillOpacity/outlineOpacity on each instance
  const labels = useRef<TroikaText[]>([]);

  const words = useMemo(() => {
    const count = techSphere.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const radius = 2.6;
    return techSphere.map((label, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        label,
        color: LABEL_PALETTE[i % LABEL_PALETTE.length],
        position: new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius,
          Math.sin(theta) * r * radius,
        ),
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    // legible only while the toolkit chapter is on screen; gone well before
    // the neighbouring chapters' copy arrives
    const distance = Math.abs(story.chapter - TOOLKIT_CHAPTER);
    const visible = 1 - THREE.MathUtils.smoothstep(distance, 0.15, 0.6);

    group.current.visible = visible > 0.02;
    if (!group.current.visible) return;

    group.current.rotation.y += delta * 0.1;

    for (const text of labels.current) {
      if (!text) continue;
      text.fillOpacity = visible;
      text.outlineOpacity = visible;
    }
    void state;
  });

  return (
    <group ref={group}>
      {words.map((w, i) => (
        <Billboard key={w.label} position={w.position}>
          <Text
            font="/demos/apex-finish/fonts/BarlowCondensed-ExtraBoldItalic.ttf"
            ref={(node) => {
              if (node) labels.current[i] = node as unknown as TroikaText;
            }}
            fontSize={0.22}
            color={w.color}
            anchorX="center"
            anchorY="middle"
            fillOpacity={0}
            outlineWidth={0.008}
            outlineColor="#04040a"
            outlineOpacity={0}
          >
            {w.label}
          </Text>
        </Billboard>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Camera rig — scripted path, scrubbed by scroll (never OrbitControls)       */
/* -------------------------------------------------------------------------- */

function CameraRig() {
  const { camera, viewport } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const origin = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state, delta) => {
    const { from, to, t } = chapterSpan();
    target.copy(CAMERAS[from]).lerp(CAMERAS[to], t);

    // pointer parallax, kept small so it reads as depth not drift
    const px = (story.pointerX * viewport.width) / 90;
    const py = (story.pointerY * viewport.height) / 90;
    target.x += px;
    target.y += py;

    if (story.reduced) {
      camera.position.copy(CAMERAS[0]);
    } else {
      // damping is the scrub — continuous, never a snap on enter/leave
      camera.position.x = THREE.MathUtils.damp(camera.position.x, target.x, 2.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, target.y, 2.2, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, target.z, 2.2, delta);
    }
    camera.lookAt(origin);
    void state;
  });

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Lights follow the chapter accent                                           */
/* -------------------------------------------------------------------------- */

function ChapterLights() {
  const key = useRef<THREE.PointLight>(null!);
  const fill = useRef<THREE.PointLight>(null!);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const { from, to, t } = chapterSpan();
    color.copy(ACCENTS[from]).lerp(ACCENTS[to], t);
    key.current?.color.copy(color);
    fill.current?.color.copy(color).offsetHSL(0.42, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#8b5cf6", "#04040a", 0.9]} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#a78bfa" />
      <pointLight ref={key} position={[-5, -3, -4]} intensity={1.6} color="#22d3ee" />
      <pointLight ref={fill} position={[4, -2, 3]} intensity={1.2} color="#d946ef" />
      <spotLight position={[0, 4, 3]} angle={0.6} penumbra={1} intensity={2} color="#22d3ee" />
    </>
  );
}

/* -------------------------------------------------------------------------- */

export default function StoryCanvas({ reduced }: { reduced: boolean }) {
  return (
    <Canvas
      camera={{ position: CHAPTERS[0].camera, fov: 45 }}
      dpr={isSmallScreen() ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // one static frame under reduced motion — the story still reads, it just
      // stops moving. R3F disposes geometries and materials on unmount.
      frameloop={reduced ? "demand" : "always"}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ChapterLights />
        <CameraRig />

        <Core />
        <Rings />
        <Constellation />
        <TechLabels />

        <Environment resolution={256} frames={1}>
          <Lightformer intensity={5} color="#22d3ee" position={[0, 3.5, -4]} scale={[12, 3, 1]} />
          <Lightformer intensity={4} color="#d946ef" position={[-5, -1.5, -2]} scale={[9, 2.5, 1]} />
          <Lightformer intensity={3} color="#8b5cf6" position={[5, 2, 2]} scale={[7, 5, 1]} />
          <Lightformer intensity={2} color="#ffffff" position={[0, -4, 1]} scale={[8, 2, 1]} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
