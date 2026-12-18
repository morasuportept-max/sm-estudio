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
- `PROGRAMS`, `WEEK`, `SCHEDULE_NOTE`, `PRINCIPLES`, `FAQS`.
- `TESTIMONIALS`: entradas genéricas de exemplo. Substituir por testemunhos
  reais (com autorização) antes de publicar.

Os contactos atuais são **marcadores de posição**: telefone `+351 912 345 678`,
Instagram `@estudiomareia`, morada `Rua Exemplo, 100, 4000-000 Porto`.

## Design
- Paleta clara e quente (tokens HSL em `app/globals.css`): linho `#F8F5EF`,
  texto `#403E36`, sálvia `#5C6A54` como único acento (hover `#4E5C47`),
  sálvia clara `#E8ECE2`, argila `#F3EAE0`. O dourado `#D4A73C` fica só no
  lótus do logótipo e do splash.
- Tipografia: Cormorant Garamond (títulos, sem itálico) + Figtree (texto), via
  `next/font`. Etiquetas em minúsculas normais, sem maiúsculas espaçadas.
- Cantos: controlos 12px, cartões 16px, painéis 20px.
- Fotografia: sala do estúdio com luz da manhã no topo, aula no contacto.
  O lótus em traço (`components/visuals/Lotus.tsx`) fica só no logótipo e no splash.
- Horário: grelha semanal única (hora × dia) gerada a partir de `WEEK`.

## Imagens
| Ficheiro | Fonte | Autor | Licença |
|---|---|---|---|
| `public/images/estudio-janela.jpg` | https://www.pexels.com/photo/peaceful-yoga-studio-interior-in-argentina-38470685/ | Zulema Laborde | Pexels License (uso gratuito, comercial incluído, atribuição não obrigatória) |
| `public/images/estudio-aula.jpg` | https://www.pexels.com/photo/women-meditating-in-a-yoga-class-8436771/ | Yan Krukau | Pexels License |
| `public/images/yoga-sobre.jpg` | já existia no projeto (origem não registada) | | |

São fotos de banco ilustrativas: substituir por fotos reais do estúdio do cliente.
- Movimento mínimo: fade-in suave uma vez ao entrar no ecrã (`components/site/Reveal.tsx`)
  e splash inicial uma vez por sessão (`components/site/Splash.tsx`). Ambos
  desligados com `prefers-reduced-motion`.

## Desenvolvimento
```bash
npm install
npm run dev
```
