"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  LOOP,
  SEND_DURATION,
  anchors,
  linkPath,
  links,
  offset,
  order,
  quadAt,
  sends,
  type PersonId,
  type Point,
} from "@/components/auth/brand-motion";
import {
  Arm,
  Bubble,
  Device,
  Laptop,
  Line,
  Torso,
  heads,
  t,
  type DeviceKind,
} from "@/components/auth/scene-parts";

type Person = {
  id: "a" | "b" | "c" | "d" | "e";
  x: number;
  y: number;
  skin: string;
  top: string;
  backdrop: string;
  device: DeviceKind;
  delay: number;
};

const people: Person[] = [
  {
    id: "b",
    x: anchors.b.x,
    y: anchors.b.y,
    skin: "#5e3720",
    top: "var(--fill)",
    backdrop: "var(--tint-border)",
    device: "tablet",
    delay: 0,
  },
  {
    id: "c",
    x: anchors.c.x,
    y: anchors.c.y,
    skin: "#f6d6bf",
    top: "#7f98ab",
    backdrop: "var(--pane)",
    device: "phone-m",
    delay: 1.4,
  },
  {
    id: "d",
    x: anchors.d.x,
    y: anchors.d.y,
    skin: "#d9a98a",
    top: "#8f9877",
    backdrop: "var(--tint-border)",
    device: "laptop",
    delay: 2.8,
  },
  {
    id: "e",
    x: anchors.e.x,
    y: anchors.e.y,
    skin: "#a86e44",
    top: "var(--focus)",
    backdrop: "var(--pane)",
    device: "phone-l",
    delay: 4.2,
  },
  {
    id: "a",
    x: anchors.a.x,
    y: anchors.a.y,
    skin: "#c98d62",
    top: "#c4825f",
    backdrop: "var(--tint-border)",
    device: "phone-s",
    delay: 5.6,
  },
];

function Avatar({ p, children }: { p: Person; children?: ReactNode }) {
  const Head = heads[p.id];
  const o = offset(p.id, 0);
  return (
    <g
      data-person={p.id}
      transform={`translate(${o.x.toFixed(2)} ${o.y.toFixed(2)})`}
    >
      <g transform={`translate(${p.x} ${p.y}) scale(0.63)`}>
        <circle r="92" fill={p.backdrop} filter="url(#brand-shadow)" />
        <clipPath id={`clip-${p.id}`}>
          <circle r="92" />
        </clipPath>
        <g clipPath={`url(#clip-${p.id})`}>
          <Torso fill={p.top} />
          <Head skin={p.skin} />
          {p.device === "tablet" ? (
            <>
              <Arm
                x0={-40}
                y0={64}
                x1={-60}
                y1={140}
                w0={15}
                w1={21}
                fill={p.top}
              />
              <Arm
                x0={40}
                y0={64}
                x1={60}
                y1={140}
                w0={15}
                w1={21}
                fill={p.top}
              />
            </>
          ) : p.device === "laptop" ? (
            <Laptop />
          ) : (
            <Arm
              x0={40}
              y0={44}
              x1={62}
              y1={140}
              w0={15}
              w1={21}
              fill={p.top}
            />
          )}
        </g>
        {p.device === "laptop" ? null : (
          <Device kind={p.device} skin={p.skin} />
        )}
      </g>
      {children}
    </g>
  );
}

export function BrandScene({ className }: { className?: string }) {
  const [b, c, d, e, a] = people;
  const svgRef = useRef<SVGSVGElement>(null);
  const wires = useRef<(SVGPathElement | null)[]>([]);
  const dot = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const nodes = Object.fromEntries(
      order.map((id) => [id, svg.querySelector(`[data-person="${id}"]`)]),
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    const origin = performance.now();
    const draw = (now: number) => {
      const time = (now - origin) / 1000;
      const pos = {} as Record<PersonId, Point>;
      for (const id of order) {
        const o = offset(id, time);
        pos[id] = { x: anchors[id].x + o.x, y: anchors[id].y + o.y };
        nodes[id]?.setAttribute(
          "transform",
          `translate(${o.x.toFixed(2)} ${o.y.toFixed(2)})`,
        );
      }
      const geo = links.map((l, i) => {
        const g = linkPath(pos[l.from], pos[l.to], l.bow, time, i);
        wires.current[i]?.setAttribute("d", g.d);
        return g;
      });
      const loop = time % LOOP;
      const send = sends.find(
        (s) => loop >= s.at && loop < s.at + SEND_DURATION,
      );
      const el = dot.current;
      if (el) {
        if (send) {
          const idx = links.findIndex(
            (l) =>
              (l.from === send.from && l.to === send.to) ||
              (l.from === send.to && l.to === send.from),
          );
          const g = geo[idx];
          const p = (loop - send.at) / SEND_DURATION;
          const eased = p * p * (3 - 2 * p);
          const q = quadAt(
            g.s,
            g.c,
            g.e,
            links[idx].from === send.from ? eased : 1 - eased,
          );
          el.setAttribute("cx", q.x.toFixed(1));
          el.setAttribute("cy", q.y.toFixed(1));
          el.setAttribute("opacity", Math.sin(Math.PI * p).toFixed(2));
        } else {
          el.setAttribute("opacity", "0");
        }
      }
      frame = requestAnimationFrame(draw);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (
        !reduce.matches &&
        visible &&
        document.visibilityState === "visible"
      ) {
        frame = requestAnimationFrame(draw);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    io.observe(svg);
    document.addEventListener("visibilitychange", run);
    reduce.addEventListener("change", run);
    run();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
      reduce.removeEventListener("change", run);
    };
  }, []);
  return (
    <svg ref={svgRef} viewBox="0 0 600 600" aria-hidden className={className}>
      <defs>
        <filter
          id="brand-shadow"
          filterUnits="userSpaceOnUse"
          x="-300"
          y="-300"
          width="1500"
          height="1200"
        >
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="4"
            floodColor="var(--shade)"
            floodOpacity="0.14"
          />
        </filter>
      </defs>
      <circle cx="300" cy="300" r="300" fill="var(--tint)" />
      <g transform="translate(18 31.2) scale(0.94)">
        <g
          className="scene-wire"
          fill="none"
          stroke="var(--avatar)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 9"
          opacity="0.7"
        >
          {links.map((l, i) => (
            <path
              key={l.from + l.to}
              ref={(el) => {
                wires.current[i] = el;
              }}
              d={linkPath(anchors[l.from], anchors[l.to], l.bow, 0, i).d}
            />
          ))}
        </g>
        <Avatar p={a}>
          <g className="scene-seq" style={t(0, 10)}>
            <Bubble x={74} y={138} w={92} tail="right">
              <Line x={20} y={12} w={52} strong />
              <Line x={20} y={25} w={34} />
            </Bubble>
          </g>
        </Avatar>
        <Avatar p={b}>
          <g className="scene-seq" style={t(2, 10)}>
            <Bubble x={366} y={91} w={92} tail="left">
              <Line x={20} y={12} w={52} strong />
              <Line x={20} y={25} w={34} />
            </Bubble>
          </g>
        </Avatar>
        <Avatar p={c}>
          <g transform="translate(495 168)">
            <g className="scene-heart" style={t(3.4, 10)}>
              <g filter="url(#brand-shadow)">
                <circle r="16" fill="var(--pane)" />
              </g>
              <path
                fill="#c4825f"
                d="M0 7C-10 1-10-7-5-8C-2-8-1-6 0-4C1-6 2-8 5-8C10-7 10 1 0 7Z"
              />
            </g>
          </g>
        </Avatar>
        <Avatar p={d}>
          <g className="scene-seq" style={t(5, 10)}>
            <Bubble x={469} y={428} w={68} tail="left">
              <circle
                className="scene-dot"
                cx="20"
                cy="21"
                r="3.8"
                fill="var(--ink-muted)"
              />
              <circle
                className="scene-dot"
                style={{ animationDelay: "0.2s" }}
                cx="34"
                cy="21"
                r="3.8"
                fill="var(--ink-muted)"
              />
              <circle
                className="scene-dot"
                style={{ animationDelay: "0.4s" }}
                cx="48"
                cy="21"
                r="3.8"
                fill="var(--ink-muted)"
              />
            </Bubble>
          </g>
        </Avatar>
        <Avatar p={e}>
          <g className="scene-seq" style={t(7, 10)}>
            <Bubble x={63} y={430} w={68} tail="right">
              <Line x={14} y={17} w={22} strong />
              <path
                d="M44 22l4 4 8-10"
                fill="none"
                stroke="var(--focus)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Bubble>
          </g>
        </Avatar>
        <circle ref={dot} r="3.6" fill="var(--focus)" opacity="0" />
      </g>
    </svg>
  );
}
