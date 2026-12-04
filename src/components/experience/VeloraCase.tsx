import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, Play, Volume2, VolumeX } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { VELORA_URL } from "@/lib/projects";
import VideoModal from "./VideoModal";

const VEL = "#4B49E3";
const TITLE = "VELORA".split("");
const TAGLINE = ["Conecte.", "Automatize.", "Evolua."];

const chapters = [
  { id: "inbox", title: "Caixa de entrada unificada", text: "WhatsApp, e-mail e SMS no mesmo lugar, organizados por departamento e com o histórico de cada cliente." },
  { id: "copiloto", title: "Velora AI · Copiloto", text: "Lê a conversa, sugere a resposta e indica o sentimento do cliente — em um clique." },
  { id: "campanhas", title: "Campanhas multicanal", text: "Disparos por WhatsApp, e-mail ou SMS, com resultado de envio, entrega, leitura e resposta." },
  { id: "fluxos", title: "Editor visual de fluxos", text: "Chatbots e triagem automática que levam cada cliente ao destino certo." },
  { id: "operacao", title: "Operação em tempo real", text: "Fila de espera, atendentes online e a evolução do dia para quem gerencia." },
];

const facts = [
  { k: "Cliente", v: "Velora" },
  { k: "Segmento", v: "SaaS de atendimento" },
  { k: "Canais", v: "WhatsApp · E-mail · SMS" },
  { k: "Entrega", v: "Landing page com hero 3D e narrativa por scroll" },
];

const FILMS = {
  comercial: { src: "/velora/full.mp4", poster: "/velora/reel.jpg", title: "Comercial da Velora" },
  marketing: { src: "/velora/marketing.mp4", poster: "/velora/marketing.jpg", title: "Filme de marketing da Velora" },
};
type Film = (typeof FILMS)[keyof typeof FILMS];

const MKT_TITLE = ["Teste", "grátis", "por", "7", "dias."];

type Props = { reduced: boolean };

const VeloraCase = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const mktRef = useRef<HTMLVideoElement>(null);
  const mktBarRef = useRef<HTMLSpanElement>(null);
  const [film, setFilm] = useState<Film | null>(null);
  const [mktMuted, setMktMuted] = useState(true);
  const [active, setActive] = useState(0);
  const openModal = useCallback(() => setFilm(FILMS.comercial), []);
  const closeModal = useCallback(() => setFilm(null), []);

  const toggleMktSound = () => {
    const v = mktRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMktMuted(v.muted);
    if (!v.muted) v.play().catch(() => undefined);
  };
  const watchMktWithSound = () => {
    const v = mktRef.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    setMktMuted(false);
    v.play().catch(() => undefined);
  };
  const openMktFull = () => {
    mktRef.current?.pause();
    setFilm(FILMS.marketing);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // vídeos só tocam quando visíveis
      // criados depois do pin do palco, para considerar o espaço que ele adiciona
      const common = () => {
        gsap.utils.toArray<HTMLVideoElement>("video[data-autoplay]").forEach((v) => {
          ScrollTrigger.create({
            trigger: v,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive && !reduced ? v.play().catch(() => undefined) : v.pause()),
          });
        });
        gsap.utils.toArray<HTMLElement>(".vc-chapter").forEach((el, i) => {
          ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) });
        });
      };

      if (reduced) {
        common();
        return;
      }
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".vc-stage", start: "top top", end: "+=240%", scrub: 1, pin: true, anticipatePin: 1 },
        });
        tl.fromTo(".vc-stage", { backgroundColor: "#050507" }, { backgroundColor: VEL, ease: "none", duration: 0.5 }, 0)
          .from(".vc-letter", { yPercent: 110, rotate: 8, ease: "power3.out", stagger: 0.04, duration: 0.45 }, 0)
          .from(".vc-tag", { yPercent: 120, ease: "power3.out", stagger: 0.06, duration: 0.35 }, 0.2)
          .from(".vc-meta", { autoAlpha: 0, y: 16, duration: 0.3 }, 0.15)
          .fromTo(
            ".vc-window",
            { clipPath: "inset(56% 36% 8% 36% round 20px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 },
            0.55
          )
          .fromTo(".vc-window video", { scale: 1.4 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0.55)
          .to(".vc-head", { yPercent: -60, autoAlpha: 0, ease: "power2.in", duration: 0.5 }, 0.8)
          .fromTo(".vc-play", { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, ease: "back.out(2)", duration: 0.3 }, 1.4)
          .to({}, { duration: 0.35 });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from(".vc-letter", { yPercent: 110, stagger: 0.05, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".vc-head", start: "top 85%" } });
      });

      common();

      gsap.utils.toArray<HTMLElement>(".vc-clip").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 10% 14% 10% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: true },
          }
        );
        gsap.fromTo(el.querySelector("video"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: true } });
      });

      gsap.fromTo(
        ".mk-frame",
        { scale: 0.84, borderRadius: 48 },
        { scale: 1, borderRadius: 20, ease: "none", scrollTrigger: { trigger: ".mk-frame", start: "top bottom", end: "top 15%", scrub: true } }
      );
      gsap.from(".mk-word", { yPercent: 110, stagger: 0.07, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".mk-head", start: "top 80%" } });
      gsap.from(".mk-side > *", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".mk-head", start: "top 75%" } });

      gsap.from(".vc-fact", { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".vc-facts", start: "top 85%" } });
      gsap.from(".vc-intro > *", { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".vc-intro", start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    gsap.fromTo(".vc-active-text > *", { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, ease: "expo.out", overwrite: true });
  }, [active, reduced]);

  const cur = chapters[active];

  return (
    <section id="velora" ref={ref} className="relative z-10 bg-[#050507] text-white">
      {/* Palco: título + vídeo que expande */}
      <div className="vc-stage relative overflow-hidden max-md:bg-[#4B49E3] md:h-[100svh]">
        <div className="vc-head relative z-10 px-5 pb-8 pt-28 md:absolute md:inset-x-0 md:top-0 md:px-10 md:pt-[16vh]">
          <div className="vc-meta mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/75">
            <span className="flex items-center gap-4">
              <span className="h-px w-12 bg-white/70" /> Projeto em destaque · 01
            </span>
            <span>SaaS · API oficial do WhatsApp Business</span>
          </div>
          <h2 className="xp-giant flex justify-between overflow-hidden !text-[21vw] md:!text-[19.5vw]" aria-label="Velora">
            {TITLE.map((l, i) => (
              <span key={i} className="vc-letter inline-block" aria-hidden>
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-2 flex flex-wrap gap-x-4 font-display text-2xl font-semibold tracking-[-0.03em] md:text-4xl" aria-label="Conecte. Automatize. Evolua.">
            {TAGLINE.map((t) => (
              <span key={t} className="inline-block overflow-hidden" aria-hidden>
                <span className="vc-tag inline-block">{t}</span>
              </span>
            ))}
          </p>
        </div>

        <div
          className="vc-window group relative mx-5 aspect-video cursor-pointer overflow-hidden rounded-2xl md:absolute md:inset-0 md:mx-0 md:aspect-auto md:rounded-none"
          onClick={openModal}
          data-cursor="Play"
        >
          <video
            data-autoplay
            className="h-full w-full object-cover"
            src="/velora/reel.mp4"
            poster="/velora/reel.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Trechos do comercial da Velora"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openModal();
            }}
            aria-label="Assistir comercial da Velora (2:44)"
            className="vc-play absolute bottom-3 left-3 flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-black shadow-2xl transition-transform hover:scale-105 md:bottom-10 md:left-auto md:right-10 md:h-28 md:w-28 md:flex-col md:justify-center md:gap-1 md:p-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full md:h-11 md:w-11" style={{ background: VEL }}>
              <Play className="h-4 w-4 fill-white text-white md:h-5 md:w-5" />
            </span>
            <span className="md:hidden">Assistir · 2:44</span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] md:inline">2:44</span>
          </button>
        </div>
        <div className="h-8 md:hidden" />
      </div>

      {/* Introdução do case */}
      <div className="relative px-5 pt-[16vh] md:px-10">
        <div className="vc-intro grid gap-8 md:grid-cols-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] md:col-span-3" style={{ color: "#8f8dff" }}>
            ( O case )
          </p>
          <h3 className="font-display text-[clamp(2rem,4.6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] md:col-span-9">
            Uma plataforma que reúne os canais, automatiza o que se repete e mostra a operação inteira em um só lugar.
          </h3>
        </div>
      </div>

      {/* Capítulos: texto fixo + clipes */}
      <div className="relative grid gap-10 px-5 py-[12vh] md:grid-cols-12 md:gap-10 md:px-10">
        <aside className="hidden md:col-span-4 md:block">
          <div className="sticky top-[22vh]">
            <div className="flex items-baseline gap-3 font-display font-bold tracking-[-0.06em]">
              <span className="text-[9rem] leading-none" style={{ color: VEL }}>
                0{active + 1}
              </span>
              <span className="text-2xl text-white/30">/ 0{chapters.length}</span>
            </div>
            <div className="vc-active-text mt-6" aria-live="polite">
              <h4 className="font-display text-3xl font-semibold tracking-[-0.03em]">{cur.title}</h4>
              <p className="mt-3 max-w-sm text-white/65">{cur.text}</p>
            </div>
            <div className="mt-10 flex gap-2">
              {chapters.map((c, i) => (
                <span key={c.id} className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= active ? VEL : "rgba(255,255,255,.12)" }} />
              ))}
            </div>
          </div>
        </aside>

        <div className="flex flex-col gap-20 md:col-span-8 md:gap-[16vh]">
          {chapters.map((c, i) => (
            <figure key={c.id} className="vc-chapter">
              <figcaption className="mb-5 md:hidden">
                <span className="font-mono text-xs" style={{ color: "#8f8dff" }}>
                  0{i + 1} / 0{chapters.length}
                </span>
                <h4 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">{c.title}</h4>
                <p className="mt-2 text-white/65">{c.text}</p>
              </figcaption>
              <div className="vc-clip relative overflow-hidden rounded-[18px] bg-[#eef1f6] shadow-[0_30px_80px_-30px_rgba(75,73,227,0.55)]">
                <video
                  data-autoplay
                  className="aspect-video w-full object-cover"
                  src={`/velora/c-${c.id}.mp4`}
                  poster={`/velora/c-${c.id}.jpg`}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={c.title}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Filme de marketing */}
      <div className="px-5 pb-[16vh] md:px-10">
        <div className="mk-head mb-10 grid gap-8 md:mb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: "#8f8dff" }}>
              ( Filme de marketing · 0:52 )
            </p>
            <h3
              className="flex flex-wrap gap-x-[0.22em] font-display text-[clamp(2.8rem,8vw,8rem)] font-bold leading-[0.92] tracking-[-0.055em]"
              aria-label="Teste grátis por 7 dias."
            >
              {MKT_TITLE.map((w) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.06em]" aria-hidden>
                  <span className="mk-word inline-block" style={w === "7" || w === "dias." ? { color: "#8f8dff" } : undefined}>
                    {w}
                  </span>
                </span>
              ))}
            </h3>
          </div>
          <div className="mk-side md:col-span-4">
            <p className="text-white/65">
              Do problema à solução em 52 segundos: a conversa que se perde, o atendimento organizado num só lugar e o convite para testar a
              plataforma.
            </p>
          </div>
        </div>

        <div
          className="mk-frame relative origin-top cursor-pointer overflow-hidden rounded-[20px] bg-[#0b0a1f] shadow-[0_40px_120px_-30px_rgba(75,73,227,0.65)]"
          onClick={() => mktMuted && watchMktWithSound()}
          data-cursor={mktMuted ? "Play" : undefined}
        >
          <video
            ref={mktRef}
            data-autoplay
            className="aspect-video w-full object-cover"
            src="/velora/marketing.mp4"
            poster="/velora/marketing.jpg"
            muted
            loop
            playsInline
            preload="none"
            aria-label="Filme de marketing da Velora: teste grátis por 7 dias"
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (mktBarRef.current && v.duration) mktBarRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
            }}
          />
          {mktMuted && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  watchMktWithSound();
                }}
                className="pointer-events-auto flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-sm font-semibold text-black shadow-2xl transition-transform hover:scale-105 md:gap-4 md:py-3 md:pl-3 md:pr-8 md:text-lg"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full md:h-14 md:w-14" style={{ background: VEL }}>
                  <Play className="h-4 w-4 fill-white text-white md:h-5 md:w-5" />
                </span>
                Assistir com som
              </button>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
            <span ref={mktBarRef} className="block h-full origin-left scale-x-0" style={{ background: VEL }} />
          </div>
          <div className="absolute right-3 top-3 flex gap-2 md:right-6 md:top-6">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleMktSound();
              }}
              className="flex items-center gap-2 rounded-full bg-black/55 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
              aria-pressed={!mktMuted}
            >
              {mktMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span className="hidden sm:inline">{mktMuted ? "Ativar som" : "Som ativado"}</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openMktFull();
              }}
              className="flex items-center gap-2 rounded-full bg-black/55 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
              aria-label="Assistir filme de marketing em tela cheia"
            >
              <Maximize2 className="h-4 w-4" />
              <span className="hidden sm:inline">Tela cheia</span>
            </button>
          </div>
        </div>
      </div>

      {/* Ficha técnica + CTAs */}
      <div className="vc-facts px-5 pb-[16vh] md:px-10">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="vc-fact bg-[#050507] p-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">{f.k}</dt>
              <dd className="mt-2 font-display text-lg font-semibold tracking-[-0.02em]">{f.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={VELORA_URL}
            target="_blank"
            rel="noreferrer"
            data-cursor="Abrir"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            Ver site ao vivo
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
          </a>
          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 font-semibold transition-colors hover:border-white hover:bg-white/5"
          >
            <Play className="h-4 w-4" /> Assistir comercial
          </button>
        </div>
      </div>

      <VideoModal open={film !== null} onClose={closeModal} src={film?.src ?? ""} poster={film?.poster} title={film?.title ?? ""} />
    </section>
  );
};

export default VeloraCase;
