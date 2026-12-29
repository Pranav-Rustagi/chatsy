import type { CSSProperties, ReactNode } from "react";
import {
  Arm,
  Fingers,
  Handheld,
  Laptop,
  Torso,
  bubblePath,
  heads,
} from "@/components/auth/brand-scene";

export type StateKind = "lost" | "error" | "wave" | "desk";

const person = {
  lost: { id: "e", skin: "#a86e44", top: "var(--focus)" },
  error: { id: "b", skin: "#5e3720", top: "var(--fill)" },
  wave: { id: "c", skin: "#f6d6bf", top: "#7f98ab" },
  desk: { id: "a", skin: "#c98d62", top: "#c4825f" },
} as const;

function Bubble({
  x,
  y,
  w,
  tail,
  speed,
  children,
}: {
  x: number;
  y: number;
  w: number;
  tail: "left" | "right";
  speed: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className="scene-float"
        style={{ "--f": `${speed}s`, "--d": `-${speed / 2}s` } as CSSProperties}
      >
        <path
          d={bubblePath(w, 38, tail)}
          fill="var(--pane)"
          filter="url(#state-shadow)"
        />
        {children}
      </g>
    </g>
  );
}

const stroke = {
  fill: "none",
  stroke: "var(--ink-muted)",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Question() {
  return (
    <g transform="translate(25 19)" {...stroke}>
      <path d="M-5 -5C-5 -11 5 -11 5 -5C5 -1 0 -1 0 3" />
      <path d="M0 8V8.2" />
    </g>
  );
}

function Warning() {
  return (
    <g transform="translate(25 19)" {...stroke}>
      <path d="M0 -9L9 7H-9Z" />
      <path d="M0 -3V2M0 5V5.2" strokeWidth="2.4" />
    </g>
  );
}

function Blank() {
  return (
    <g fill="var(--tint-border)">
      <rect x="13" y="13" width="26" height="6" rx="3" />
      <rect x="13" y="23" width="16" height="5" rx="2.5" opacity="0.7" />
    </g>
  );
}

function Scene({ kind }: { kind: StateKind }) {
  const p = person[kind];
  const Head = heads[p.id];
  const phone =
    kind === "lost" ? (
      <g transform="translate(34 -14) rotate(-8 18 31)">
        <Handheld w={36} h={62} rx={8} color="#a9ae8c" bump="dual" />
        <ellipse cx="2" cy="50" rx="6" ry="9" fill={p.skin} />
        <Fingers x={-5} y={31} skin={p.skin} />
        <ellipse cx="35" cy="34" rx="3.4" ry="6.5" fill={p.skin} />
      </g>
    ) : null;
  return (
    <>
      <g clipPath="url(#state-clip)">
        <g transform="translate(120 132) scale(0.95)">
          <Torso fill={p.top} />
          <Head skin={p.skin} />
          {kind === "error" || kind === "desk" ? <Laptop /> : null}
          {kind === "lost" ? (
            <Arm
              x0={40}
              y0={44}
              x1={62}
              y1={140}
              w0={15}
              w1={21}
              fill={p.top}
            />
          ) : null}
          {kind === "lost" ? (
            <Arm
              x0={40}
              y0={44}
              x1={62}
              y1={140}
              w0={15}
              w1={21}
              fill={p.top}
            />
          ) : null}
          {kind === "wave" ? (
            <g className="scene-hand">
              <Arm
                x0={-60}
                y0={-2}
                x1={-46}
                y1={50}
                w0={14}
                w1={20}
                fill={p.top}
              />
              <ellipse cx="-62" cy="-8" rx="8.5" ry="10" fill={p.skin} />
              <g fill={p.skin}>
                <rect x="-70" y="-24" width="4.5" height="12" rx="2.2" />
                <rect x="-64" y="-27" width="4.5" height="14" rx="2.2" />
                <rect x="-58" y="-24" width="4.5" height="12" rx="2.2" />
              </g>
            </g>
          ) : null}
        </g>
      </g>
      {phone ? <g transform="translate(120 132) scale(0.95)">{phone}</g> : null}
      {kind === "lost" ? (
        <>
          <Bubble x={26} y={50} w={50} tail="right" speed={5}>
            <Question />
          </Bubble>
          <Bubble x={168} y={74} w={52} tail="left" speed={6.5}>
            <Blank />
          </Bubble>
        </>
      ) : null}
      {kind === "error" ? (
        <Bubble x={150} y={44} w={52} tail="left" speed={5.5}>
          <Warning />
        </Bubble>
      ) : null}
      {kind === "wave" ? (
        <Bubble x={150} y={52} w={56} tail="left" speed={6}>
          <Blank />
        </Bubble>
      ) : null}
      {kind === "desk" ? (
        <Bubble x={34} y={58} w={64} tail="right" speed={6}>
          <circle
            className="scene-dot"
            cx="20"
            cy="19"
            r="3.6"
            fill="var(--ink-muted)"
          />
          <circle
            className="scene-dot"
            style={{ animationDelay: "0.2s" }}
            cx="32"
            cy="19"
            r="3.6"
            fill="var(--ink-muted)"
          />
          <circle
            className="scene-dot"
            style={{ animationDelay: "0.4s" }}
            cx="44"
            cy="19"
            r="3.6"
            fill="var(--ink-muted)"
          />
        </Bubble>
      ) : null}
    </>
  );
}

export function StateIllustration({
  kind,
  className,
}: {
  kind: StateKind;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden className={className}>
      <defs>
        <filter
          id="state-shadow"
          filterUnits="userSpaceOnUse"
          x="-100"
          y="-100"
          width="500"
          height="500"
        >
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="3"
            floodColor="var(--shade)"
            floodOpacity="0.12"
          />
        </filter>
        <clipPath id="state-clip">
          <circle cx="120" cy="120" r="120" />
        </clipPath>
      </defs>
      <circle cx="120" cy="120" r="120" fill="var(--tint)" />
      <Scene kind={kind} />
    </svg>
  );
}
