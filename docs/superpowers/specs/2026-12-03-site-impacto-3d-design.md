# Redesign izcode — animações de alto impacto (3D)

## Intenção
Refazer a home da izcode com animações fortes e modernas, no nível de estúdios como Lusion (about) e landonorris.com, para impressionar quem chega e posicionar a izcode como agência premium. A Velora (https://veloralp-six.vercel.app/) entra como projeto principal do portfólio.

## Objetivos
- Primeiro impacto: preloader + hero 3D com partículas formando o logo izcode.
- Ritmo de scroll cinematográfico: textos gigantes revelados, seções fixadas, transições contínuas.
- Velora como case de destaque em tela cheia.
- Manter contato (WhatsApp/e-mail), textos e os 4 projetos atuais.

## Não-objetivos
- Páginas novas / roteamento novo; CMS; backend.
- Copiar layout, textos ou identidade da Lusion (inspiração de técnica e ritmo apenas).

## Anti-objetivos
- Site travando no celular ou carregamento longo sem feedback.
- Conteúdo inacessível com `prefers-reduced-motion`.

## Restrições
- Stack existente: React 18 + Vite 6 + Tailwind + GSAP (ScrollTrigger) + Lenis. Deploy Cloudflare.
- Contato em `src/lib/contact.ts`.

## Abordagens
1. **Three.js via @react-three/fiber (escolhida pelo usuário)** — partículas 3D reais com shader, reação a mouse e scroll. Maior impacto; +~150KB; precisa fallback leve no mobile.
2. GSAP + canvas 2D — mais leve, efeito mais plano. Descartada pelo usuário.

## Estrutura da página
1. **Preloader** — contador 000→100, barra, "izcode" monta; sai com cortina.
2. **Hero** — `<Canvas>` fixo; ~12k partículas (4k no mobile) amostradas do `logo.png`, ruído suave, repulsão do mouse (desktop), scroll dispersa e câmera avança. Wordmark "IZCODE" gigante na base, linha de apoio, "Role para explorar".
3. **Manifesto** — frase grande revelada palavra a palavra com scrub.
4. **Velora (destaque)** — seção fixada: título letra a letra, imagem cresce de janela a tela cheia (clip-path), tags, link "Ver site".
5. **Projetos** — 4 projetos atuais em scroll horizontal fixado; cards com tilt no hover.
6. **Serviços** — 4 linhas grandes (Sites, Sistemas, CRM, Integrações); hover expande detalhes.
7. **Números** — 24h / 100% / 50+ com contadores.
8. **CTA final** — texto gigante com efeito scramble, botão magnético para WhatsApp.
9. **Rodapé** — contato, e-mail, ©.

Globais: Lenis + ScrollTrigger sincronizados; cursor custom (desktop); nav mínima fixa.

## Visual
Fundo preto, branco, um acento (o `awful-accent` existente). Tipografia display enorme (clamp até ~18vw).

## Acessibilidade / performance
- `prefers-reduced-motion`: sem preloader longo, sem pin/scrub, partículas estáticas.
- DPR limitado a 1.5; canvas pausa quando fora de vista; mobile sem repulsão do mouse.

## Decisões deixadas ao executor
Detalhes de easing, cores exatas do shader, número fino de partículas, imagens da Velora (capturas de tela do site salvas em `public/`).
