import { SunMark } from "@/components/visuals/Sunflower";

/** One slow band listing what happens in the studio. Still under reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8">
          <span className="font-display text-2xl font-medium tracking-tight text-foreground md:text-4xl">{item}</span>
          <SunMark className="size-6 text-sun md:size-7" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="O que acontece no estúdio" className="overflow-hidden border-y py-6 md:py-8">
      <div className="motion-loop flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
