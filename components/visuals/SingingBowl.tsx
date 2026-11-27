import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/*
  A Tibetan singing bowl and its sound, drawn in code.
  Still dotted rings echo the sunflower seeds; on top, rings of sound leave the
  rim and fade, as the bowl does after it is struck. With reduced motion only
  the still rings remain.
*/

const CX = 200;
const CY = 268;

export function SingingBowl({ className, gradientId }: { className?: string; gradientId: string }) {
  return (
    <svg viewBox="0 0 400 500" className={cn("block", className)} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${gradientId}-body`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="hsl(var(--sun-ink))" />
          <stop offset="0.32" stopColor="hsl(var(--sun))" />
          <stop offset="0.5" stopColor="hsl(44 80% 72%)" />
          <stop offset="0.72" stopColor="hsl(var(--sun))" />
          <stop offset="1" stopColor="hsl(var(--sun-ink))" />
        </linearGradient>
        <linearGradient id={`${gradientId}-inside`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="hsl(40 70% 22%)" />
          <stop offset="1" stopColor="hsl(42 72% 40%)" />
        </linearGradient>
        <radialGradient id={`${gradientId}-glow`}>
          <stop offset="0" stopColor="hsl(var(--sun))" stopOpacity="0.35" />
          <stop offset="1" stopColor="hsl(var(--sun))" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CX} cy={CY} r="170" fill={`url(#${gradientId}-glow)`} />

      {[112, 146, 182, 220].map((r, n) => (
        <circle
          key={r}
          cx={CX}
          cy={CY}
          r={r}
          fill="none"
          className="stroke-moss-foreground"
          strokeOpacity={0.42 - n * 0.08}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="0 10"
        />
      ))}

      {[0, 2, 4].map((delay) => (
        <circle
          key={delay}
          cx={CX}
          cy={CY}
          r="230"
          fill="none"
          className="motion-loop origin-self animate-ripple stroke-sun opacity-0 motion-reduce:hidden"
          strokeWidth="1.5"
          style={{ animationDelay: `${delay}s` } as CSSProperties}
        />
      ))}

      {/* cushion */}
      <ellipse cx={CX} cy="352" rx="96" ry="15" className="fill-moss-foreground/15" />
      {/* bowl body */}
      <path
        d={`M 104 ${CY} C 108 ${CY + 52}, 148 ${CY + 82}, ${CX} ${CY + 82} C 252 ${CY + 82}, 292 ${CY + 52}, 296 ${CY} Z`}
        fill={`url(#${gradientId}-body)`}
      />
      {/* inside of the rim */}
      <ellipse cx={CX} cy={CY} rx="96" ry="17" fill={`url(#${gradientId}-inside)`} />
      <ellipse cx={CX} cy={CY} rx="96" ry="17" fill="none" stroke="hsl(44 80% 76%)" strokeWidth="2" />
      {/* mallet resting against the bowl */}
      <g transform={`rotate(-28 318 318)`}>
        <rect x="312" y="246" width="12" height="96" rx="6" className="fill-moss-foreground/85" />
        <rect x="310" y="246" width="16" height="26" rx="8" className="fill-sun/90" />
      </g>
    </svg>
  );
}
