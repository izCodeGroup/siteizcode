import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const services = [
  { title: "Sites", text: "Landing pages e sites institucionais com animação, 3D e foco em conversão.", items: ["Landing pages", "Institucionais", "E-commerce"] },
  { title: "Sistemas", text: "Sistemas web e desktop sob medida para a operação do seu negócio.", items: ["Web apps", "Desktop offline", "Painéis"] },
  { title: "CRM", text: "CRMs personalizados para organizar clientes, vendas e atendimento.", items: ["Funil de vendas", "Atendimento", "Relatórios"] },
  { title: "Integrações", text: "Conectamos suas ferramentas: WhatsApp, pagamentos, APIs e automações.", items: ["WhatsApp API", "Pagamentos", "Automações"] },
];

type Props = { reduced: boolean };

const ServicesList = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".sv-row").forEach((row) => {
        gsap.from(row.querySelector(".sv-title"), {
          yPercent: 100,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 88%" },
        });
        gsap.from(row.querySelector(".sv-line"), {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 92%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="servicos" ref={ref} className="relative z-10 bg-[#050507] px-5 py-[16vh] md:px-10">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#3399ff]">
          <span className="h-px w-12 bg-[#3399ff]" /> O que fazemos
        </p>
        <p className="max-w-sm text-white/60">Do primeiro rascunho ao que roda em produção — com escopo validado e marcos claros.</p>
      </div>
      <ul>
        {services.map((s, i) => (
          <li key={s.title} className="sv-row group relative" data-cursor="">
            <span className="sv-line absolute inset-x-0 top-0 block h-px origin-left bg-white/15" />
            <div className="relative overflow-hidden py-6 md:py-8">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-[#3399ff] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" aria-hidden />
              <div className="relative flex items-baseline gap-5 md:gap-10">
                <span className="font-mono text-xs text-white/40 transition-colors group-hover:text-black">0{i + 1}</span>
                <span className="block overflow-hidden">
                  <span className="sv-title block font-display text-[clamp(2.8rem,9vw,9rem)] font-bold leading-[0.95] tracking-[-0.06em] text-white transition-[color,transform] duration-500 group-hover:translate-x-4 group-hover:text-black">
                    {s.title}
                  </span>
                </span>
              </div>
              <div className="relative grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4 pt-4 md:flex-row md:items-end md:justify-between md:pl-[4.5rem]">
                    <p className="max-w-md text-white/70 transition-colors group-hover:text-black/80">{s.text}</p>
                    <ul className="flex flex-wrap gap-2">
                      {s.items.map((it) => (
                        <li key={it} className="rounded-full border border-white/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 transition-colors group-hover:border-black/40 group-hover:text-black">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <span className="block h-px bg-white/15" />
    </section>
  );
};

export default ServicesList;
