import { cn } from "@/lib/utils";

/*
  The SM_Estúdio sunflower as a quiet line drawing.
  Thin outlined petals follow the logo; the seed head is a light scatter of
  dots on the golden angle (137.5°), the way real sunflower seeds grow.
  Fully static: it supports the text, it does not perform.
*/

const PETALS = 18;
const SEEDS = 90;
const GOLDEN_ANGLE = 137.508;

function petalPath(r0: number, r1: number, w: number) {
  const len = r1 - r0;
  return `M 0 ${-r0} C ${w} ${-(r0 + len * 0.28)}, ${w * 0.78} ${-(r0 + len * 0.74)}, 0 ${-r1} C ${-w * 0.78} ${-(r0 + len * 0.74)}, ${-w} ${-(r0 + len * 0.28)}, 0 ${-r0} Z`;
}

const FRONT = petalPath(58, 170, 20);
const BACK = petalPath(56, 140, 16);

const seeds = Array.from({ length: SEEDS }, (_, n) => {
  const r = 5.4 * Math.sqrt(n + 0.6);
  const a = (n * GOLDEN_ANGLE * Math.PI) / 180;
  return {
    cx: +(r * Math.cos(a)).toFixed(2),
    cy: +(r * Math.sin(a)).toFixed(2),
    r: +(0.9 + (r / 52) * 0.8).toFixed(2),
  };
});

export function Sunflower({ className }: { className?: string }) {
  return (
    <svg viewBox="-200 -200 400 400" className={cn("block", className)} aria-hidden="true" focusable="false">
      {Array.from({ length: PETALS }, (_, n) => (
        <path
          key={`b${n}`}
          d={BACK}
          transform={`rotate(${(360 / PETALS) * (n + 0.5)})`}
          className="fill-none stroke-sage-line"
          strokeOpacity={0.7}
          strokeWidth="1"
        />
      ))}

      {Array.from({ length: PETALS }, (_, n) => (
        <path
          key={`f${n}`}
          d={FRONT}
          transform={`rotate(${(360 / PETALS) * n})`}
          className="fill-background stroke-sun"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      ))}

      <circle r="56" className="fill-background stroke-sun" strokeWidth="1.25" />
      {seeds.map((s, n) => (
        <circle key={n} cx={s.cx} cy={s.cy} r={s.r} className="fill-sun/70" />
      ))}
    </svg>
  );
}

/** Small static mark for accents. */
export function SunMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-24 -24 48 48" className={cn("block", className)} aria-hidden="true" focusable="false">
      {Array.from({ length: 12 }, (_, n) => (
        <path
          key={n}
          d={petalPath(8, 22, 4.2)}
          transform={`rotate(${n * 30})`}
          className="fill-none stroke-current"
          strokeWidth="1.25"
        />
      ))}
      <circle r="5" className="fill-none stroke-current" strokeWidth="1.25" />
    </svg>
  );
}
