"use client";

import dynamic from "next/dynamic";

// three.js only loads in the browser, after the page is already readable.
const Particles = dynamic(() => import("./Particles"), { ssr: false });

export function ParticlesLoader() {
  return <Particles />;
}
