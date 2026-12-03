import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";
import { pointerState, scrollState } from "@/lib/scrollState";

/** Amostra pontos opacos de uma imagem e devolve posições xyz centralizadas (largura ~`width`). */
async function sampleLogoPoints(src: string, count: number, width = 6): Promise<Float32Array> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const size = 220;
  const c = document.createElement("canvas");
  const scale = size / Math.max(img.width, img.height);
  c.width = Math.round(img.width * scale);
  c.height = Math.round(img.height * scale);
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, c.width, c.height);
  const data = ctx.getImageData(0, 0, c.width, c.height).data;

  const filled: number[] = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      if (data[(y * c.width + x) * 4 + 3] > 128) {
        filled.push(x, y);
        minX = Math.min(minX, x); maxX = Math.max(maxX, x);
        minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
    }
  }
  const out = new Float32Array(count * 3);
  const n = filled.length / 2;
  if (!n) return out;
  const k = width / (maxX - minX || 1);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  for (let i = 0; i < count; i++) {
    const j = Math.floor(Math.random() * n) * 2;
    out[i * 3] = (filled[j] - cx + Math.random() - 0.5) * k;
    out[i * 3 + 1] = -(filled[j + 1] - cy + Math.random() - 0.5) * k;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
  }
  return out;
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform vec3 uMouse;
  uniform float uMouseStrength;
  attribute vec3 aRandom;
  attribute float aSize;
  varying float vTone;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float t = uTime * 0.35;
    vec3 scattered = aRandom * 11.0;

    // montagem: do caos para o logo
    float intro = smoothstep(0.0, 1.0, clamp(uIntro * 1.4 - aSize * 0.25, 0.0, 1.0));
    p = mix(scattered, p, intro);

    // fluxo orgânico
    p.x += sin(t + p.y * 1.7 + aRandom.z * 6.0) * 0.05;
    p.y += cos(t * 1.2 + p.x * 1.3 + aRandom.x * 6.0) * 0.05;
    p.z += sin(t * 0.8 + p.x * 2.0 + aRandom.y * 6.0) * 0.12;

    // repulsão do mouse
    vec2 d = p.xy - uMouse.xy;
    float dist = length(d);
    float f = smoothstep(1.6, 0.0, dist) * uMouseStrength;
    p.xy += normalize(d + 0.0001) * f * 0.9;
    p.z += f * 1.4;

    // dispersão com o scroll (explode e gira)
    float s = smoothstep(0.0, 1.0, uScroll);
    p += aRandom * s * 7.0;
    float a = s * 1.2 + aRandom.x * s * 0.6;
    p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (34.0 / -mv.z) * (1.0 + f * 1.5);
    vTone = clamp(aRandom.y * 0.5 + 0.5 + f, 0.0, 1.0);
    vAlpha = mix(1.0, 0.55, s);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vTone;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    vec3 col = mix(uColorA, uColorB, vTone);
    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

type FieldProps = { count: number; ready: boolean; interactive: boolean; reduced: boolean };

function Field({ count, ready, interactive, reduced }: FieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions, setPositions] = useState<Float32Array | null>(null);
  const { camera, viewport } = useThree();
  const mouse = useRef(new THREE.Vector3(99, 99, 0));

  useEffect(() => {
    let alive = true;
    sampleLogoPoints("/footo-removebg-preview.png", count, Math.min(5.6, viewport.width * 0.78)).then((p) => alive && setPositions(p));
    return () => {
      alive = false;
    };
  }, [count, viewport.width]);

  const { randoms, sizes } = useMemo(() => {
    const r = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(0.3 + Math.random() * 0.7);
      r.set([v.x, v.y, v.z], i * 3);
      s[i] = Math.random() < 0.04 ? 3 + Math.random() * 3 : 0.6 + Math.random() * 1.2;
    }
    return { randoms: r, sizes: s };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntro: { value: reduced ? 1 : 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStrength: { value: interactive ? 1 : 0 },
      uColorA: { value: new THREE.Color("#3399ff") },
      uColorB: { value: new THREE.Color("#eaf4ff") },
    }),
    [interactive, reduced]
  );

  useEffect(() => {
    if (!ready || reduced) return;
    const tw = gsap.to(uniforms.uIntro, { value: 1, duration: 3.2, ease: "expo.out", delay: 0.15 });
    return () => {
      tw.kill();
    };
  }, [ready, reduced, uniforms]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    if (!reduced) uniforms.uTime.value += delta;
    const hero = reduced ? 0 : scrollState.hero;
    uniforms.uScroll.value += (hero - uniforms.uScroll.value) * 0.08;

    if (interactive && pointerState.active) {
      mouse.current.set((pointerState.x * viewport.width) / 2, (pointerState.y * viewport.height) / 2, 0);
    }
    uniforms.uMouse.value.lerp(mouse.current, 0.12);

    if (!reduced) {
      const targetZ = 9 - hero * 4;
      camera.position.z += (targetZ - camera.position.z) * 0.06;
      camera.position.x += (pointerState.x * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (pointerState.y * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      pts.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.18 + scrollState.progress * Math.PI * 0.6;
      pts.rotation.z = scrollState.progress * 0.4;
    }
  });

  if (!positions) return null;
  return (
    <points ref={pointsRef} position={[0, viewport.width < 7 ? 0.9 : 0.5, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

type Props = { ready: boolean; reduced: boolean };

const ParticleField = ({ ready, reduced }: Props) => {
  const [cfg] = useState(() => {
    const small = window.innerWidth < 768;
    return {
      count: small ? 4000 : 12000,
      interactive: !small && window.matchMedia("(pointer: fine)").matches && !reduced,
    };
  });
  return (
    <Canvas
      className="!fixed inset-0 !h-[100lvh] !w-full"
      camera={{ position: [0, 0, 9], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
    >
      <Field count={cfg.count} ready={ready} interactive={cfg.interactive} reduced={reduced} />
    </Canvas>
  );
};

export default ParticleField;
