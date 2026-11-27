import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/*
  The SM_Estúdio sunflower, drawn in code.
  Petals follow the logo (two rings of pointed petals); the seed head uses the
  real sunflower arrangement: phyllotaxis on the golden angle (137.5°).
*/

const PETALS = 21;
const SEEDS = 210;
const GOLDEN_ANGLE = 137.508;

function petalPath(r0: number, r1: number, w: number) {
  const len = r1 - r0;
  return `M 0 ${-r0} C ${w} ${-(r0 + len * 0.28)}, ${w * 0.78} ${-(r0 + len * 0.74)}, 0 ${-r1} C ${-w * 0.78} ${-(r0 + len * 0.74)}, ${-w} ${-(r0 + len * 0.28)}, 0 ${-r0} Z`;
}

const FRONT = petalPath(64, 168, 21);
const BACK = petalPath(60, 150, 19);

const seeds = Array.from({ length: SEEDS }, (_, n) => {
  const r = 4.25 * Math.sqrt(n + 0.6);
  const a = (n * GOLDEN_ANGLE * Math.PI) / 180;
  return {
    cx: +(r * Math.cos(a)).toFixed(2),
    cy: +(r * Math.sin(a)).toFixed(2),
    r: +(1.05 + (r / 62) * 1.75).toFixed(2),
  };
});

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function Sunflower({
  className,
  ringId,
  ringText,
}: {
  className?: string;
  /** Unique id for the circular text path. Omit to draw the flower only. */
  ringId?: string;
  ringText?: string;
}) {
  return (
    <svg viewBox="-220 -220 440 440" className={cn("block", className)} aria-hidden="true" focusable="false">
      {ringId && ringText && (
        <g className="motion-loop animate-spin-slow origin-self">
          <defs>
            <path id={ringId} d="M 0,-204 a 204,204 0 1,1 0,408 a 204,204 0 1,1 0,-408" />
          </defs>
          <circle r="204" className="fill-none stroke-transparent" />
          <text className="fill-muted-foreground font-sans text-[13px] font-semibold tracking-[0.32em]">
            <textPath href={`#${ringId}`} textLength="1270" lengthAdjust="spacing">
              {ringText}
            </textPath>
          </text>
        </g>
      )}

      {Array.from({ length: PETALS }, (_, n) => (
        <g key={`b${n}`} transform={`rotate(${(360 / PETALS) * (n + 0.5)})`}>
          <path d={BACK} className="sf-petal origin-self fill-sun/80" style={i(n)} />
        </g>
      ))}

      {Array.from({ length: PETALS }, (_, n) => (
        <g key={`f${n}`} transform={`rotate(${(360 / PETALS) * n})`}>
          <path
            d={FRONT}
            className="sf-petal origin-self fill-background stroke-sun-ink"
            strokeWidth="2.25"
            strokeLinejoin="round"
            style={i(n + 6)}
          />
        </g>
      ))}

      <circle r="70" className="fill-moss" />
      {seeds.map((s, n) => (
        <circle key={n} cx={s.cx} cy={s.cy} r={s.r} className="sf-seed origin-self fill-sun" style={i(n)} />
      ))}
    </svg>
  );
}

/** Small static mark for separators and accents. */
export function SunMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-24 -24 48 48" className={cn("block", className)} aria-hidden="true" focusable="false">
      {Array.from({ length: 12 }, (_, n) => (
        <path
          key={n}
          d={petalPath(8, 22, 4.2)}
          transform={`rotate(${n * 30})`}
          className="fill-none stroke-current"
          strokeWidth="2"
        />
      ))}
      <circle r="5.5" className="fill-current" />
    </svg>
  );
}
