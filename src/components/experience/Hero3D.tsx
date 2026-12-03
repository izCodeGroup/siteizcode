import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { hasWebGL } from "./webgl";
import SilentBoundary from "./SilentBoundary";

const ParticleField = lazy(() => import("./ParticleField"));

type Props = { ready: boolean; reduced: boolean };

const WORD = "IZCODE".split("");

const Hero3D = ({ ready, reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const [webgl] = useState(hasWebGL);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      if (reduced) return;
      const tl = gsap.timeline({ delay: 0.35 });
      tl.from(".hero-letter", { yPercent: 115, rotate: 6, duration: 1.4, ease: "expo.out", stagger: 0.07 })
        .from(".hero-fade", { y: 30, autoAlpha: 0, duration: 1, ease: "power3.out", stagger: 0.12 }, 0.5);

      gsap.to(".hero-letter-wrap", {
        yPercent: (i) => -40 - i * 18,
        autoAlpha: 0,
        ease: "none",
        stagger: 0.02,
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-out", {
        y: -80,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "40% top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [ready, reduced]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div className="xp-vignette absolute inset-0" />
        {webgl && (
          <SilentBoundary>
            <Suspense fallback={null}>
              <ParticleField ready={ready} reduced={reduced} />
            </Suspense>
          </SilentBoundary>
        )}
      </div>

      <section id="topo" ref={ref} className="relative z-10 flex h-[100svh] flex-col justify-between px-5 pb-6 pt-28 md:px-10 md:pb-8 md:pt-32">
        <div className="hero-out flex items-start justify-between gap-6">
          <p className="hero-fade max-w-[19rem] font-display text-lg leading-snug text-white/85 md:text-2xl">
            Software sob medida, na fronteira do digital.
          </p>
          <p className="hero-fade hidden text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.28em] text-white/50 md:block">
            Desenvolvimento
            <br />
            CRM · Integrações
            <br />
            Minas Gerais, BR
          </p>
        </div>

        <div>
          <div className="hero-out"><div className="hero-fade mb-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/55 md:text-[11px]">
            <span>( Estúdio de software )</span>
            <span className="flex items-center gap-3">
              Role para explorar <span className="xp-scroll-dot" />
            </span>
          </div></div>
          <h1 className="xp-giant flex justify-between overflow-hidden text-white !text-[21.5vw]" aria-label="izcode">
            {WORD.map((l, i) => (
              <span key={i} className="hero-letter-wrap inline-block" aria-hidden>
                <span className="hero-letter inline-block">{l}</span>
              </span>
            ))}
          </h1>
        </div>
      </section>
    </>
  );
};

export default Hero3D;
