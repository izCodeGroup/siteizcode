import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/scrollState";

type Props = { onDone: () => void };

const LETTERS = "izcode".split("");

const Preloader = ({ onDone }: Props) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const root = rootRef.current!;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (prefersReducedMotion()) {
      const t = window.setTimeout(() => {
        root.style.display = "none";
        doneRef.current();
      }, 250);
      return () => window.clearTimeout(t);
    }

    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".pl-letter", { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 0)
        .to(
          counter,
          {
            v: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0
        )
        .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
        .to(".pl-letter", { yPercent: -110, duration: 0.6, ease: "expo.in", stagger: 0.03 }, ">-0.05")
        .to(".pl-meta", { autoAlpha: 0, duration: 0.3 }, "<")
        .add(() => doneRef.current(), ">-0.15")
        .to(root, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<")
        .set(root, { display: "none" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="xp-preloader" aria-hidden>
      <div className="flex overflow-hidden font-display text-[18vw] font-bold leading-[0.85] tracking-[-0.06em] md:text-[11vw]">
        {LETTERS.map((l, i) => (
          <span key={i} className="pl-letter inline-block">
            {l}
          </span>
        ))}
      </div>
      <div className="pl-meta absolute bottom-8 left-6 right-6 flex items-end justify-between font-mono text-xs uppercase tracking-[0.3em] text-white/60 md:left-10 md:right-10">
        <span>Carregando experiência</span>
        <span ref={countRef} className="font-display text-5xl font-semibold tracking-tight text-white md:text-7xl">
          000
        </span>
      </div>
      <div ref={barRef} className="pl-meta absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#3399ff]" />
    </div>
  );
};

export default Preloader;
