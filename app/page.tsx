import { Clock, MapPin, Moon, Sprout, Users, Wind } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SingingBowl } from "@/components/visuals/SingingBowl";
import { Sunflower, SunMark } from "@/components/visuals/Sunflower";
import { FAQS, OFFERINGS, PRINCIPLES, PROGRAMS, STUDIO, WEEK } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(STUDIO.mapsQuery)}&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO.mapsQuery)}`;

function BookButton({ variant = "default", size = "default", className }: {
  variant?: "default" | "sun" | "light";
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer">
        Marcar aula
      </a>
    </Button>
  );
}

const PRINCIPLE_STYLE = [
  { cell: "md:col-span-4 bg-sun text-sun-foreground min-h-[260px]", body: "text-sun-foreground/85", Icon: null },
  { cell: "md:col-span-2 bg-sage text-sage-foreground", body: "text-sage-foreground/80", Icon: Wind },
  { cell: "md:col-span-2 border bg-card", body: "text-muted-foreground", Icon: Users },
  { cell: "md:col-span-2 bg-moss text-moss-foreground", body: "text-moss-foreground/80", Icon: Sprout },
  {
    cell: "md:col-span-2 border bg-card bg-[radial-gradient(hsl(var(--sun)/0.28)_1.2px,transparent_1.6px)] [background-size:14px_14px]",
    body: "text-muted-foreground",
    Icon: Moon,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
      >
        Saltar para o conteúdo
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section id="hero" className="scroll-mt-24">
          <div className="container grid items-center gap-10 pb-16 pt-10 md:pt-14 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-12">
            <div className="flex flex-col items-start">
              <p className="flex items-center gap-2 text-sm font-semibold text-sun-ink">
                <MapPin aria-hidden="true" className="size-4" strokeWidth={2} />
                Águas Santas, Maia
              </p>
              <h1 className="mt-6 text-[clamp(2.35rem,4vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
                Movimento que equilibra.
                <br />
                Respiração que <span className="text-sun-ink">transforma</span>.
              </h1>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
                Yoga, Pilates e Yoga Kids em turmas pequenas, num estúdio pensado para desacelerares e voltares à tua
                respiração.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <BookButton size="lg" />
                <Button asChild variant="outline" size="lg">
                  <a href="#schedule">Ver horários</a>
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[380px] md:max-w-[480px] lg:max-w-[560px]">
              <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-sage/70 blur-2xl" />
              <Sunflower
                className="relative w-full"
                ringId="hero-ring"
                ringText="YOGA | PILATES | BEM-ESTAR | YOGA | PILATES | BEM-ESTAR |"
              />
            </div>
          </div>
        </section>

        <Marquee items={OFFERINGS} />

        {/* Sobre: the code-built visual that replaces the photo */}
        <section id="our-story" className="scroll-mt-24">
          <div className="container grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <figure className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-2xl bg-moss">
                <SingingBowl gradientId="bowl" className="absolute inset-0 size-full" />
                <div className="absolute left-7 top-7 flex items-center gap-2 text-moss-foreground/75">
                  <SunMark className="size-5 text-sun" />
                  <span className="text-sm font-semibold">{STUDIO.name}</span>
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                  <span className="block font-display text-3xl font-semibold tracking-tight text-moss-foreground md:text-4xl">
                    {STUDIO.teacher}
                  </span>
                  <span className="mt-2 block text-sm font-semibold text-sun">Yoga | Pilates | Bem-estar</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="flex flex-col items-start">
              <Reveal>
                <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] md:text-5xl">
                  Corpo e mente.
                  <br />
                  Um só movimento.
                </h2>
              </Reveal>
              <Reveal delay={80} className="mt-7 flex max-w-[58ch] flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  O SM_Estúdio nasce em Águas Santas para juntar Yoga e Pilates no mesmo espaço. O Pilates fortalece o
                  centro, melhora a postura e a coordenação, e o Yoga promove relaxamento, flexibilidade e foco. Duas
                  práticas com um só objetivo: ligar o corpo, a mente e as emoções.
                </p>
                <p>
                  Turmas pequenas e vagas limitadas, para que cada aula seja acompanhada de perto, dos mais novos no Yoga
                  Kids aos momentos de relaxamento profundo no Yoga Nidra. Ao longo do ano há também meditação, workshops
                  e aulas abertas de Yoga Nidra.
                </p>
              </Reveal>
              <Reveal delay={140} className="mt-8">
                <ul className="flex flex-wrap gap-2" aria-label="Práticas no estúdio">
                  {["Yoga", "Pilates", "Yoga Kids", "Meditação", "Workshops"].map((t) => (
                    <li key={t}>
                      <Badge variant="outline">{t}</Badge>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Aulas */}
        <section id="aulas" className="scroll-mt-24 bg-card/60">
          <div className="container py-20 md:py-28">
            <Reveal>
              <h2 className="text-4xl font-semibold tracking-[-0.025em] md:text-5xl">Encontra o teu caminho</h2>
            </Reveal>
            <Reveal delay={80}>
              <Tabs defaultValue={PROGRAMS[0].id} className="mt-10">
                <div className="-mx-5 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
                  <TabsList aria-label="Escolhe uma aula">
                    {PROGRAMS.map((p) => (
                      <TabsTrigger key={p.id} value={p.id}>
                        {p.title}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
                {PROGRAMS.map((p) => (
                  <TabsContent key={p.id} value={p.id}>
                    <div className="grid gap-4 md:grid-cols-[1.35fr_1fr]">
                      <Card className="bg-background">
                        <CardHeader>
                          <CardTitle className="text-3xl md:text-4xl">
                            <h3>{p.title}</h3>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-8 sm:grid-cols-2">
                          <div>
                            <h4 className="text-sm font-semibold text-sun-ink">O que é</h4>
                            <p className="mt-2 leading-relaxed">{p.whatIs}</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-sun-ink">Para quem é</h4>
                            <p className="mt-2 leading-relaxed">{p.forWho}</p>
                          </div>
                        </CardContent>
                      </Card>
                      <div className="flex flex-col justify-between gap-8 rounded-xl bg-moss p-7 text-moss-foreground">
                        <div>
                          <p className="flex items-center gap-2 text-sm font-semibold text-sun">
                            <Clock aria-hidden="true" className="size-4" strokeWidth={2} />
                            Horário
                          </p>
                          <p className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight">{p.schedule}</p>
                        </div>
                        <BookButton variant="light" className="self-start" />
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </Reveal>
          </div>
        </section>

        {/* Filosofia */}
        <section id="filosofia" className="scroll-mt-24">
          <div className="container py-20 md:py-28">
            <Reveal className="max-w-2xl">
              <h2 className="text-4xl font-semibold tracking-[-0.025em] md:text-5xl">A nossa filosofia</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Cinco princípios orientam cada aula e cada pessoa que atravessa a nossa porta.
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-4 md:grid-cols-6">
              {PRINCIPLES.map((p, n) => {
                const s = PRINCIPLE_STYLE[n];
                const Icon = s.Icon;
                return (
                  <li key={p.title} className={cn("relative overflow-hidden rounded-xl", s.cell)}>
                    <Reveal delay={n * 70} className="flex h-full flex-col justify-end gap-3 p-7 md:p-8">
                      {Icon ? (
                        <Icon aria-hidden="true" strokeWidth={1.5} className="mb-auto size-7 opacity-80" />
                      ) : (
                        <SunMark className="pointer-events-none absolute -right-10 -top-10 size-56 text-sun-foreground/15 md:size-72" />
                      )}
                      <h3
                        className={cn(
                          "relative mt-10 font-semibold tracking-tight",
                          n === 0 ? "text-3xl md:text-4xl" : "text-2xl",
                        )}
                      >
                        {p.title}
                      </h3>
                      <p className={cn("relative max-w-[44ch] leading-relaxed", s.body)}>{p.description}</p>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Horários */}
        <section id="schedule" className="scroll-mt-24 bg-card/60">
          <div className="container py-20 md:py-28">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold text-sun-ink">Horários</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.025em] md:text-5xl">A semana no estúdio</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Todas as aulas com {STUDIO.teacher}, abertas a todos os níveis. Turmas com no máximo 10 alunos.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WEEK.map((d, n) => (
                <Reveal key={d.day} delay={n * 70}>
                  <Card className="h-full bg-background">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-2xl">
                        <h3>{d.day}</h3>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col">
                        {d.classes.map((c, k) => (
                          <li key={c.time + c.course}>
                            {k > 0 && <Separator className="my-3" />}
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-display text-xl font-medium tabular-nums tracking-tight">
                                {c.time}
                              </span>
                              <span className="text-right text-muted-foreground">{c.course}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted-foreground">Sexta a domingo: sem aulas marcadas.</p>
              <BookButton />
            </div>
          </div>
        </section>

        {/* Convite */}
        <section id="cta" className="scroll-mt-24">
          <div className="container py-20 md:py-28">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl bg-moss px-7 py-14 text-moss-foreground md:px-16 md:py-20">
                <SunMark className="pointer-events-none absolute -bottom-24 -right-20 size-[22rem] text-sun/20 md:-bottom-32 md:-right-16 md:size-[30rem]" />
                <div className="relative max-w-xl">
                  <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] md:text-5xl">
                    Pronta/o para voltares a ti?
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-moss-foreground/80">
                    Não precisas de experiência nem de seres flexível, só de apareceres. Fala connosco por WhatsApp ou
                    Instagram e escolhe a tua aula.
                  </p>
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <BookButton variant="sun" size="lg" />
                    <p className="text-sm text-moss-foreground/75">Turmas pequenas, máximo 10 alunos por aula.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24">
          <div className="container grid gap-10 pb-20 md:pb-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-4xl font-semibold tracking-[-0.025em] md:text-5xl">Perguntas frequentes</h2>
              <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
                Tudo o que precisas de saber antes da primeira aula.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <Accordion type="single" collapsible defaultValue="faq-0" className="border-t">
                {FAQS.map((f, n) => (
                  <AccordionItem key={f.question} value={`faq-${n}`}>
                    <AccordionTrigger>{f.question}</AccordionTrigger>
                    <AccordionContent>{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Contacto */}
        <section id="contact" className="scroll-mt-24 border-t bg-card/60">
          <div className="container grid gap-10 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal className="flex flex-col items-start">
              <p className="text-sm font-semibold text-sun-ink">Contactos</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.025em] md:text-5xl">Vem como és.</h2>
              <ul className="mt-10 flex w-full flex-col gap-6">
                <li className="flex gap-4">
                  <MapPin aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-6 shrink-0 text-sun-ink" />
                  <div>
                    <p className="text-lg">
                      {STUDIO.address}
                      <br />
                      {STUDIO.locality} {STUDIO.postalCode}
                    </p>
                    <a
                      href={MAPS_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-11 items-center font-semibold text-sun-ink underline decoration-sun/50 underline-offset-[6px] hover:decoration-sun-ink"
                    >
                      Ver localização
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <WhatsappIcon aria-hidden="true" className="size-6 shrink-0 text-sun-ink" />
                  <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-sun-ink">
                    WhatsApp: {STUDIO.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <InstagramIcon aria-hidden="true" className="size-6 shrink-0 text-sun-ink" />
                  <a href={STUDIO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-sun-ink">
                    Instagram: {STUDIO.instagramHandle}
                  </a>
                </li>
              </ul>
              <BookButton size="lg" className="mt-10" />
            </Reveal>
            <Reveal delay={100}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-muted lg:aspect-auto lg:h-full lg:min-h-[440px]">
                <iframe
                  src={MAPS_EMBED}
                  className="absolute inset-0 size-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização do SM_Estúdio no mapa"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
