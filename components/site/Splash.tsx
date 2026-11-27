"use client";

import { useEffect, useRef } from "react";
import { Sunflower } from "@/components/visuals/Sunflower";
import { STUDIO } from "@/lib/site-content";

/*
  First-load splash. The page renders underneath as normal; this is only a
  fixed overlay. It shows when the inline script in layout.tsx sets
  html[data-splash] (once per session, never with reduced motion). The fade
  lives in globals.css; a click or any key dismisses it early.
*/

export function Splash() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!("splash" in root.dataset)) return;
    const done = () => {
      delete root.dataset.splash;
      window.removeEventListener("keydown", done);
    };
    const el = ref.current;
    const onEnd = (e: AnimationEvent) => {
      if (e.target === el) done();
    };
    el?.addEventListener("animationend", onEnd);
    el?.addEventListener("click", done, { once: true });
    window.addEventListener("keydown", done, { once: true });
    // Safety net in case animationend never fires.
    const t = window.setTimeout(done, 2600);
    return () => {
      window.clearTimeout(t);
      el?.removeEventListener("animationend", onEnd);
      window.removeEventListener("keydown", done);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="splash fixed inset-0 z-[60] flex-col items-center justify-center bg-background">
      <div className="splash-inner flex flex-col items-center text-center">
        <Sunflower className="w-36 md:w-44" />
        <p className="mt-8 font-display text-4xl md:text-5xl">{STUDIO.name}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">Yoga | Pilates | Bem-estar</p>
      </div>
    </div>
  );
}
