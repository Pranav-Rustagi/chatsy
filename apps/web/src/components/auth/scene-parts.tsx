import type { CSSProperties, ReactNode } from "react";

export type DeviceKind =
  "phone-s" | "phone-m" | "phone-l" | "tablet" | "laptop";

const INK = "#2a1a12";

export const t = (delay: number, dur = 10): CSSProperties =>
  ({ "--d": `${delay}s`, "--t": `${dur}s` }) as CSSProperties;

function Neck({ skin }: { skin: string }) {
  return (
    <>
      <rect x="-10" y="2" width="20" height="30" rx="8" fill={skin} />
      <path fill="#000" opacity="0.12" d="M-10 14C-4 24 4 24 10 14V10H-10Z" />
    </>
  );
}

function Ears({
  skin,
  y = -12,
  x = 25,
}: {
  skin: string;
  y?: number;
  x?: number;
}) {
  return (
    <>
      <ellipse cx={-x} cy={y} rx="4.5" ry="6.5" fill={skin} />
      <ellipse cx={x} cy={y} rx="4.5" ry="6.5" fill={skin} />
    </>
  );
}

function Nose({ y = -6, w = 4 }: { y?: number; w?: number }) {
  return (
    <path
      d={`M0 ${y}Q${w} ${y + 7} 0 ${y + 8}`}
      fill="none"
      stroke="#000"
      opacity="0.25"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

function Brows({
  color,
  y = -22,
  w = 2.6,
  tilt = 0,
  gap = 4,
}: {
  color: string;
  y?: number;
  w?: number;
  tilt?: number;
  gap?: number;
}) {
  return (
    <g fill="none" stroke={color} strokeWidth={w} strokeLinecap="round">
      <path d={`M${-16} ${y + tilt}Q-10 ${y - gap} -4 ${y}`} />
      <path d={`M16 ${y + tilt}Q10 ${y - gap} 4 ${y}`} />
    </g>
  );
}

function Eyes({
  y = -11,
  dx = 9,
  r = 2.6,
  delay = 0,
}: {
  y?: number;
  dx?: number;
  r?: number;
  delay?: number;
}) {
  return (
    <g className="scene-blink" style={{ animationDelay: `${delay}s` }}>
      <circle cx={-dx} cy={y} r={r} fill={INK} />
      <circle cx={dx} cy={y} r={r} fill={INK} />
    </g>
  );
}

function PersonA({ skin }: { skin: string }) {
  const scarf = "#9c5a40";
  return (
    <>
      <path
        fill={scarf}
        d="M-35 -8C-40 -60 40 -60 35 -8C34 14 42 32 48 50H-48C-42 32 -34 14 -35 -8Z"
      />
      <Neck skin={skin} />
      <ellipse cy="-12" rx="22" ry="27" fill={skin} />
      <ellipse
        cy="-12"
        rx="24.5"
        ry="29.5"
        fill="none"
        stroke={scarf}
        strokeWidth="7"
      />
      <path
        fill="#000"
        opacity="0.1"
        d="M-22 -22C-10 -14 10 -14 22 -22V-30H-22Z"
      />
      <Brows color="#3a2218" w={1.9} y={-21} gap={3} />
      <Eyes y={-10} dx={8.5} r={2.3} />
      <g stroke={INK} strokeWidth="1.4" strokeLinecap="round">
        <path d="M-12 -12L-14 -14" />
        <path d="M12 -12L14 -14" />
      </g>
      <Nose y={-5} w={3} />
      <path
        d="M-6.5 6Q0 11 6.5 6"
        fill="none"
        stroke="#a24a46"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </>
  );
}

function PersonB({ skin }: { skin: string }) {
  const hair = "#15100c";
  return (
    <>
      <g fill={hair}>
        <circle cx="-24" cy="-36" r="16" />
        <circle cx="0" cy="-46" r="19" />
        <circle cx="24" cy="-36" r="16" />
        <circle cx="-33" cy="-18" r="11" />
        <circle cx="33" cy="-18" r="11" />
      </g>
      <Neck skin={skin} />
      <Ears skin={skin} x={26} />
      <rect x="-26" y="-42" width="52" height="58" rx="22" fill={skin} />
      <path
        fill={hair}
        d="M-25 -24C-14 -36 14 -36 25 -24C26 -34 14 -42 0 -42C-14 -42 -26 -34 -25 -24Z"
      />
      <Brows color={hair} y={-21} w={3.4} />
      <g fill="none" stroke="#22261c" strokeWidth="2.2">
        <circle cx="-10" cy="-10" r="7.5" />
        <circle cx="10" cy="-10" r="7.5" />
        <path d="M-2.5 -10H2.5" />
      </g>
      <Eyes y={-10} dx={10} delay={0.4} />
      <Nose y={-3} w={5} />
      <path d="M-9 7Q0 17 9 7Z" fill="#5a1f1a" />
      <path
        d="M-6 8.2Q0 10.4 6 8.2"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </>
  );
}

function PersonC({ skin }: { skin: string }) {
  const hair = "#9a4a26";
  return (
    <>
      <circle cy="-54" r="14" fill={hair} />
      <circle
        cy="-54"
        r="14"
        fill="none"
        stroke="#000"
        opacity="0.12"
        strokeWidth="3"
      />
      <Neck skin={skin} />
      <Ears skin={skin} x={27} />
      <ellipse cy="-14" rx="28" ry="27" fill={skin} />
      <path
        fill={hair}
        d="M-28 -12C-33 -56 33 -56 28 -12C25 -24 14 -34 -2 -34C-14 -34 -25 -26 -28 -12Z"
      />
      <g fill="#b5643e" opacity="0.6">
        <circle cx="-15" cy="-3" r="1.3" />
        <circle cx="-10" cy="-1" r="1.3" />
        <circle cx="-18" cy="0" r="1.3" />
        <circle cx="15" cy="-3" r="1.3" />
        <circle cx="10" cy="-1" r="1.3" />
        <circle cx="18" cy="0" r="1.3" />
      </g>
      <Brows color={hair} y={-24} w={2.2} tilt={-2} gap={5} />
      <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round">
        <path d="M-15 -11Q-10 -17 -5 -11" />
        <path d="M15 -11Q10 -17 5 -11" />
      </g>
      <Nose y={-5} w={3} />
      <path d="M-11 4Q0 21 11 4Z" fill="#7a2a28" />
      <path
        d="M-7.5 5Q0 8.5 7.5 5"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </>
  );
}

function PersonD({ skin }: { skin: string }) {
  const beard = "#d9d6cf";
  return (
    <>
      <Neck skin={skin} />
      <Ears skin={skin} x={27} y={-10} />
      <ellipse cy="-14" rx="27" ry="31" fill={skin} />
      <path
        fill={beard}
        d="M-27 -22C-33 -34 -28 -38 -24 -34C-27 -30 -27 -26 -27 -22Z"
      />
      <path
        fill={beard}
        d="M27 -22C33 -34 28 -38 24 -34C27 -30 27 -26 27 -22Z"
      />
      <path
        fill={beard}
        d="M-27 -8C-28 26 -12 30 0 30C12 30 28 26 27 -8C25 8 16 10 0 10C-16 10 -25 8 -27 -8Z"
      />
      <path
        d="M-9 8Q0 3 9 8"
        fill="none"
        stroke={beard}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M-8 12Q0 18 8 12"
        fill="none"
        stroke="#b86f64"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M-16 -22Q-10 -27 -4 -23M16 -22Q10 -27 4 -23"
        fill="none"
        stroke={beard}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        fill="#fff"
        opacity="0.18"
        d="M-14 -44C-6 -50 6 -50 14 -44C6 -46 -6 -46 -14 -44Z"
      />
      <Eyes y={-10} dx={10} r={2.3} delay={1.1} />
      <path
        d="M-4 -8Q-9 4 -2 3M4 -8Q9 4 2 3"
        fill="none"
        stroke="#000"
        opacity="0.2"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  );
}

function PersonE({ skin }: { skin: string }) {
  const beanie = "#b86f4e";
  return (
    <>
      <Neck skin={skin} />
      <Ears skin={skin} x={27} />
      <path
        fill={skin}
        d="M-27 -34H27V0C27 14 18 20 0 20C-18 20 -27 14 -27 0Z"
      />
      <path
        fill="#000"
        opacity="0.14"
        d="M-27 0C-27 14 -18 20 0 20C18 20 27 14 27 0C22 8 12 10 0 10C-12 10 -22 8 -27 0Z"
      />
      <path fill={beanie} d="M-29 -30C-29 -72 29 -72 29 -30Z" />
      <rect
        x="-30"
        y="-30"
        width="60"
        height="13"
        rx="6.5"
        fill="var(--fill)"
      />
      <circle cy="-65" r="5.5" fill="var(--fill)" />
      <Brows color="#1c130d" y={-17} w={3.2} tilt={-1} gap={2} />
      <g className="scene-blink" style={{ animationDelay: "2s" }}>
        <circle cx="-9.5" cy="-7" r="2.5" fill={INK} />
        <circle cx="9.5" cy="-7" r="2.5" fill={INK} />
      </g>
      <path
        d="M-14 -7H-5M5 -7H14"
        stroke={skin}
        strokeWidth="3"
        opacity="0.0"
      />
      <Nose y={-1} w={5} />
      <path
        d="M-8 11Q0 14 9 8"
        fill="none"
        stroke="#7a3a32"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </>
  );
}

export const heads = {
  a: PersonA,
  b: PersonB,
  c: PersonC,
  d: PersonD,
  e: PersonE,
};

export function Torso({ fill }: { fill: string }) {
  return (
    <g>
      <path
        fill={fill}
        d="M-58 150V56C-58 40-47 31-30 27L-11 21H11L30 27C47 31 58 40 58 56V150Z"
      />
      <path
        d="M-13 22Q0 42 13 22"
        fill="none"
        stroke="#000"
        opacity="0.14"
        strokeWidth="2"
      />
    </g>
  );
}

export function Arm({
  x0,
  y0,
  x1,
  y1,
  w0,
  w1,
  fill,
}: {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  w0: number;
  w1: number;
  fill: string;
}) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const pts = [
    [x0 + (nx * w0) / 2, y0 + (ny * w0) / 2],
    [x1 + (nx * w1) / 2, y1 + (ny * w1) / 2],
    [x1 - (nx * w1) / 2, y1 - (ny * w1) / 2],
    [x0 - (nx * w0) / 2, y0 - (ny * w0) / 2],
  ];
  return (
    <g fill={fill}>
      <circle cx={x0} cy={y0} r={w0 / 2} />
      <polygon points={pts.map((q) => q.join(",")).join(" ")} />
    </g>
  );
}

export function Handheld({
  w,
  h,
  rx,
  color,
  bump,
}: {
  w: number;
  h: number;
  rx: number;
  color: string;
  bump: "single" | "dual" | "triple" | "corner";
}) {
  return (
    <g>
      <rect width={w} height={h} rx={rx} fill={color} />
      <rect
        width={w}
        height={h}
        rx={rx}
        fill="none"
        stroke="#000"
        opacity="0.14"
        strokeWidth="1.5"
      />
      {bump === "triple" ? (
        <g>
          <rect
            x="5"
            y="5"
            width="18"
            height="18"
            rx="6"
            fill="#000"
            opacity="0.2"
          />
          <circle cx="10" cy="10" r="2.3" fill="#1d2018" />
          <circle cx="18" cy="10" r="2.3" fill="#1d2018" />
          <circle cx="14" cy="18" r="2.3" fill="#1d2018" />
        </g>
      ) : bump === "dual" ? (
        <g>
          <rect
            x="5"
            y="5"
            width="12"
            height="20"
            rx="6"
            fill="#000"
            opacity="0.2"
          />
          <circle cx="11" cy="11" r="2.4" fill="#1d2018" />
          <circle cx="11" cy="19" r="2.4" fill="#1d2018" />
        </g>
      ) : bump === "corner" ? (
        <circle cx="10" cy="10" r="3.2" fill="#1d2018" />
      ) : (
        <g>
          <rect
            x="4"
            y="4"
            width="13"
            height="13"
            rx="5"
            fill="#000"
            opacity="0.18"
          />
          <circle cx="10.5" cy="10.5" r="2.4" fill="#1d2018" />
        </g>
      )}
      <circle
        cx={w / 2}
        cy={h / 2 + 4}
        r={Math.min(w, h) * 0.1}
        fill="#fff"
        opacity="0.5"
      />
    </g>
  );
}

export function Fingers({
  x,
  y,
  skin,
}: {
  x: number;
  y: number;
  skin: string;
}) {
  return (
    <g fill={skin}>
      {[0, 7, 14].map((d) => (
        <rect key={d} x={x} y={y + d} width="9" height="5.5" rx="2.7" />
      ))}
    </g>
  );
}

export function Device({ kind, skin }: { kind: DeviceKind; skin: string }) {
  if (kind === "tablet") {
    return (
      <g transform="translate(-40 22) rotate(-2 40 29)">
        <Handheld w={80} h={58} rx={10} color="#8d93a0" bump="corner" />
        <rect
          x="5"
          y="5"
          width="70"
          height="48"
          rx="6"
          fill="none"
          stroke="#000"
          opacity="0.1"
          strokeWidth="2"
        />
        <ellipse cx="0" cy="42" rx="5.5" ry="9" fill={skin} />
        <Fingers x={-5} y={30} skin={skin} />
        <ellipse cx="80" cy="42" rx="5.5" ry="9" fill={skin} />
        <Fingers x={76} y={30} skin={skin} />
      </g>
    );
  }
  const spec = {
    "phone-s": {
      w: 30,
      h: 52,
      rx: 7,
      color: "#d9b7a6",
      bump: "single" as const,
      t: "translate(38 -6) rotate(-8 15 26)",
    },
    "phone-m": {
      w: 36,
      h: 62,
      rx: 8,
      color: "#b86f4e",
      bump: "dual" as const,
      t: "translate(34 -14) rotate(-8 18 31)",
    },
    "phone-l": {
      w: 40,
      h: 70,
      rx: 9,
      color: "#a9ae8c",
      bump: "triple" as const,
      t: "translate(30 -18) rotate(-8 20 35)",
    },
  }[kind as "phone-s" | "phone-m" | "phone-l"];
  return (
    <g transform={spec.t}>
      <Handheld
        w={spec.w}
        h={spec.h}
        rx={spec.rx}
        color={spec.color}
        bump={spec.bump}
      />
      <ellipse cx="2" cy={spec.h * 0.8} rx="6" ry="9" fill={skin} />
      <Fingers x={-5} y={spec.h * 0.5} skin={skin} />
      <ellipse
        cx={spec.w - 1}
        cy={spec.h * 0.55}
        rx="3.4"
        ry="6.5"
        fill={skin}
      />
    </g>
  );
}

export function Laptop() {
  return (
    <g>
      <path
        d="M-62 104L-56 42Q-55 36 -49 36H49Q55 36 56 42L62 104Z"
        fill="#d3d2c6"
      />
      <path
        d="M-62 104L-56 42Q-55 36 -49 36H49Q55 36 56 42L62 104Z"
        fill="#000"
        opacity="0.06"
      />
      <circle cy="68" r="4.5" fill="#fff" opacity="0.85" />
      <rect x="-66" y="100" width="132" height="6" rx="3" fill="#b9b8ab" />
    </g>
  );
}

export function bubblePath(w: number, h: number, tail: "left" | "right") {
  const r = Math.min(18, h / 2);
  const q = 5;
  const bl = tail === "left" ? q : r;
  const br = tail === "right" ? q : r;
  return `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - br}A${br} ${br} 0 0 1 ${w - br} ${h}H${bl}A${bl} ${bl} 0 0 1 0 ${h - bl}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
}

export function Bubble({
  x,
  y,
  w,
  tail,
  children,
}: {
  x: number;
  y: number;
  w: number;
  tail: "left" | "right";
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={bubblePath(w, 42, tail)}
        fill="var(--pane)"
        filter="url(#brand-shadow)"
      />
      {children}
    </g>
  );
}

export function Line({
  x,
  y,
  w,
  strong,
}: {
  x: number;
  y: number;
  w: number;
  strong?: boolean;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height="7"
      rx="3.5"
      fill={strong ? "var(--ink-muted)" : "var(--tint-border)"}
      opacity={strong ? 0.55 : 1}
    />
  );
}
