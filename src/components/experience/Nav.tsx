import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { WHATSAPP_HREF } from "@/lib/contact";

const links = [
  { href: "#velora", label: "Destaque" },
  { href: "#projetos", label: "Projetos" },
  { href: "#servicos", label: "Serviços" },
];

type Props = { ready: boolean };

const Nav = ({ ready }: Props) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.from(".nav-item", { yPercent: -120, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.07, delay: 0.5 });
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-[60] mix-blend-difference">
      <nav className="flex items-center justify-between px-5 py-5 text-white md:px-10 md:py-7">
        <a href="#topo" className="nav-item font-display text-xl font-bold tracking-[-0.04em]" aria-label="izcode, voltar ao início">
          izcode<span className="text-[#3399ff]">.</span>
        </a>
        <ul className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.28em] md:flex">
          {links.map((l) => (
            <li key={l.href} className="nav-item">
              <a href={l.href} className="xp-link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noreferrer"
          className="nav-item rounded-full border border-white/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:bg-white hover:text-black"
        >
          Vamos conversar
        </a>
      </nav>
    </header>
  );
};

export default Nav;
