import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { WHATSAPP_HREF } from "@/lib/contact";
import { isFinePointer } from "@/lib/scrollState";

const LINES = ["Vamos construir", "juntos?"];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ{}<>/#*+=01";

function scramble(el: HTMLElement, final: string, duration = 1.2) {
  const o = { p: 0 };
  return gsap.to(o, {
    p: 1,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      const n = Math.floor(o.p * final.length);
      let s = final.slice(0, n);
      for (let i = n; i < final.length; i++) s += final[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = s;
    },
    onComplete: () => {
      el.textContent = final;
    },
  });
}

type Props = { reduced: boolean };

const FinalCTA = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".cta-line");
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 65%",
        once: true,
        onEnter: () => lines.forEach((el, i) => gsap.delayedCall(i * 0.25, () => scramble(el, LINES[i]))),
      });
      gsap.from(".cta-sub", { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 55%" } });
    }, ref);

    const btn = btnRef.current!;
    if (!isFinePointer()) return () => ctx.revert();
    const xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < r.width;
      xTo(near ? dx * 0.35 : 0);
      yTo(near ? dy * 0.35 : 0);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section id="contato" ref={ref} className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#050507] px-5 py-24 md:px-10">
      <div className="xp-cta-glow pointer-events-none absolute inset-0" aria-hidden />
      <p className="relative mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#3399ff]">
        <span className="h-px w-12 bg-[#3399ff]" /> Próximo projeto
      </p>
      <h2 className="relative font-display text-[clamp(2.6rem,11vw,12rem)] font-bold leading-[0.88] tracking-[-0.06em] text-white" aria-label="Vamos construir juntos?">
        {LINES.map((l, i) => (
          <span key={l} className={`cta-line block md:whitespace-nowrap ${i === 1 ? "text-[#3399ff]" : ""}`} aria-hidden>
            {l}
          </span>
        ))}
      </h2>
      <div className="cta-sub relative mt-14 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-white/65 md:text-lg">
          Conte a sua ideia. Respondemos em até 24h úteis com os próximos passos e uma proposta por escrito.
        </p>
        <a
          ref={btnRef}
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noreferrer"
          data-cursor=""
          className="group relative flex h-40 w-40 shrink-0 items-center justify-center self-start rounded-full bg-[#3399ff] text-center font-semibold text-black md:h-52 md:w-52 md:self-auto"
        >
          <span className="flex flex-col items-center gap-2 transition-transform duration-500 group-hover:scale-110">
            <ArrowUpRight className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
            Pedir proposta
          </span>
        </a>
      </div>
    </section>
  );
};

export default FinalCTA;
