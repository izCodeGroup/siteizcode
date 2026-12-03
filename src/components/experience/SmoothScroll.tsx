import { createContext, ReactNode, useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { pointerState, prefersReducedMotion, scrollState } from "@/lib/scrollState";

const LenisContext = createContext<{ current: Lenis | null }>({ current: null });

type Props = { children: ReactNode; locked?: boolean };

const SmoothScroll = ({ children, locked = false }: Props) => {
  const lenisRef = useRef<Lenis | null>(null);
  const firstUnlock = useRef(true);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const update = (y: number, velocity: number) => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.y = y;
      scrollState.velocity = velocity;
      scrollState.progress = Math.min(1, Math.max(0, y / max));
      scrollState.hero = Math.min(1, Math.max(0, y / window.innerHeight));
    };

    let tick: ((t: number) => void) | null = null;
    let onNative: (() => void) | null = null;

    if (!reduced) {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", (l: Lenis) => {
        update(l.scroll, l.velocity);
        ScrollTrigger.update();
      });
      tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } else {
      onNative = () => update(window.scrollY, 0);
      window.addEventListener("scroll", onNative, { passive: true });
    }

    const onPointer = (e: PointerEvent) => {
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerState.active = true;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#" || id === "#topo" ? 0 : document.querySelector<HTMLElement>(id);
      if (el === null) return;
      e.preventDefault();
      history.replaceState(null, "", el === 0 ? location.pathname : id);
      if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.6 });
      else if (el === 0) window.scrollTo({ top: 0 });
      else el.scrollIntoView();
    };
    document.addEventListener("click", onClick);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("orientationchange", onResize);

    // Recalcula gatilhos quando a altura real do conteúdo muda (fontes, imagens, vídeo).
    let lastH = 0;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      const main = document.querySelector("main");
      const h = main ? main.offsetHeight : 0;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    const observed = document.querySelectorAll("main > section");
    observed.forEach((s) => ro.observe(s));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      if (tick) gsap.ticker.remove(tick);
      if (onNative) window.removeEventListener("scroll", onNative);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("orientationchange", onResize);
      ro.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const l = lenisRef.current;
    document.documentElement.classList.toggle("is-locked", locked);
    if (!l) return;
    if (locked) l.stop();
    else {
      l.start();
      if (firstUnlock.current) {
        firstUnlock.current = false;
        l.scrollTo(0, { immediate: true, force: true });
        const target = location.hash.length > 1 ? document.querySelector<HTMLElement>(location.hash) : null;
        if (target) {
          ScrollTrigger.refresh();
          requestAnimationFrame(() => l.scrollTo(target, { duration: 1.4 }));
        }
      }
      ScrollTrigger.refresh();
    }
  }, [locked]);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
};

export default SmoothScroll;
