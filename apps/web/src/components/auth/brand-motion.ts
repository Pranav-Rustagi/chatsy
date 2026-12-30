export const CIRCLE_R = 58;
export const RING_R = 300;
export const LOOP = 10;

export const anchors = {
  b: { x: 300, y: 125 },
  c: { x: 466, y: 246 },
  d: { x: 403, y: 442 },
  e: { x: 197, y: 442 },
  a: { x: 134, y: 246 },
} as const;

export type PersonId = keyof typeof anchors;
export const order: PersonId[] = ["b", "c", "d", "e", "a"];

const wander = {
  b: { tx: 13, ty: 16, px: 0.4, py: 2.1 },
  c: { tx: 17, ty: 12, px: 1.7, py: 0.3 },
  d: { tx: 11, ty: 18, px: 3.1, py: 1.2 },
  e: { tx: 19, ty: 14, px: 4.4, py: 2.8 },
  a: { tx: 15, ty: 20, px: 5.2, py: 3.9 },
} as const;

const AX = 10;
const AY = 8;
const TAU = Math.PI * 2;

export function offset(id: PersonId, t: number, scale = 1) {
  const w = wander[id];
  return {
    x: AX * scale * Math.sin((TAU * t) / w.tx + w.px),
    y: AY * scale * Math.sin((TAU * t) / w.ty + w.py),
  };
}

export function position(id: PersonId, t: number, scale = 1) {
  const o = offset(id, t, scale);
  return { x: anchors[id].x + o.x, y: anchors[id].y + o.y };
}

export const links: { from: PersonId; to: PersonId; bow: number }[] = [
  { from: "b", to: "c", bow: 26 },
  { from: "c", to: "d", bow: -22 },
  { from: "d", to: "e", bow: 18 },
  { from: "e", to: "a", bow: -24 },
  { from: "a", to: "b", bow: 28 },
  { from: "b", to: "d", bow: -34 },
  { from: "a", to: "c", bow: 30 },
];

export type Point = { x: number; y: number };

export function control(
  a: Point,
  b: Point,
  bow: number,
  t: number,
  index: number,
): Point {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const drift = 1 + 0.35 * Math.sin((TAU * t) / (9 + index) + index * 1.3);
  return {
    x: mx + (-dy / len) * bow * drift,
    y: my + (dx / len) * bow * drift,
  };
}

export function linkPath(
  a: Point,
  b: Point,
  bow: number,
  t: number,
  index: number,
) {
  const c = control(a, b, bow, t, index);
  const edge = (p: Point) => {
    const dx = c.x - p.x;
    const dy = c.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const r = CIRCLE_R - 2;
    return { x: p.x + (dx / len) * r, y: p.y + (dy / len) * r };
  };
  const s = edge(a);
  const e = edge(b);
  return {
    d: `M${s.x.toFixed(1)} ${s.y.toFixed(1)}Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`,
    s,
    c,
    e,
  };
}

export function quadAt(s: Point, c: Point, e: Point, u: number): Point {
  const v = 1 - u;
  return {
    x: v * v * s.x + 2 * v * u * c.x + u * u * e.x,
    y: v * v * s.y + 2 * v * u * c.y + u * u * e.y,
  };
}

export const sends: { from: PersonId; to: PersonId; at: number }[] = [
  { from: "a", to: "b", at: 0.3 },
  { from: "b", to: "c", at: 2.3 },
  { from: "c", to: "b", at: 3.7 },
  { from: "d", to: "e", at: 5.3 },
  { from: "e", to: "d", at: 7.3 },
];
export const SEND_DURATION = 1.3;
