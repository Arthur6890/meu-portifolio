// Target positions (x, y, z per point) for each shape the particle cloud morphs into.

export const shapeNames = ["lanes", "field", "wave", "at"] as const;
export type ShapeName = (typeof shapeNames)[number];

// laneX / laneY: x and [top, bottom] y of each employer lane on the z = 0 plane; laneOf: lane of each point.
type Layout = { width: number; height: number; mobile: boolean; laneX: number[]; laneY: [number, number][]; laneOf: Uint8Array };

export const LANES = 5;

// Each job is a vertical stream whose length is its time span on the hero's time axis.
function lanes(n: number, laneX: number[], laneY: [number, number][], laneOf: Uint8Array) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const [top, bottom] = laneY[laneOf[i]];
    out[i * 3] = laneX[laneOf[i]] + (Math.random() - 0.5) * 0.015;
    out[i * 3 + 1] = bottom + Math.random() * (top - bottom);
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
  }
  return out;
}

function field(n: number, w: number, h: number) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    out[i * 3] = (Math.random() - 0.5) * w;
    out[i * 3 + 1] = (Math.random() - 0.5) * h;
    out[i * 3 + 2] = -1 - Math.random() * 4;
  }
  return out;
}

function wave(n: number, w: number, depth: number, cy: number) {
  const out = new Float32Array(n * 3);
  const cols = Math.ceil(Math.sqrt((n * w) / depth));
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const x = ((i % cols) / (cols - 1) - 0.5) * w;
    const z = (Math.floor(i / cols) / (rows - 1) - 0.5) * depth - 1.5;
    out[i * 3] = x;
    out[i * 3 + 1] = cy + Math.sin(x * 0.9) * 0.35 + Math.cos(z * 1.3 + x * 0.4) * 0.25;
    out[i * 3 + 2] = z;
  }
  return out;
}

// Samples points from a glyph drawn on an offscreen canvas.
function glyph(n: number, char: string, size: number, cx: number, cy: number) {
  const px = 200;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = px;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.font = `700 ${px * 0.9}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(char, px / 2, px / 2);
  const data = ctx.getImageData(0, 0, px, px).data;
  const filled: number[] = [];
  for (let i = 0; i < px * px; i++) if (data[i * 4 + 3] > 128) filled.push(i);

  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const p = filled[Math.floor(Math.random() * filled.length)];
    const gx = (p % px) + Math.random();
    const gy = Math.floor(p / px) + Math.random();
    out[i * 3] = cx + (gx / px - 0.5) * size;
    out[i * 3 + 1] = cy - (gy / px - 0.5) * size;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
  }
  return out;
}

// width/height are the visible size of the z = 0 plane in world units.
export function buildShapes(n: number, { width, height, mobile, laneX, laneY, laneOf }: Layout): Record<ShapeName, Float32Array> {
  return {
    lanes: lanes(n, laneX, laneY, laneOf),
    field: field(n, width * 1.6, height * 1.6),
    wave: wave(n, width * 1.4, 6, -height * 0.32),
    at: mobile ? glyph(n, "@", width * 0.8, 0, -height * 0.2) : glyph(n, "@", height * 0.75, width * 0.24, 0),
  };
}

// How visible the cloud is per shape: quieter where it sits behind body text.
export const shapeOpacity: Record<ShapeName, number> = { lanes: 0.5, field: 0.22, wave: 0.3, at: 0.55 };
