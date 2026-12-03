import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const stats = [
  { value: 24, suffix: "h", label: "Primeiro retorno", hint: "em horário comercial" },
  { value: 100, suffix: "%", label: "Por escrito", hint: "escopo e entregas" },
  { value: 50, suffix: "+", label: "Projetos", hint: "sites, CRMs, sistemas" },
];

type Props = { reduced: boolean };

const Numbers = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".nb-value").forEach((el) => {
        const target = Number(el.dataset.value);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 2,
          ease: "expo.out",
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.from(".nb-item", { y: 60, autoAlpha: 0, stagger: 0.12, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} className="relative z-10 grid gap-12 bg-[#050507] px-5 pb-[16vh] md:grid-cols-3 md:px-10">
      {stats.map((s) => (
        <div key={s.label} className="nb-item border-t border-white/15 pt-6">
          <div className="font-display text-[clamp(4rem,10vw,10rem)] font-bold leading-none tracking-[-0.06em] text-white tabular-nums">
            <span className="nb-value" data-value={s.value}>
              {s.value}
            </span>
            <span className="text-[#3399ff]">{s.suffix}</span>
          </div>
          <p className="mt-4 font-semibold text-white">{s.label}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">{s.hint}</p>
        </div>
      ))}
    </section>
  );
};

export default Numbers;
