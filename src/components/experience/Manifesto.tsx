import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const TEXT =
  "Somos uma empresa de software. Criamos sites, sistemas e CRMs sob medida — com escopo claro, prazo combinado e a mesma equipe do primeiro rascunho até o que roda em produção.";

type Props = { reduced: boolean };

const Manifesto = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mf-word",
        { opacity: 0.12, y: 14 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".mf-text", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        }
      );
      gsap.from(".mf-label", {
        xPercent: -30,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} className="relative z-10 px-5 py-[22vh] md:px-10">
      <div className="mf-label mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#3399ff]">
        <span className="h-px w-12 bg-[#3399ff]" /> Quem somos
      </div>
      <p className="mf-text max-w-[22ch] font-display text-[clamp(2.1rem,6.2vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white">
        {TEXT.split(" ").map((w, i) => (
          <span key={i} className="mf-word inline-block whitespace-pre">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
};

export default Manifesto;
