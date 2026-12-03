import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { VELORA_URL } from "@/lib/projects";

const TITLE = "VELORA".split("");
const TAGS = ["SaaS", "WhatsApp Business API", "Landing page", "Motion & 3D"];

type Props = { reduced: boolean };

const VeloraCase = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".vc-pin", start: "top top", end: "+=220%", scrub: 1, pin: true, anticipatePin: 1 },
        });
        tl.from(".vc-letter", { yPercent: 120, ease: "power3.out", stagger: 0.05, duration: 0.5 }, 0)
          .from(".vc-kicker", { autoAlpha: 0, y: 20, duration: 0.3 }, 0.1)
          .fromTo(
            ".vc-media",
            { clipPath: "inset(32% 30% 32% 30% round 24px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1.2 },
            0.35
          )
          .fromTo(".vc-media img", { scale: 1.35 }, { scale: 1, ease: "power2.inOut", duration: 1.2 }, 0.35)
          .to(".vc-title", { yPercent: -30, autoAlpha: 0.0, duration: 0.6 }, 0.9)
          .fromTo(".vc-shade", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.2)
          .to(".vc-media img", { filter: "blur(8px) brightness(0.5)", scale: 1.06, duration: 0.5 }, 1.2)
          .from(".vc-info > *", { y: 40, autoAlpha: 0, stagger: 0.08, duration: 0.4 }, 1.3)
          .to({}, { duration: 0.4 });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.from(".vc-letter", {
          yPercent: 120,
          stagger: 0.05,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".vc-title", start: "top 85%" },
        });
      });

      gsap.fromTo(
        ".vc-shot",
        { yPercent: 10, scale: 1.25 },
        { yPercent: -10, scale: 1.25, ease: "none", scrollTrigger: { trigger: ".vc-gallery", start: "top bottom", end: "bottom top", scrub: true } }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="velora" ref={ref} className="relative z-10 bg-[#050507]">
      <div className="vc-pin relative flex min-h-[100svh] flex-col overflow-hidden md:h-[100svh]">
        <div className="vc-title pointer-events-none relative z-20 px-5 pt-28 md:absolute md:inset-x-0 md:top-0 md:px-10">
          <p className="vc-kicker mb-4 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#3399ff]">
            <span className="h-px w-12 bg-[#3399ff]" /> Projeto em destaque · 01
          </p>
          <h2 className="xp-giant flex overflow-hidden text-white" aria-label="Velora">
            {TITLE.map((l, i) => (
              <span key={i} className="vc-letter inline-block" aria-hidden>
                {l}
              </span>
            ))}
          </h2>
        </div>

        <div className="vc-media relative mt-8 aspect-[16/10] w-full md:absolute md:inset-0 md:mt-0 md:aspect-auto">
          <img src="/velora-hero.jpg" alt="Landing page da Velora" className="h-full w-full object-cover object-center" loading="lazy" />
          <div className="vc-shade absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10 max-md:hidden" />
        </div>

        <div className="vc-info relative z-20 flex flex-col gap-6 px-5 py-10 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:justify-between md:px-10 md:pb-12">
          <div className="max-w-xl">
            <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white md:text-5xl">
              Atendimento e campanhas, em ordem.
            </h3>
            <p className="mt-4 text-white/70 md:text-lg">
              Landing page do SaaS Velora: plataforma de atendimento e campanhas na API oficial do WhatsApp Business.
              Hero 3D interativo, narrativa por scroll e demos vivas do produto.
            </p>
          </div>
          <div className="flex flex-col gap-5 md:items-end">
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {TAGS.map((t) => (
                <li key={t} className="rounded-full border border-white/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={VELORA_URL}
              target="_blank"
              rel="noreferrer"
              data-cursor="Abrir"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-black transition-transform hover:scale-[1.04]"
            >
              Ver site ao vivo
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
            </a>
          </div>
        </div>
      </div>

      <div className="vc-gallery relative grid gap-5 px-5 py-[14vh] md:grid-cols-2 md:gap-8 md:px-10">
        {[
          { src: "/velora-inbox.jpg", alt: "Velora: caixa de entrada com todas as conversas", cap: "Caixa de entrada unificada" },
          { src: "/velora-produto.jpg", alt: "Velora: distribuição automática de conversas", cap: "Distribuição automática" },
        ].map((s, i) => (
          <figure key={s.src} className={i === 1 ? "md:mt-[18vh]" : ""}>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img src={s.src} alt={s.alt} loading="lazy" className="vc-shot aspect-[16/10] w-full scale-[1.25] object-cover" />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
              <span>{s.cap}</span>
              <span>0{i + 1}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default VeloraCase;
