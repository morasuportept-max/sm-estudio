import { cn } from "@/lib/utils";

/*
  A lotus as a quiet line drawing: five outlined petals rising from the water,
  a thin halo behind and two still lines of water below. Fully static, so it
  supports the text instead of performing.
*/

const BASE_Y = 70;

function petal(h: number, w: number) {
  return `M 0 ${BASE_Y} C ${w} ${BASE_Y - h * 0.35}, ${w * 0.7} ${BASE_Y - h * 0.8}, 0 ${BASE_Y - h} C ${-w * 0.7} ${BASE_Y - h * 0.8}, ${-w} ${BASE_Y - h * 0.35}, 0 ${BASE_Y} Z`;
}

const PETALS = [
  { d: petal(110, 46), angle: -62, back: true },
  { d: petal(110, 46), angle: 62, back: true },
  { d: petal(150, 52), angle: -32, back: false },
  { d: petal(150, 52), angle: 32, back: false },
  { d: petal(180, 58), angle: 0, back: false },
];

export function Lotus({ className }: { className?: string }) {
  return (
    <svg viewBox="-200 -200 400 400" className={cn("block", className)} aria-hidden="true" focusable="false">
      <circle cy="-10" r="150" fill="none" className="stroke-clay-line" strokeOpacity={0.6} strokeWidth="1" strokeDasharray="1 6" strokeLinecap="round" />

      {PETALS.map((p) => (
        <path
          key={p.angle}
          d={p.d}
          transform={`rotate(${p.angle} 0 ${BASE_Y})`}
          className={p.back ? "fill-background stroke-sage-line" : "fill-background stroke-gold"}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      ))}

      <path d={`M -130 ${BASE_Y + 22} C -80 ${BASE_Y + 12}, -40 ${BASE_Y + 32}, 0 ${BASE_Y + 22} S 80 ${BASE_Y + 12}, 130 ${BASE_Y + 22}`} fill="none" className="stroke-sage-line" strokeWidth="1" strokeLinecap="round" />
      <path d={`M -80 ${BASE_Y + 44} C -45 ${BASE_Y + 36}, -20 ${BASE_Y + 52}, 0 ${BASE_Y + 44} S 50 ${BASE_Y + 36}, 80 ${BASE_Y + 44}`} fill="none" className="stroke-sage-line" strokeOpacity={0.6} strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/** Small static lotus mark for the logo slot and accents. */
export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-24 -24 48 48" className={cn("block", className)} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" strokeLinecap="round">
        <path d="M 0 12 C 6 6, 6 -6, 0 -14 C -6 -6, -6 6, 0 12 Z" />
        <path d="M 0 12 C 9 9, 15 2, 16 -6 C 9 -5, 3 0, 0 12 Z" />
        <path d="M 0 12 C -9 9, -15 2, -16 -6 C -9 -5, -3 0, 0 12 Z" />
        <path d="M -18 17 C -9 14, 9 14, 18 17" />
      </g>
    </svg>
  );
}
