import { MapPin } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import Image from "next/image";
import {
  FAQS,
  PLANS,
  PLANS_NOTE,
  PRINCIPLES,
  PROGRAMS,
  SCHEDULE_NOTE,
  STUDIO,
  TESTIMONIALS,
  WEEK,
} from "@/lib/site-content";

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

const H2 = "text-[2.6rem] font-normal leading-[1.05] tracking-[-0.01em] md:text-6xl";
const LABEL = "font-sans text-[0.95rem] font-medium text-foreground";

// "9h30" -> 570, so the week grid can order its rows by time.
const minutes = (t: string) => {
  const [h, m] = t.split("h").map(Number);
  return h * 60 + (m || 0);
};
const TIMES = Array.from(new Set(WEEK.flatMap((d) => d.classes.map((c) => c.time)))).sort(
  (a, b) => minutes(a) - minutes(b)
);

export default function HomePage() {
  const [leadQuote, ...otherQuotes] = TESTIMONIALS;
  const [leadPrinciple, ...otherPrinciples] = PRINCIPLES;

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
          <div className="container grid items-center gap-16 py-24 md:py-32 lg:grid-cols-2 lg:gap-24">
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
                <figcaption className="mt-4 text-[0.95rem] text-muted-foreground">
                  <span className="font-medium text-foreground">{STUDIO.teacher}</span>, que dá todas as aulas
                </figcaption>
              </figure>
            </Reveal>

            <div className="flex flex-col items-start">
              <Reveal>
                <h2 className={H2}>
                  Corpo e mente,
                  <br />
                  ao mesmo ritmo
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
          <div className="container py-24 md:py-32">
            <Reveal>
              <h2 className={H2}>Encontra o teu caminho</h2>
            </Reveal>
            <Reveal delay={80}>
              <Tabs defaultValue={PROGRAMS[0].id} className="mt-12">
                <TabsList aria-label="Escolhe uma aula" className="w-full sm:w-auto">
                  {PROGRAMS.map((p) => (
                    <TabsTrigger key={p.id} value={p.id}>
                      {p.title}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {PROGRAMS.map((p) => (
                  <TabsContent key={p.id} value={p.id}>
                    <div className="grid gap-4 md:grid-cols-[1.35fr_1fr]">
                      <Card className="bg-background">
                        <CardHeader>
                          <CardTitle className="text-4xl font-normal md:text-5xl">
                            <h3>{p.title}</h3>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-8 sm:grid-cols-2">
                          <div>
                            <h4 className={LABEL}>O que é</h4>
                            <p className="mt-2 leading-relaxed text-muted-foreground">{p.whatIs}</p>
                          </div>
                          <div>
                            <h4 className={LABEL}>Para quem é</h4>
                            <p className="mt-2 leading-relaxed text-muted-foreground">{p.forWho}</p>
                          </div>
                        </CardContent>
                      </Card>
                      <div className="flex flex-col justify-between gap-8 rounded-xl bg-sage p-7 md:p-8">
                        <div>
                          <p className={LABEL}>Horário</p>
                          <p className="mt-3 font-display text-3xl leading-snug">{p.schedule}</p>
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

        {/* Filosofia: five principles as a numbered list, typography only */}
        <section id="filosofia" className="scroll-mt-24">
          <div className="container py-24 md:py-32">
            <Reveal className="max-w-2xl">
              <h2 className={H2}>A nossa filosofia</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Cinco princípios orientam cada aula e cada pessoa que atravessa a nossa porta.
              </p>
            </Reveal>
            <ol className="mt-16 grid gap-x-16 md:grid-cols-2">
              <li className="grid grid-cols-[56px_1fr] gap-4 border-t py-10 md:col-span-2 md:grid-cols-[96px_1fr] md:gap-8 md:py-12">
                <Reveal>
                  <span aria-hidden="true" className="font-display text-4xl leading-none text-primary md:text-6xl">1</span>
                </Reveal>
                <Reveal delay={60}>
                  <h3 className="text-4xl font-normal leading-tight md:text-6xl">{leadPrinciple.title}</h3>
                  <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{leadPrinciple.description}</p>
                </Reveal>
              </li>
              {otherPrinciples.map((p, n) => (
                <li key={p.title} className="grid grid-cols-[56px_1fr] gap-4 border-t py-8 md:py-10">
                  <span aria-hidden="true" className="font-display text-4xl leading-none text-primary">{n + 2}</span>
                  <Reveal delay={n * 60}>
                    <h3 className="text-3xl font-normal leading-tight">{p.title}</h3>
                    <p className="mt-3 max-w-[44ch] leading-relaxed text-muted-foreground">{p.description}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Horários: one week grid, time on the left, days across */}
        <section id="schedule" className="scroll-mt-24 bg-card/70">
          <div className="container py-24 md:py-32">
            <Reveal className="max-w-2xl">
              <h2 className={H2}>A semana no estúdio</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Todas as aulas com {STUDIO.teacher}, abertas a todos os níveis. Turmas com no máximo{" "}
                {STUDIO.maxClassSize} alunos.
              </p>
            </Reveal>

            <Reveal delay={80} className="mt-14">
              {/* Desktop and tablet: a real timetable */}
              <div className="hidden rounded-2xl border bg-background p-6 md:block lg:p-8">
                <table className="w-full table-fixed border-collapse">
                  <caption className="sr-only">Horário semanal das aulas</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="w-24 pb-4 text-left text-[0.95rem] font-medium text-muted-foreground">
                        Hora
                      </th>
                      {WEEK.map((d) => (
                        <th key={d.day} scope="col" className="px-1.5 pb-4 text-left font-display text-3xl font-normal">
                          {d.day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TIMES.map((t) => (
                      <tr key={t} className="border-t">
                        <th
                          scope="row"
                          className="py-2 pr-4 text-left align-middle text-lg font-normal tabular-nums text-muted-foreground"
                        >
                          {t}
                        </th>
                        {WEEK.map((d) => {
                          const c = d.classes.find((x) => x.time === t);
                          return (
                            <td key={d.day} className="p-1.5 align-middle">
                              {c ? (
                                <span className="flex min-h-14 items-center rounded-lg bg-sage px-4 font-display text-xl">
                                  {c.course}
                                </span>
                              ) : (
                                <span className="sr-only">Sem aula</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Phones: the same week as one list per day */}
              <ul className="flex flex-col md:hidden">
                {WEEK.map((d) => (
                  <li key={d.day} className="border-t py-6">
                    <h3 className="text-3xl font-normal">{d.day}</h3>
                    <ul className="mt-3 flex flex-col gap-2">
                      {d.classes.map((c) => (
                        <li
                          key={c.time + c.course}
                          className="flex items-center justify-between gap-4 rounded-lg bg-sage px-4 py-3"
                        >
                          <span className="font-display text-xl">{c.course}</span>
                          <span className="tabular-nums text-muted-foreground">{c.time}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted-foreground">{SCHEDULE_NOTE}</p>
              <BookButton />
            </div>
          </div>
        </section>

        {/* Preços: plans as typographic rows, not stacked cards (template values in lib/site-content.ts) */}
        <section id="precos" className="scroll-mt-24">
          <div className="container py-24 md:py-32">
            <Reveal className="max-w-2xl">
              <h2 className={H2}>Preços</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Mensalidades simples, sem inscrição nem taxas escondidas. Escolhe o ritmo que consegues manter.
              </p>
            </Reveal>

            <ul className="mt-14 flex flex-col">
              {PLANS.map((plan, n) => (
                <li key={plan.id} className="border-t">
                  <Reveal delay={n * 60}>
                    <div className="flex flex-col gap-4 py-8 md:flex-row md:items-baseline md:gap-10 md:py-10">
                      <h3 className="text-3xl font-normal leading-tight md:w-[34%] md:shrink-0 md:text-4xl">
                        {plan.title}
                      </h3>
                      <p className="max-w-[46ch] flex-1 leading-relaxed text-muted-foreground">{plan.description}</p>
                      <p className="flex items-baseline gap-2 md:justify-end">
                        <span className="font-display text-4xl leading-none text-primary md:text-5xl">{plan.price}</span>
                        <span className="text-[0.95rem] text-muted-foreground">{plan.period}</span>
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-8">
              <p className="max-w-[60ch] text-muted-foreground">{PLANS_NOTE}</p>
              <BookButton />
            </div>
          </div>
        </section>

        {/* Testemunhos: one large quote, two smaller (template entries in lib/site-content.ts) */}
        <section id="testemunhos" className="scroll-mt-24">
          <div className="container py-24 md:py-32">
            <Reveal className="max-w-2xl">
              <h2 className={H2}>O que dizem os alunos</h2>
            </Reveal>
            <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
              <Reveal>
                <figure className="border-t pt-8">
                  <blockquote className="font-display text-[2rem] leading-[1.2] md:text-5xl md:leading-[1.15]">
                    “{leadQuote.quote}”
                  </blockquote>
                  <figcaption className="mt-8 text-[0.95rem] text-muted-foreground">
                    <span className="font-medium text-foreground">{leadQuote.name}</span>, {leadQuote.role}
                  </figcaption>
                </figure>
              </Reveal>
              <ul className="flex flex-col gap-10">
                {otherQuotes.map((t, n) => (
                  <li key={t.name}>
                    <Reveal delay={(n + 1) * 60}>
                      <figure className="border-t pt-8">
                        <blockquote className="font-display text-2xl leading-snug">“{t.quote}”</blockquote>
                        <figcaption className="mt-5 text-[0.95rem] text-muted-foreground">
                          <span className="font-medium text-foreground">{t.name}</span>, {t.role}
                        </figcaption>
                      </figure>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Convite */}
        <section id="cta" className="scroll-mt-24">
          <div className="container pb-24 md:pb-32">
            <Reveal>
              <div className="rounded-2xl bg-primary px-8 py-16 text-primary-foreground md:px-16 md:py-20">
                <div className="max-w-xl">
                  <h2 className={H2}>Pronta/o para voltares a ti?</h2>
                  <p className="mt-6 text-lg leading-relaxed">
                    Não precisas de experiência nem de seres flexível, só de apareceres. Fala connosco por WhatsApp ou
                    Instagram e escolhe a tua aula.
                  </p>
                  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-primary-foreground text-foreground hover:bg-background"
                    >
                      <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                        Marcar aula
                      </a>
                    </Button>
                    <p className="text-[0.95rem]">Turmas pequenas, máximo {STUDIO.maxClassSize} alunos por aula.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24">
          <div className="container grid gap-12 pb-24 md:pb-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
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
