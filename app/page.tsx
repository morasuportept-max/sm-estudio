import { Clock, MapPin, Moon, Quote, Sprout, Users, Wind } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import Image from "next/image";
import { Lotus, LotusMark } from "@/components/visuals/Lotus";
import {
  FAQS,
  PRINCIPLES,
  PROGRAMS,
  SCHEDULE_NOTE,
  STUDIO,
  TESTIMONIALS,
  WEEK,
} from "@/lib/site-content";
import { cn } from "@/lib/utils";

const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(STUDIO.mapsQuery)}&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO.mapsQuery)}`;

function BookButton({ variant = "default", size = "default", className }: {
  variant?: "default" | "outline";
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

// Five quiet cells: soft tints and hairlines, nothing dark.
const PRINCIPLE_STYLE = [
  { cell: "md:col-span-4 bg-clay min-h-[240px]", Icon: null },
  { cell: "md:col-span-2 bg-sage", Icon: Wind },
  { cell: "md:col-span-2 border bg-card", Icon: Users },
  { cell: "md:col-span-2 bg-sage/60", Icon: Sprout },
  { cell: "md:col-span-2 border bg-card", Icon: Moon },
] as const;

const EYEBROW = "text-xs font-medium uppercase tracking-[0.2em] text-gold-ink";
const H2 = "text-[2.6rem] font-normal leading-[1.05] tracking-[-0.01em] md:text-6xl";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
      >
        Saltar para o conteúdo
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero: text on the calm left, the studio in window light on the right half */}
        <section id="hero" className="relative scroll-mt-24">
          <div className="container grid lg:min-h-[calc(100dvh-72px)] lg:grid-cols-2">
            <div className="flex flex-col items-start justify-center pb-12 pt-12 md:pb-16 md:pt-20 lg:py-24 lg:pr-16">
              <p className="text-[0.95rem] text-muted-foreground">Yoga e Pilates no {STUDIO.locality}</p>
              <h1 className="mt-6 text-[clamp(2.75rem,5vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.015em]">
                Abranda o ritmo.
                <br />
                Encontra a tua respiração.
              </h1>
              <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
                Yoga, Pilates e relaxamento em turmas pequenas, num estúdio luminoso pensado para desacelerares e
                cuidares de ti.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <BookButton size="lg" />
                <Button asChild variant="outline" size="lg">
                  <a href="#schedule">Ver horários</a>
                </Button>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
            <Image
              src="/images/estudio-janela.jpg"
              alt="Sala de yoga com luz da manhã a atravessar as cortinas e tapetes com mantas dobradas no soalho de madeira"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_65%]"
            />
          </div>
        </section>

        {/* Sobre: studio photo with instructor caption */}
        <section id="our-story" className="scroll-mt-24">
          <div className="container grid items-center gap-16 py-24 md:py-36 lg:grid-cols-2 lg:gap-24">
            <Reveal>
              <figure className="mx-auto w-full max-w-[460px]">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-clay/70">
                  <Image
                    src="/images/yoga-sobre.jpg"
                    alt="Praticante de yoga numa postura de alongamento ao ar livre"
                    fill
                    sizes="(min-width: 480px) 460px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-5 text-center">
                  {/* Sans on purpose: Cormorant draws a tall, detached circumflex on "ê". */}
                  <span className="block text-2xl font-light tracking-wide md:text-3xl">{STUDIO.teacher}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">{STUDIO.tagline}</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="flex flex-col items-start">
              <Reveal>
                <p className={EYEBROW}>{STUDIO.name}</p>
                <h2 className={cn("mt-4", H2)}>
                  Corpo e mente,
                  <br />
                  ao mesmo ritmo.
                </h2>
              </Reveal>
              <Reveal delay={80} className="mt-8 flex max-w-[56ch] flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  O {STUDIO.name} junta Yoga e Pilates no mesmo espaço. O Pilates fortalece o centro e melhora a
                  postura; o Yoga traz relaxamento, flexibilidade e foco. Duas práticas com o mesmo objetivo: ligar
                  corpo, mente e respiração.
                </p>
                <p>
                  Turmas pequenas e vagas limitadas, para que cada pessoa seja acompanhada de perto, das crianças no
                  Yoga Kids a quem procura apenas uma hora de calma no fim do dia. Ao longo do ano há também workshops e
                  sessões de meditação.
                </p>
              </Reveal>
              <Reveal delay={140} className="mt-8">
                <ul className="flex flex-wrap gap-2" aria-label="Práticas no estúdio">
                  {["Yoga", "Pilates", "Yoga Kids", "Meditação", "Workshops"].map((t) => (
                    <li key={t}>
                      <Badge variant="sage">{t}</Badge>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Aulas */}
        <section id="aulas" className="scroll-mt-24 bg-card/70">
          <div className="container py-24 md:py-36">
            <Reveal>
              <h2 className={H2}>Encontra o teu caminho</h2>
            </Reveal>
            <Reveal delay={80}>
              <Tabs defaultValue={PROGRAMS[0].id} className="mt-12">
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
                    <div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">
                      <Card className="bg-background">
                        <CardHeader>
                          <CardTitle className="text-4xl md:text-5xl">
                            <h3>{p.title}</h3>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-8 sm:grid-cols-2">
                          <div>
                            <h4 className={EYEBROW}>O que é</h4>
                            <p className="mt-3 leading-relaxed text-muted-foreground">{p.whatIs}</p>
                          </div>
                          <div>
                            <h4 className={EYEBROW}>Para quem é</h4>
                            <p className="mt-3 leading-relaxed text-muted-foreground">{p.forWho}</p>
                          </div>
                        </CardContent>
                      </Card>
                      <div className="flex flex-col justify-between gap-8 rounded-xl bg-sage p-7 md:p-8">
                        <div>
                          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            <Clock aria-hidden="true" className="size-4 text-primary" strokeWidth={1.25} />
                            Horário
                          </p>
                          <p className="mt-4 font-display text-3xl leading-snug">{p.schedule}</p>
                        </div>
                        <BookButton className="self-start" />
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
          <div className="container py-24 md:py-36">
            <Reveal className="max-w-2xl">
              <h2 className={H2}>A nossa filosofia</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Cinco princípios orientam cada aula e cada pessoa que atravessa a nossa porta.
              </p>
            </Reveal>
            <ul className="mt-14 grid gap-5 md:grid-cols-6">
              {PRINCIPLES.map((p, n) => {
                const s = PRINCIPLE_STYLE[n];
                const Icon = s.Icon;
                return (
                  <li key={p.title} className={cn("relative overflow-hidden rounded-xl", s.cell)}>
                    <Reveal delay={n * 60} className="flex h-full flex-col justify-end gap-3 p-8 md:p-9">
                      {Icon ? (
                        <Icon aria-hidden="true" strokeWidth={1.25} className="mb-auto size-6 text-primary" />
                      ) : (
                        <LotusMark className="pointer-events-none absolute -right-4 -top-4 size-28 text-clay-line/60 md:size-52" />
                      )}
                      <h3 className={cn("relative mt-10", n === 0 ? "text-4xl md:text-5xl" : "text-3xl")}>{p.title}</h3>
                      <p className="relative max-w-[44ch] leading-relaxed text-muted-foreground">{p.description}</p>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Horários */}
        <section id="schedule" className="scroll-mt-24 bg-card/70">
          <div className="container py-24 md:py-36">
            <Reveal className="max-w-2xl">
              <p className={EYEBROW}>Horários</p>
              <h2 className={cn("mt-4", H2)}>A semana no estúdio</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Todas as aulas com {STUDIO.teacher}, abertas a todos os níveis. Turmas com no máximo{" "}
                {STUDIO.maxClassSize} alunos.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WEEK.map((d, n) => (
                <Reveal key={d.day} delay={n * 70}>
                  <Card className="h-full bg-background">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-3xl">
                        <h3>{d.day}</h3>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col">
                        {d.classes.map((c, k) => (
                          <li key={c.time + c.course}>
                            {k > 0 && <Separator className="my-3" />}
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-display text-2xl lining-nums tabular-nums">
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
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted-foreground">{SCHEDULE_NOTE}</p>
              <BookButton />
            </div>
          </div>
        </section>

        {/* Testemunhos (template entries in lib/site-content.ts) */}
        <section id="testemunhos" className="scroll-mt-24">
          <div className="container py-24 md:py-36">
            <Reveal className="max-w-2xl">
              <p className={EYEBROW}>Testemunhos</p>
              <h2 className={cn("mt-4", H2)}>O que dizem os alunos</h2>
            </Reveal>
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t, n) => (
                <li key={t.name}>
                  <Reveal delay={n * 60} className="h-full">
                    <figure className="flex h-full flex-col gap-8 rounded-xl border bg-card p-8">
                      <Quote aria-hidden="true" strokeWidth={1.25} className="size-6 text-gold" />
                      <blockquote className="font-display text-2xl leading-snug">{t.quote}</blockquote>
                      <figcaption className="mt-auto text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{t.name}</span> · {t.role}
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Convite */}
        <section id="cta" className="scroll-mt-24">
          <div className="container pb-24 md:pb-36">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl bg-clay/70 px-8 py-16 md:px-16 md:py-24">
                <Lotus className="pointer-events-none absolute -bottom-16 -right-16 hidden w-[300px] opacity-70 md:block lg:right-10 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2" />
                <div className="relative max-w-xl">
                  <h2 className={H2}>Pronta/o para voltares a ti?</h2>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                    Não precisas de experiência nem de seres flexível, só de apareceres. Fala connosco por WhatsApp ou
                    Instagram e escolhe a tua aula.
                  </p>
                  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <BookButton size="lg" />
                    <p className="text-sm text-muted-foreground">
                      Turmas pequenas, máximo {STUDIO.maxClassSize} alunos por aula.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24">
          <div className="container grid gap-12 pb-24 md:pb-36 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className={H2}>Perguntas frequentes</h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted-foreground">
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

        {/* Contacto: details beside a photo of a class, map below */}
        <section id="contact" className="scroll-mt-24 border-t bg-card/70">
          <div className="container py-24 md:py-32">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className="flex flex-col items-start">
                <h2 className={H2}>Vem como és</h2>
                <ul className="mt-10 flex w-full flex-col gap-6">
                  <li className="flex gap-4">
                    <MapPin aria-hidden="true" strokeWidth={1.5} className="mt-1 size-5 shrink-0 text-muted-foreground" />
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
                        className="mt-1 inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/30 underline-offset-[6px] hover:decoration-primary"
                      >
                        Ver localização
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <WhatsappIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                    <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-primary">
                      WhatsApp: {STUDIO.whatsappDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-4">
                    <InstagramIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                    <a href={STUDIO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-primary">
                      Instagram: {STUDIO.instagramHandle}
                    </a>
                  </li>
                </ul>
                <BookButton size="lg" className="mt-10" />
              </Reveal>
              <Reveal delay={100}>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted lg:aspect-[5/6]">
                  <Image
                    src="/images/estudio-aula.jpg"
                    alt="Alunas sentadas nos tapetes antes de uma aula, numa sala com luz natural e chão de madeira"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-[50%_60%]"
                  />
                </div>
              </Reveal>
            </div>
            <Reveal delay={60}>
              <div className="relative mt-12 h-[320px] w-full overflow-hidden rounded-2xl border bg-muted md:h-[380px]">
                <iframe
                  src={MAPS_EMBED}
                  className="absolute inset-0 size-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Localização do ${STUDIO.name} no mapa`}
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
