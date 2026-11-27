import { cn } from "@/lib/utils";

/*
  A Tibetan singing bowl as a quiet line drawing: thin outline of the bowl,
  its cushion and mallet, and a few still arcs of sound above the rim.
  Fully static.
*/

const CX = 200;
const RIM = 250;

export function SingingBowl({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={cn("block", className)} aria-hidden="true" focusable="false">
      {/* still arcs of sound */}
      {[70, 110, 150].map((r, n) => (
        <path
          key={r}
          d={`M ${CX - r} ${RIM - 20} A ${r} ${r * 0.62} 0 0 1 ${CX + r} ${RIM - 20}`}
          fill="none"
          className="stroke-sage-line"
          strokeOpacity={0.85 - n * 0.22}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray={n === 0 ? undefined : "1 7"}
        />
      ))}

      {/* cushion */}
      <path
        d={`M 112 ${RIM + 78} C 140 ${RIM + 98}, 260 ${RIM + 98}, 288 ${RIM + 78}`}
        fill="none"
        className="stroke-clay-line"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* bowl body */}
      <path
        d={`M 112 ${RIM} C 116 ${RIM + 46}, 152 ${RIM + 76}, ${CX} ${RIM + 76} C 248 ${RIM + 76}, 284 ${RIM + 46}, 288 ${RIM}`}
        className="fill-card stroke-gold"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* rim */}
      <ellipse cx={CX} cy={RIM} rx="88" ry="14" className="fill-card stroke-gold" strokeWidth="1.25" />
      {/* mallet resting beside the bowl */}
      <g transform="rotate(-26 312 300)">
        <rect x="306" y="236" width="10" height="92" rx="5" fill="none" className="stroke-clay-line" strokeWidth="1.25" />
        <rect x="304" y="236" width="14" height="22" rx="7" className="fill-clay stroke-clay-line" strokeWidth="1.25" />
      </g>
    </svg>
  );
}
