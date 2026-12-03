# Redesign izcode 3D — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir a home da izcode por uma experiência com preloader, hero 3D de partículas e seções com scroll cinematográfico, com a Velora como case principal.

**Architecture:** Componentes novos em `src/components/experience/`, um por seção. Um `<Canvas>` R3F fixo atrás do conteúdo, que lê o progresso do scroll a partir de um ref compartilhado. GSAP ScrollTrigger e Lenis são sincronizados num único provider. A `Index.tsx` só compõe as seções.

**Tech Stack:** React 18, Vite 6, Tailwind, GSAP 3 + ScrollTrigger, Lenis, three, @react-three/fiber.

**Spec:** `docs/superpowers/specs/2026-12-03-site-impacto-3d-design.md`

## Global Constraints
- Contato vem sempre de `src/lib/contact.ts` (`WHATSAPP_HREF`); e-mail `contato@izcode.com.br`.
- Textos em pt-BR.
- `prefers-reduced-motion: reduce`: sem pin/scrub, preloader ≤300ms, partículas estáticas.
- DPR do canvas ≤ 1.5; partículas: 12000 no desktop, 4000 com largura < 768px.
- Velora URL: `https://veloralp-six.vercel.app/`.
- O projeto não tem test runner. A verificação de cada tarefa é `npm run build` + `npm run lint` sem erros novos + uma checagem no navegador (preview do dev server).

## Review Focus
- Celular (375px): sem scroll horizontal acidental; o pin horizontal dos projetos vira lista vertical.
- Reduced motion: todo o conteúdo visível e legível sem animação.
- Resize/rotação: ScrollTrigger refresh; o canvas redimensiona sem esticar.
- WebGL indisponível: o hero continua mostrando o wordmark, sem tela em branco (try/fallback).
- Âncoras da nav (#velora, #projetos, #servicos, #contato) funcionam com Lenis.

---

### Task 1: Base — dependências, scroll suave, preloader, cursor, nav

**Files:**
- Modify: `package.json` (add `three`, `@react-three/fiber`, `@types/three`)
- Create: `src/components/experience/SmoothScroll.tsx`, `Preloader.tsx`, `Cursor.tsx`, `Nav.tsx`
- Create: `src/lib/scrollState.ts`

**Interfaces:**
- Produces: `scrollState: { progress: number; velocity: number }` (mutável; progress 0..1 da página inteira); `useReducedMotion(): boolean` em `scrollState.ts`; `<SmoothScroll>{children}</SmoothScroll>`; `<Preloader onDone={() => void} />`; `<Cursor />` (só aparece com `pointer: fine`); `<Nav />`.

- [ ] Instalar as dependências (`npm i three @react-three/fiber && npm i -D @types/three`) e rodar o build.
- [ ] SmoothScroll: Lenis com `lenis.on('scroll', ScrollTrigger.update)` e `gsap.ticker` dirigindo o `lenis.raf`; atualiza `scrollState`. Links `a[href^="#"]` passam por `lenis.scrollTo`.
- [ ] Preloader: contador 000→100 em ~1.6s, barra e letras "izcode" sobem; cortina sai com `yPercent:-100`; trava o scroll enquanto está visível.
- [ ] Cursor: ponto + anel com `gsap.quickTo`; o anel cresce sobre `a, button, [data-cursor]`.
- [ ] Nav: logo à esquerda, botão "Vamos conversar" à direita; usa `mix-blend-difference`.
- [ ] Build OK → commit `feat: base de scroll, preloader e cursor`.

### Task 2: Hero 3D de partículas

**Files:** Create `src/components/experience/ParticleField.tsx`, `Hero3D.tsx`

**Interfaces:**
- Consumes: `scrollState`, `useReducedMotion`.
- Produces: `<Hero3D />` (seção 100svh + canvas fixo `z-0`).

- [ ] `sampleLogoPoints(src: string, count: number): Promise<Float32Array>`: desenha `/logo.png` num canvas offscreen, coleta pixels com alpha > 128 e gera posições xyz (z aleatório ±0.3), normalizadas para largura ~6 unidades.
- [ ] `ParticleField`: `THREE.Points` com ShaderMaterial. Uniforms `uTime, uScroll, uMouse, uPixelRatio`. O vertex aplica ruído (curl simples), repulsão radial a `uMouse` e dispersão `mix(pos, pos*rand*8, uScroll)`. O fragment desenha um ponto circular macio, com tom do branco ao acento.
- [ ] Câmera: z avança de 8→3 com `scrollState.progress` no primeiro viewport; leve parallax com o mouse.
- [ ] Hero DOM: wordmark "IZCODE" em ~18vw na base, que sobe por letra após o preloader; a frase "Software sob medida, na fronteira do digital." e "Role para explorar".
- [ ] Fallback: se `WebGLRenderingContext` não existir, não monta o canvas.
- [ ] Checagem no navegador: as partículas formam o logo, reagem ao mouse e se dispersam no scroll. Commit `feat: hero 3D de partículas`.

### Task 3: Manifesto + case Velora

**Files:** Create `Manifesto.tsx`, `VeloraCase.tsx`; add `public/velora-hero.jpg`, `public/velora-inbox.jpg` (capturas do site)

- [ ] Manifesto: cada palavra em um span; com scrub, a opacidade vai de 0.15→1 em sequência ao rolar.
- [ ] Capturar duas telas da Velora (hero e caixa de entrada) via navegador e salvar em `public/`.
- [ ] VeloraCase `id="velora"`: pin por ~200vh. O título "VELORA" entra letra a letra (yPercent 100→0); a imagem vai de `clip-path: inset(30% 25%)` para `inset(0)` com scale 1.2→1; depois aparecem a descrição, as tags ["SaaS", "WhatsApp Business API", "Landing page"] e o link "Ver site ↗".
- [ ] Commit `feat: manifesto e case Velora`.

### Task 4: Projetos, serviços e números

**Files:** Create `ProjectsRail.tsx`, `ServicesList.tsx`, `Numbers.tsx`; dados dos 4 projetos extraídos de `Services.tsx` para `src/lib/projects.ts`

- [ ] `projects.ts`: `export const projects: { id; title; description; url?; tags; image }[]` com os 4 projetos atuais (imagens em `public/`).
- [ ] ProjectsRail `id="projetos"`: no desktop, pin + `x: -(trackWidth - innerWidth)`; os cards fazem tilt com o mouse (rotateX/Y ±8°). Abaixo de 768px, vira lista vertical.
- [ ] ServicesList `id="servicos"`: linhas Sites, Sistemas, CRM, Integrações com número e título gigante; no hover, a altura expande e mostra a descrição.
- [ ] Numbers: 24h / 100% / 50+, contando do 0 ao entrar na tela.
- [ ] Commit `feat: projetos, serviços e números`.

### Task 5: CTA, rodapé, montagem e limpeza

**Files:** Create `FinalCTA.tsx`, `SiteFooter.tsx`; Modify `src/pages/Index.tsx`; Delete os componentes e hooks antigos que ficarem sem uso, mais o CSS morto em `index.css`.

- [ ] FinalCTA `id="contato"`: "Vamos construir juntos?" gigante, com scramble de caracteres ao entrar; botão magnético (segue o mouse ±20px) → `WHATSAPP_HREF`.
- [ ] Rodapé com WhatsApp, e-mail e ©.
- [ ] Index: `Preloader → SmoothScroll(Nav, Cursor, Hero3D, Manifesto, VeloraCase, ProjectsRail, ServicesList, Numbers, FinalCTA, SiteFooter)`.
- [ ] Remover os arquivos sem import (confirmar com grep) e rodar build + lint. Commit `feat: monta nova home e remove antiga`.

### Task 6: Verificação

- [ ] `npm run build` e `npm run lint`.
- [ ] Navegador: desktop 1440, mobile 375 e reduced motion; testar as âncoras da nav e ver se há erros no console.
