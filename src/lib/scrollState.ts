import { useEffect, useState } from "react";

/** Estado de scroll compartilhado (mutável, lido no loop do WebGL sem re-render). */
export const scrollState = {
  /** 0..1 da página inteira */
  progress: 0,
  /** px rolados */
  y: 0,
  velocity: 0,
  /** 0..1 dentro do primeiro viewport (hero) */
  hero: 0,
};

/** Mouse normalizado -1..1 (compartilhado com o WebGL). */
export const pointerState = { x: 0, y: 0, active: false };

const QUERY = "(prefers-reduced-motion: reduce)";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(QUERY).matches;

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
