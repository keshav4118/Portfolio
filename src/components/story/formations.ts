import * as THREE from "three";
import type { FormationKey } from "./chapters";

/** Deterministic per-index noise — identical every render and across SSR. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Evenly distributed point on a unit sphere (Fibonacci lattice). */
function fibonacci(i: number, count: number, out: THREE.Vector3) {
  const y = 1 - (i / (count - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN * i;
  return out.set(Math.cos(theta) * r, y, Math.sin(theta) * r);
}

/* -------------------------------------------------------------------------- */
/*  Each formation writes `count` xyz triples into `out`.                      */
/*  All of them are pure functions of the index — no Math.random at runtime.   */
/* -------------------------------------------------------------------------- */

function core(out: Float32Array, count: number) {
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    fibonacci(i, count, v).multiplyScalar(1.55 + rand(i) * 0.25);
    v.toArray(out, i * 3);
  }
}

function strain(out: Float32Array, count: number) {
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    fibonacci(i, count, v);
    // squashed on Y and pulled outward in noisy spikes — the core under load
    const spike = 1.5 + rand(i + 0.3) * 1.4;
    v.multiply(new THREE.Vector3(spike, spike * 0.55, spike));
    v.toArray(out, i * 3);
  }
}

function constellation(out: Float32Array, count: number) {
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    // five loose clusters — one per toolkit group
    const cluster = i % 5;
    const ca = (cluster / 5) * Math.PI * 2;
    fibonacci(i, count, v).multiplyScalar(0.65 + rand(i) * 0.5);
    v.x += Math.cos(ca) * 3.1;
    v.z += Math.sin(ca) * 3.1;
    v.y += (rand(i + 0.7) - 0.5) * 2.4;
    v.toArray(out, i * 3);
  }
}

function helix(out: Float32Array, count: number) {
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const a = t * Math.PI * 7 + strand;
    const r = 1.5 + rand(i) * 0.14;
    out[i * 3] = Math.cos(a) * r;
    out[i * 3 + 1] = (t - 0.5) * 7.2;
    out[i * 3 + 2] = Math.sin(a) * r;
  }
}

function lattice(out: Float32Array, count: number) {
  const side = Math.ceil(Math.cbrt(count));
  const step = 4.6 / (side - 1);
  for (let i = 0; i < count; i++) {
    const x = i % side;
    const y = Math.floor(i / side) % side;
    const z = Math.floor(i / (side * side)) % side;
    const jitter = 0.1;
    out[i * 3] = -2.3 + x * step + (rand(i) - 0.5) * jitter;
    out[i * 3 + 1] = -2.3 + y * step + (rand(i + 0.4) - 0.5) * jitter;
    out[i * 3 + 2] = -2.3 + z * step + (rand(i + 0.8) - 0.5) * jitter;
  }
}

function orbit(out: Float32Array, count: number) {
  for (let i = 0; i < count; i++) {
    const ring = i % 3;
    const a = rand(i) * Math.PI * 2;
    const r = 1.9 + ring * 0.85 + rand(i + 0.2) * 0.12;
    const tilt = (ring - 1) * 0.42;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    out[i * 3] = x;
    out[i * 3 + 1] = z * Math.sin(tilt) + (rand(i + 0.5) - 0.5) * 0.16;
    out[i * 3 + 2] = z * Math.cos(tilt);
  }
}

function crystal(out: Float32Array, count: number) {
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    // three ordered concentric shells — structure, not scatter
    const shell = i % 3;
    fibonacci(i, count, v).multiplyScalar(1.15 + shell * 0.72);
    v.toArray(out, i * 3);
  }
}

function converge(out: Float32Array, count: number) {
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    fibonacci(i, count, v).multiplyScalar(0.9 + rand(i) * 0.12);
    v.toArray(out, i * 3);
  }
}

const BUILDERS: Record<FormationKey, (out: Float32Array, count: number) => void> = {
  core,
  strain,
  constellation,
  helix,
  lattice,
  orbit,
  crystal,
  converge,
};

/** Builds every formation once, up front. Called inside a useMemo. */
export function buildFormations(count: number) {
  const result = {} as Record<FormationKey, Float32Array>;
  for (const key of Object.keys(BUILDERS) as FormationKey[]) {
    const arr = new Float32Array(count * 3);
    BUILDERS[key](arr, count);
    result[key] = arr;
  }
  return result;
}
