import { Separator } from "@/components/ui/separator";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import { LotusMark } from "@/components/visuals/Lotus";
import { NAV_LINKS, STUDIO } from "@/lib/site-content";

const SOCIALS = [
  { label: "Instagram", href: STUDIO.instagramUrl, Icon: InstagramIcon },
  { label: "WhatsApp", href: STUDIO.whatsappUrl, Icon: WhatsappIcon },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/50">
      <div className="container grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full border bg-background text-gold-ink">
              <LotusMark className="size-7" />
            </span>
            <div>
              <p className="font-display text-2xl font-medium">{STUDIO.name}</p>
              <p className="text-sm text-muted-foreground">{STUDIO.tagline}</p>
            </div>
          </div>
          <p className="max-w-xs text-muted-foreground">
            Yoga, Pilates e relaxamento no {STUDIO.locality}. Turmas pequenas, ao teu ritmo.
          </p>
          <ul className="flex gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-lg border text-foreground transition-colors hover:border-foreground/30 hover:bg-background"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-sans text-sm font-medium text-muted-foreground">Navegação</h2>
          <ul className="mt-4 flex flex-col">
            <li>
              <a href="#hero" className="inline-flex min-h-10 items-center hover:text-primary">
                Início
              </a>
            </li>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-10 items-center hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-medium text-muted-foreground">Contacto</h2>
          <address className="mt-4 flex flex-col gap-3 not-italic">
            <span>
              {STUDIO.address}
              <br />
              {STUDIO.locality} {STUDIO.postalCode}
            </span>
            <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              WhatsApp: {STUDIO.whatsappDisplay}
            </a>
            <a href={STUDIO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              Instagram: {STUDIO.instagramHandle}
            </a>
          </address>
        </div>
      </div>
      <Separator />
      <div className="container flex flex-wrap items-center gap-x-4 py-6 text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} {STUDIO.name}. Todos os direitos reservados.</span>
        <a
          href="https://www.livroreclamacoes.pt"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center hover:text-primary"
        >
          Livro de Reclamações
        </a>
      </div>
    </footer>
  );
}
