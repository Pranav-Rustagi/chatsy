import { expect, it } from "vitest";
import {
  CIRCLE_R,
  RING_R,
  offset,
  order,
  position,
} from "@/components/auth/brand-motion";

const SCALE = 0.94;
const CENTER = { x: 300, y: 300 };

it("keeps people apart and inside the ring over a long time", () => {
  let minGap = Infinity;
  let maxReach = 0;
  for (let t = 0; t < 400; t += 0.25) {
    const pts = order.map((id) => position(id, t));
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        minGap = Math.min(
          minGap,
          (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) -
            2 * CIRCLE_R) *
            SCALE,
        );
      }
      const o = offset(order[i], t);
      expect(Math.hypot(o.x, o.y)).toBeLessThanOrEqual(13);
      maxReach = Math.max(
        maxReach,
        (Math.hypot(pts[i].x - CENTER.x, pts[i].y - CENTER.y) + CIRCLE_R) *
          SCALE,
      );
    }
  }
  expect(minGap).toBeGreaterThanOrEqual(24);
  expect(maxReach).toBeLessThanOrEqual(RING_R - 20);
});
