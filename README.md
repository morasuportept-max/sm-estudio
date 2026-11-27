# Template — Estúdio de Yoga

Site de uma página para estúdios de yoga e pilates, com um cliente fictício
(**Estúdio Mareia**) para servir de base a novos clientes.

## Stack
- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 3 + componentes shadcn/ui (`components/ui`)
- Sem backend: todo o conteúdo é estático.

## Adaptar a um cliente
Todo o conteúdo específico do cliente está em **`lib/site-content.ts`**:
- `STUDIO`: nome, slogan, professora, morada, código postal, localidade,
  WhatsApp, Instagram e pesquisa do mapa (usados no topo, rodapé, FAQ,
  metadados, splash e mapa).
- `SITE_URL`: domínio (ou `NEXT_PUBLIC_SITE_URL` no ambiente).
- `PROGRAMS`, `WEEK`, `SCHEDULE_NOTE`, `OFFERINGS`, `PRINCIPLES`, `FAQS`.
- `TESTIMONIALS`: entradas genéricas de exemplo. Substituir por testemunhos
  reais (com autorização) antes de publicar.

Os contactos atuais são **marcadores de posição**: telefone `+351 912 345 678`,
Instagram `@estudiomareia`, morada `Rua Exemplo, 100, 4000-000 Porto`.

## Design
- Paleta clara e quente (tokens HSL em `app/globals.css`): linho `#F8F5EF`,
  texto `#403E36`, sálvia `#5C6A54` / `#E8ECE2`, argila `#F3EAE0`, dourado
  `#D4A73C` só como acento.
- Tipografia: Cormorant Garamond (títulos) + Figtree (texto), via `next/font`.
- Ilustrações em traço fino feitas em código: lótus (`components/visuals/Lotus.tsx`)
  e taça tibetana (`components/visuals/SingingBowl.tsx`).
- Movimento mínimo: fade-in suave uma vez ao entrar no ecrã (`components/site/Reveal.tsx`)
  e splash inicial uma vez por sessão (`components/site/Splash.tsx`). Ambos
  desligados com `prefers-reduced-motion`.

## Desenvolvimento
```bash
npm install
npm run dev
```
