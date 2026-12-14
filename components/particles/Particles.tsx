"use client";
/* eslint-disable react-hooks/refs, react-hooks/purity, react-hooks/immutability --
   Imperative three.js on purpose: the point buffers are mutated every frame. React Compiler is not enabled. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { laneSpans } from "@/app/[lang]/data";
import { buildShapes, LANES, shapeNames, shapeOpacity, type ShapeName } from "./shapes";

const vertexShader = /* glsl */ `
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio / -mv.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, uOpacity * smoothstep(0.5, 0.15, d));
  }
`;

const REPEL_RADIUS = 0.9;
const laneVars = ["--lane-cit", "--lane-qive", "--lane-uwa", "--lane-flash", "--lane-ufmg"];

const LANE_GAP = 28; // px, same as the labels in page.module.scss

// Where the hero's empty lanes column sits, on the z = 0 plane at scroll 0. Phones have no column.
function laneLayout(plane: { width: number; height: number }) {
  const r = document.querySelector("[data-lanes]")?.getBoundingClientRect();
  const inHero = !!r && r.width > 0;
  const vw = document.documentElement.clientWidth; // the canvas stops at the scrollbar
  const vh = window.innerHeight;
  const center = inHero ? r.left + r.width / 2 : -100;
  const top = inHero ? r.top + window.scrollY : 0;
  const bottom = inHero ? r.bottom + window.scrollY : vh;
  const toY = (f: number) => (0.5 - (top + f * (bottom - top)) / vh) * plane.height;
  return {
    inHero,
    laneX: Array.from({ length: LANES }, (_, k) => ((center + (k - (LANES - 1) / 2) * LANE_GAP) / vw - 0.5) * plane.width),
    laneY: laneSpans.map(([t, b]) => [toY(t), toY(b)] as [number, number]),
  };
}

// Points per lane follow its length, with a floor so a short job still reads as a line.
function assignLanes(n: number) {
  const w = laneSpans.map(([t, b]) => Math.max(b - t, 0.06));
  const sum = w.reduce((a, b) => a + b, 0);
  const out = new Uint8Array(n);
  let k = 0;
  let edge = (w[0] / sum) * n;
  for (let i = 0; i < n; i++) {
    while (i >= edge && k < LANES - 1) edge += (w[++k] / sum) * n;
    out[i] = k;
  }
  return out;
}

function Cloud({ shapeRef, reduced }: { shapeRef: RefObject<ShapeName>; reduced: boolean }) {
  const { viewport, camera, pointer, invalidate } = useThree();
  const mobile = viewport.width < 6;
  const count = mobile ? 1800 : 4000;
  // Phones have no lanes column, so the hero shows no lanes; elsewhere the cloud sits behind text.
  const opacityFor = (shape: ShapeName) => (mobile && shape === "lanes" ? 0 : shapeOpacity[shape] * (mobile ? 0.6 : 1));

  // Visible size of the z = 0 plane, independent of the camera's current distance.
  const plane = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  // Rebuild only when the layout really changes, not on every render.
  const widthKey = Math.round(plane.width * 10);
  const heightKey = Math.round(plane.height * 10);
  const laneOf = useMemo(() => assignLanes(count), [count]);
  const layout = useMemo(
    () => laneLayout({ width: widthKey / 10, height: heightKey / 10 }),
    [widthKey, heightKey],
  );
  const shapes = useMemo(
    () => buildShapes(count, { width: widthKey / 10, height: heightKey / 10, mobile, laneOf, ...layout }),
    [count, mobile, widthKey, heightKey, laneOf, layout],
  );

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(shapes[shapeRef.current].slice(), 3));
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) scales[i] = 0.5 + Math.random();
    g.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    // Point i keeps its employer's colour in every shape.
    const css = getComputedStyle(document.documentElement);
    const palette = laneVars.map((v) => new THREE.Color(css.getPropertyValue(v).trim() || "#ff4f9a"));
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) palette[laneOf[i]].toArray(colors, i * 3);
    g.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [shapes, count, shapeRef, laneOf]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uSize: { value: mobile ? 20 : 17 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
          uOpacity: { value: opacityFor(shapeRef.current) },
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- opacity is only the starting value
    [mobile, shapeRef],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);
  useEffect(() => invalidate(), [geometry, invalidate]);

  const group = useRef<THREE.Group>(null);
  const local = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const target = shapes[shapeRef.current];
    const pos = geometry.attributes.position.array as Float32Array;
    const uOpacity = material.uniforms.uOpacity;

    if (reduced) {
      pos.set(target);
      uOpacity.value = opacityFor(shapeRef.current);
      geometry.attributes.position.needsUpdate = true;
      return;
    }

    const k = 1 - Math.exp(-delta * 2.2);
    const t = state.clock.elapsedTime;
    const flowing = shapeRef.current === "lanes";

    // The lanes stay flat and scroll with the hero so they keep lining up with their labels.
    g.rotation.y += ((flowing ? 0 : pointer.x * 0.25) - g.rotation.y) * k;
    g.rotation.x += ((flowing ? 0 : -pointer.y * 0.15) - g.rotation.x) * k;
    const scrolled = (window.scrollY / window.innerHeight) * plane.height;
    g.position.y = flowing ? scrolled : g.position.y + (0 - g.position.y) * k;

    // Pointer position on the z = 0 plane, in the cloud's own coordinates.
    local.set((pointer.x * plane.width) / 2, (pointer.y * plane.height) / 2, 0);
    g.worldToLocal(local);
    const r2 = REPEL_RADIUS * REPEL_RADIUS;

    for (let i = 0; i < pos.length; i += 3) {
      let tx = target[i] + Math.sin(t * 0.6 + i) * 0.03;
      let ty = target[i + 1] + Math.cos(t * 0.5 + i) * 0.03;
      if (flowing) {
        // Work flows down each lane, from its end date back to its start, and wraps.
        const [top, bottom] = layout.laneY[laneOf[i / 3]];
        const len = top - bottom;
        ty = bottom + ((((ty - bottom - t * 0.12) % len) + len) % len);
        if (Math.abs(ty - pos[i + 1]) > len / 2) pos[i + 1] = ty;
      }
      const dx = tx - local.x;
      const dy = ty - local.y;
      const d2 = dx * dx + dy * dy;
      if (!flowing && d2 < r2 && d2 > 1e-6) {
        const push = (1 - d2 / r2) * 0.45;
        const d = Math.sqrt(d2);
        tx += (dx / d) * push;
        ty += (dy / d) * push;
      }
      pos[i] += (tx - pos[i]) * k;
      pos[i + 1] += (ty - pos[i + 1]) * k;
      pos[i + 2] += (target[i + 2] - pos[i + 2]) * k;
    }
    geometry.attributes.position.needsUpdate = true;
    uOpacity.value += (opacityFor(shapeRef.current) - uOpacity.value) * k;
  });

  return (
    <group ref={group}>
      <points geometry={geometry} material={material} />
    </group>
  );
}

// Each section declares its shape with data-shape; the one crossing the middle of the screen wins.
export default function Particles() {
  const shapeRef = useRef<ShapeName>("lanes");
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const invalidateRef = useRef<() => void>(() => {});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const shape = (entry.target as HTMLElement).dataset.shape as ShapeName;
          if (entry.isIntersecting && shapeNames.includes(shape)) {
            shapeRef.current = shape;
            invalidateRef.current();
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-shape]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Canvas
      aria-hidden
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.5]}
      frameloop={reduced ? "demand" : "always"}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ invalidate }) => {
        invalidateRef.current = invalidate;
      }}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      fallback={null}
    >
      <Cloud shapeRef={shapeRef} reduced={reduced} />
    </Canvas>
  );
}
