import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { gsap } from "@/lib/gsap";

type Props = { open: boolean; onClose: () => void; src: string; poster?: string; title: string };

const VideoModal = ({ open, onClose, src, poster, title }: Props) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current!;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add("is-locked");
    gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: "power2.out" });
    gsap.fromTo(root.querySelector(".vm-frame"), { scale: 0.92, y: 30 }, { scale: 1, y: 0, duration: 0.7, ease: "expo.out" });
    closeRef.current?.focus();
    const video = videoRef.current;
    video?.play().catch(() => undefined);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("is-locked");
      video?.pause();
      prevFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-lenis-prevent
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-10"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        ref={closeRef}
        onClick={onClose}
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black md:right-8 md:top-8"
        aria-label="Fechar vídeo"
      >
        <X className="h-5 w-5" />
      </button>
      <div className="vm-frame w-full max-w-6xl overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-20px_rgba(75,73,227,0.6)]">
        <video ref={videoRef} src={src} poster={poster} controls playsInline className="aspect-video w-full" />
      </div>
    </div>,
    document.body
  );
};

export default VideoModal;
