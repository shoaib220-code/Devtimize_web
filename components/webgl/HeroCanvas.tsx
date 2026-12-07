'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Hero WebGL: a full-screen liquid shader (domain-warped noise that bends around the cursor)
 * with a 3D clear-coated torus knot, rings and satellites floating in front of it.
 * One canvas, one render loop. Pauses off-screen, one still frame for reduced motion.
 */

/** Hero scroll progress 0..1, written by a passive listener, read in render loops. */
const scroll = { p: 0 };

const SIGNAL = '#ff5a1f';
const PAPER = '#f4f0e6';
const TEAL = '#1d8a90';

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const frag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uRes;
  uniform float uScroll;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + 17.3; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
    vec2 p = (vUv - 0.5) * aspect * 2.4;
    vec2 m = (uMouse - 0.5) * aspect * 2.4;
    float t = uTime * (0.11 + uScroll * 0.25);
    p *= 1.0 + uScroll * 0.9;

    // liquid bulge around the cursor
    float d = length(p - m);
    p += (p - m) * 0.45 * exp(-d * 1.8);

    vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
    vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.5 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.5 * t));
    float f = fbm(p + 3.6 * r);

    vec3 ink = vec3(0.07, 0.075, 0.09);
    vec3 teal = vec3(0.17, 0.18, 0.21); // graphite
    vec3 orange = vec3(1.0, 0.36, 0.12);
    vec3 paper = vec3(0.96, 0.94, 0.9);

    teal = mix(teal, orange * 0.4, uScroll * 0.35);
    vec3 col = mix(ink, teal, clamp(f * f * 3.2, 0.0, 1.0));
    col = mix(col, orange, 0.42 * clamp(length(q) * 1.1 * smoothstep(0.38, 0.85, f), 0.0, 1.0));
    col = mix(col, paper, smoothstep(0.80, 1.0, f) * 0.55);
    col += 0.06 * (hash(vUv * uRes + uTime) - 0.5); // fine film grain
    col *= 1.0 - 0.6 * smoothstep(0.45, 1.25, length(vUv - 0.5) * 1.7);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function Liquid() {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const size = useThree((s) => s.size);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0.7, 0.5) }, uRes: { value: new THREE.Vector2(1, 1) }, uScroll: { value: 0 } }),
    [],
  );
  useFrame((s, dt) => {
    const u = mat.current.uniforms;
    u.uTime.value += dt;
    u.uScroll.value = THREE.MathUtils.damp(u.uScroll.value, scroll.p, 4, dt);
    u.uRes.value.set(size.width, size.height);
    const tx = s.pointer.x * 0.5 + 0.5;
    const ty = s.pointer.y * 0.5 + 0.5;
    u.uMouse.value.x = THREE.MathUtils.damp(u.uMouse.value.x, tx, 3, dt);
    u.uMouse.value.y = THREE.MathUtils.damp(u.uMouse.value.y, ty, 3, dt);
  });
  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} depthWrite={false} depthTest={false} toneMapped={false} />
    </mesh>
  );
}

function Ring({ radius, tube, speed, tilt, color }: { radius: number; tube: number; speed: [number, number]; tilt: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    ref.current.rotation.x += dt * speed[0];
    ref.current.rotation.y += dt * speed[1];
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, tube, 48, 200]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.22} />
    </mesh>
  );
}

function Satellite({ orbit, speed, phase, size, color }: { orbit: number; speed: number; phase: number; size: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((s) => {
    const t = s.clock.elapsedTime * speed + phase;
    ref.current.position.set(Math.cos(t) * orbit, Math.sin(t * 0.7) * orbit * 0.45, Math.sin(t) * orbit);
    ref.current.rotation.x = t;
    ref.current.rotation.z = t * 0.6;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[size, 0]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.28} flatShading />
    </mesh>
  );
}

function Object3D() {
  const group = useRef<THREE.Group>(null!);
  const knot = useRef<THREE.Mesh>(null!);
  const viewport = useThree((s) => s.viewport);
  useFrame((s, dt) => {
    const wide = s.size.width >= 1024;
    const sp = scroll.p;
    const targetX = (wide ? viewport.width * 0.22 : 0) * (1 - sp);
    const targetY = (wide ? 0 : viewport.height * 0.2) + sp * viewport.height * 0.12;
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX + s.pointer.x * 0.25, 4, dt);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY + s.pointer.y * 0.2, 4, dt);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, s.pointer.x * 0.7 + sp * Math.PI * 1.2, 3, dt);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, sp * 0.9, 3, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -s.pointer.y * 0.45, 3, dt);
    knot.current.rotation.x += dt * 0.35;
    knot.current.rotation.y += dt * 0.5;
    knot.current.scale.setScalar(1 + Math.sin(s.clock.elapsedTime * 1.6) * 0.035);
    const s0 = (wide ? 1.15 : 0.85) * (1 + sp * 1.1);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, s0, 4, dt));
  });
  return (
    <group ref={group}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[0.62, 0.2, 280, 40, 2, 3]} />
        <meshPhysicalMaterial color={SIGNAL} emissive={SIGNAL} emissiveIntensity={0.35} roughness={0.14} metalness={0.2} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <Ring radius={1.5} tube={0.05} speed={[0.35, 0.18]} tilt={[Math.PI / 2.4, 0, 0]} color={PAPER} />
      <Ring radius={2.0} tube={0.04} speed={[-0.12, 0.3]} tilt={[0.3, Math.PI / 3, 0.4]} color={TEAL} />
      <Ring radius={2.55} tube={0.03} speed={[0.2, -0.22]} tilt={[-0.5, 0.2, Math.PI / 4]} color={PAPER} />
      <Satellite orbit={1.5} speed={0.9} phase={0} size={0.13} color={SIGNAL} />
      <Satellite orbit={2.0} speed={0.6} phase={2} size={0.11} color={PAPER} />
      <Satellite orbit={2.55} speed={0.45} phase={4} size={0.15} color={TEAL} />
      <Satellite orbit={1.75} speed={-0.7} phase={1} size={0.09} color={PAPER} />
    </group>
  );
}

export default function HeroCanvas() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const h = wrap.current?.parentElement?.offsetHeight ?? window.innerHeight;
      scroll.p = Math.min(1, Math.max(0, window.scrollY / h));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    try {
      const c = document.createElement('canvas');
      setWebgl(Boolean(c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      setWebgl(false);
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      {webgl ? (
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 8.6], fov: 42 }}
          frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
          gl={{ antialias: true }}
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
        >
          <ambientLight intensity={0.8} />
          <pointLight position={[4, 3, 5]} intensity={70} color="#ffffff" />
          <pointLight position={[-5, -2, 3]} intensity={50} color={SIGNAL} />
          <pointLight position={[0, 4, -4]} intensity={35} color={TEAL} />
          <Liquid />
          <Object3D />
        </Canvas>
      ) : (
        <div className="h-full w-full bg-[radial-gradient(circle_at_70%_40%,#ff5a1f55,transparent_55%),radial-gradient(circle_at_20%_80%,#0e5a5e88,transparent_55%)] bg-ink" />
      )}
    </div>
  );
}
