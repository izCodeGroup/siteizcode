import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { projects, type Project } from "@/lib/projects";

type Props = { reduced: boolean };

const Card = ({ p }: { p: Project }) => {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, { rotateY: x * 14, rotateX: -y * 14, duration: 0.6, ease: "power3.out", transformPerspective: 900 });
    gsap.to(ref.current!.querySelector(".pc-media"), { x: x * -24, y: y * -24, duration: 0.6, ease: "power3.out" });
  };
  const onLeave = () => {
    gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" });
    gsap.to(ref.current!.querySelector(".pc-media"), { x: 0, y: 0, duration: 0.9, ease: "power3.out" });
  };

  const Inner = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
        {p.media.kind === "video" ? (
          <video className="pc-media absolute -inset-[6%] h-[112%] w-[112%] object-cover" src={p.media.src} autoPlay muted loop playsInline aria-label={p.media.alt} />
        ) : (
          <img
            className="pc-media absolute -inset-[6%] h-[112%] w-[112%] object-cover"
            style={{ objectPosition: p.media.position }}
            src={p.media.src}
            alt={p.media.alt}
            loading="lazy"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
          {p.id}
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#3399ff]">{p.category}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">{p.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">{p.description}</p>
        </div>
        {p.url && <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-white/70" aria-hidden />}
      </div>
    </>
  );

  return (
    <article ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="pr-card w-full shrink-0 md:w-[min(42vw,620px)]" style={{ transformStyle: "preserve-3d" }}>
      {p.url ? (
        <a href={p.url} target="_blank" rel="noreferrer" data-cursor="Ver" className="block">
          {Inner}
        </a>
      ) : (
        <div data-cursor="">{Inner}</div>
      )}
    </article>
  );
};

const ProjectsRail = ({ reduced }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current!;
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: ".pr-pin",
            start: "top top",
            end: () => `+=${dist()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.from(".pr-heading span", { yPercent: 110, stagger: 0.08, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 70%" } });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>(".pr-card").forEach((c) =>
          gsap.from(c, { y: 60, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 88%" } })
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="projetos" ref={ref} className="relative z-10 bg-[#050507]">
      <div className="pr-pin flex min-h-[100svh] flex-col justify-center overflow-hidden py-24">
        <div ref={trackRef} className={`flex flex-col gap-14 px-5 md:px-10 ${reduced ? "" : "md:w-max md:flex-row md:items-center md:gap-[6vw]"}`}>
          <div className="shrink-0 md:w-[34vw]">
            <p className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#3399ff]">
              <span className="h-px w-12 bg-[#3399ff]" /> Trabalhos
            </p>
            <h2 className="pr-heading font-display text-[clamp(3rem,8vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.06em] text-white">
              <span className="block overflow-hidden"><span className="inline-block">Mais</span></span>
              <span className="block overflow-hidden"><span className="inline-block">projetos</span></span>
              <span className="block overflow-hidden"><span className="inline-block text-white/35">entregues.</span></span>
            </h2>
          </div>
          {projects.map((p) => (
            <Card key={p.id} p={p} />
          ))}
          <div className="hidden w-[10vw] shrink-0 md:block" />
        </div>
      </div>
    </section>
  );
};

export default ProjectsRail;
