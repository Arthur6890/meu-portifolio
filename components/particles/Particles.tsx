"use client";
/* eslint-disable react-hooks/refs, react-hooks/purity, react-hooks/immutability --
   Imperative three.js on purpose: the point buffers are mutated every frame. React Compiler is not enabled. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { buildShapes, shapeNames, shapeOpacity, type ShapeName } from "./shapes";

const vertexShader = /* glsl */ `
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio / -mv.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, uOpacity * smoothstep(0.5, 0.15, d));
  }
`;

const REPEL_RADIUS = 0.9;

function Cloud({ shapeRef, reduced }: { shapeRef: RefObject<ShapeName>; reduced: boolean }) {
  const { viewport, camera, pointer, invalidate } = useThree();
  const mobile = viewport.width < 6;
  const count = mobile ? 1800 : 4000;
  // On phones every shape except the hero sphere sits behind text, so keep it quieter.
  const opacityFor = (shape: ShapeName) => shapeOpacity[shape] * (mobile && shape !== "sphere" ? 0.6 : 1);

  // Visible size of the z = 0 plane, independent of the camera's current distance.
  const plane = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  // Rebuild only when the layout really changes, not on every render.
  const widthKey = Math.round(plane.width * 10);
  const heightKey = Math.round(plane.height * 10);
  const shapes = useMemo(
    () => buildShapes(count, { width: widthKey / 10, height: heightKey / 10, mobile }),
    [count, mobile, widthKey, heightKey],
  );

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(shapes[shapeRef.current].slice(), 3));
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) scales[i] = 0.5 + Math.random();
    g.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    return g;
  }, [shapes, count, shapeRef]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uSize: { value: mobile ? 22 : 26 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
          uColor: { value: new THREE.Color("#36bcf7") },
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

    g.rotation.y += (pointer.x * 0.25 - g.rotation.y) * k;
    g.rotation.x += (-pointer.y * 0.15 - g.rotation.x) * k;

    // Pointer position on the z = 0 plane, in the cloud's own coordinates.
    local.set((pointer.x * plane.width) / 2, (pointer.y * plane.height) / 2, 0);
    g.worldToLocal(local);
    const r2 = REPEL_RADIUS * REPEL_RADIUS;

    for (let i = 0; i < pos.length; i += 3) {
      let tx = target[i] + Math.sin(t * 0.6 + i) * 0.03;
      let ty = target[i + 1] + Math.cos(t * 0.5 + i) * 0.03;
      const dx = tx - local.x;
      const dy = ty - local.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < r2 && d2 > 1e-6) {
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
  const shapeRef = useRef<ShapeName>("sphere");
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
