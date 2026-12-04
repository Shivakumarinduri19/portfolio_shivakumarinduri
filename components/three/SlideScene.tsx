/* eslint-disable react-hooks/purity */
"use client";

import { useRef, useMemo, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";

interface SlideSceneProps {
  activeSlide: number;
}

const SLIDE_TRANSFORMS: Array<{
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
}> = [
  { pos: [1.85, 0.0, 0], rot: [0.15, 0.0, 0.1], scale: 1.05 },     // 0: Overview
  { pos: [-2.1, -0.2, -0.4], rot: [0.25, 1.2, -0.1], scale: 0.95 }, // 1: About
  { pos: [2.2, 0.3, -0.9], rot: [-0.15, 2.4, 0.15], scale: 0.88 }, // 2: Projects
  { pos: [0.0, -0.4, -1.3], rot: [0.35, 3.6, 0.0], scale: 0.82 },  // 3: Capabilities
  { pos: [-2.0, 0.3, -0.7], rot: [0.1, 4.4, -0.15], scale: 0.92 }, // 4: Honors
  { pos: [2.0, 0.2, -0.8], rot: [-0.1, 5.1, 0.12], scale: 0.9 },   // 5: Press
  { pos: [-2.1, -0.3, -0.9], rot: [0.2, 5.8, -0.1], scale: 0.86 }, // 6: Experience
  { pos: [0.0, 0.1, -0.5], rot: [0.15, 6.28, 0.0], scale: 1.02 },  // 7: Contact
];

function FloatingGeoNodes() {
  const groupRef = useRef<THREE.Group>(null!);

  const nodes = useMemo(
    () => [
      { pos: [-3.4, 1.6, -1.8] as [number, number, number], speed: 0.7, scale: 0.18, color: 0x38bdf8 },
      { pos: [3.2, -1.5, -1.5] as [number, number, number], speed: 0.9, scale: 0.14, color: 0x0ea5e9 },
      { pos: [-2.8, -1.7, -2.2] as [number, number, number], speed: 0.6, scale: 0.2, color: 0x60a5fa },
      { pos: [3.6, 1.7, -2.0] as [number, number, number], speed: 0.8, scale: 0.16, color: 0x38bdf8 },
      { pos: [0.2, 2.3, -2.5] as [number, number, number], speed: 0.5, scale: 0.15, color: 0x0284c7 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const cfg = nodes[idx];
      if (!cfg) return;
      child.rotation.x += delta * 0.4 * cfg.speed;
      child.rotation.y += delta * 0.55 * cfg.speed;
      child.position.y = cfg.pos[1] + Math.sin(t * cfg.speed + idx) * 0.28;
    });
  });

  return (
    <group ref={groupRef}>
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos} scale={n.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={n.color} wireframe transparent opacity={0.42} />
        </mesh>
      ))}
    </group>
  );
}

function GlobeAndParticles({ activeSlide }: { activeSlide: number }) {
  const parallaxRef = useRef<THREE.Group>(null!);
  const containerRef = useRef<THREE.Group>(null!);
  const earthRef = useRef<THREE.Points>(null!);
  const outerShellRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Group>(null!);
  const ring2Ref = useRef<THREE.Group>(null!);
  const pulseRingRef = useRef<THREE.Mesh>(null!);
  const starfieldRef = useRef<THREE.Points>(null!);
  const mouseRef = useRef({ x: 0, y: 0 });
  const boostSpeedRef = useRef(0);

  const { positions, colors } = useMemo(() => {
    const count = 2600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorA = new THREE.Color(0x0ea5e9); // Sky Blue
    const colorB = new THREE.Color(0x38bdf8); // Light Sky Blue

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      const r = 1.85;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mixed = colorA.clone().lerp(colorB, (i % 100) / 100);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }
    return { positions, colors };
  }, []);

  const starPositions = useMemo(() => {
    const count = 550;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.5 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const target = SLIDE_TRANSFORMS[activeSlide] || SLIDE_TRANSFORMS[0];

    boostSpeedRef.current = 1.8;

    gsap.to(containerRef.current.position, {
      x: target.pos[0],
      y: target.pos[1],
      z: target.pos[2],
      duration: 1.15,
      ease: "power3.out",
    });

    gsap.to(containerRef.current.rotation, {
      x: target.rot[0],
      y: target.rot[1],
      z: target.rot[2],
      duration: 1.25,
      ease: "power3.out",
    });

    gsap.to(containerRef.current.scale, {
      x: target.scale,
      y: target.scale,
      z: target.scale,
      duration: 1.15,
      ease: "power3.out",
    });
  }, [activeSlide]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    boostSpeedRef.current = Math.max(0, boostSpeedRef.current - delta * 2.2);

    if (earthRef.current) {
      earthRef.current.rotation.y += delta * (0.14 + boostSpeedRef.current * 0.45);
    }
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y -= delta * 0.08;
      outerShellRef.current.rotation.x += delta * 0.04;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * (0.24 + boostSpeedRef.current * 0.5);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * (0.18 + boostSpeedRef.current * 0.35);
    }
    if (starfieldRef.current) {
      starfieldRef.current.rotation.y += delta * 0.015;
    }

    if (pulseRingRef.current) {
      const cycle = (t * 0.45) % 1;
      const s = 1.0 + cycle * 0.65;
      pulseRingRef.current.scale.set(s, s, s);
      const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.28;
    }

    if (parallaxRef.current) {
      parallaxRef.current.rotation.y += (mouseRef.current.x * 0.28 - parallaxRef.current.rotation.y) * 0.04;
      parallaxRef.current.rotation.x += (mouseRef.current.y * 0.22 - parallaxRef.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={parallaxRef}>
      <points ref={starfieldRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.028}
          color={0x7dd3fc}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>

      <FloatingGeoNodes />

      <group ref={containerRef} position={[1.85, 0, 0]}>
        <points ref={earthRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            vertexColors
            transparent
            opacity={0.78}
            sizeAttenuation
          />
        </points>

        <mesh>
          <icosahedronGeometry args={[1.76, 2]} />
          <meshBasicMaterial color={0x0ea5e9} wireframe transparent opacity={0.12} />
        </mesh>

        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[2.02, 1]} />
          <meshBasicMaterial color={0x38bdf8} wireframe transparent opacity={0.1} />
        </mesh>

        <mesh ref={pulseRingRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
          <ringGeometry args={[1.9, 1.94, 64]} />
          <meshBasicMaterial
            color={0x0ea5e9}
            side={THREE.DoubleSide}
            transparent
            opacity={0.25}
          />
        </mesh>

        <group ref={ring1Ref} rotation={[1.15, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[2.35, 0.006, 6, 96]} />
            <meshBasicMaterial color={0x0ea5e9} transparent opacity={0.3} />
          </mesh>
          <mesh position={[2.35, 0, 0]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color={0x0284c7} />
          </mesh>
          <mesh position={[-2.35, 0, 0]}>
            <octahedronGeometry args={[0.05, 0]} />
            <meshBasicMaterial color={0x38bdf8} />
          </mesh>
        </group>

        <group ref={ring2Ref} rotation={[-0.85, 0.55, 0.3]}>
          <mesh>
            <torusGeometry args={[2.65, 0.004, 6, 96]} />
            <meshBasicMaterial color={0x38bdf8} transparent opacity={0.25} />
          </mesh>
          <mesh position={[0, 2.65, 0]}>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshBasicMaterial color={0x0ea5e9} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function SlideScene({ activeSlide }: SlideSceneProps) {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #e0f2fe 50%, #bae6fd 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            "radial-gradient(circle at 68% 42%, rgba(56, 189, 248, 0.22), rgba(14, 165, 233, 0.08) 45%, transparent 72%)",
        }}
      />
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <GlobeAndParticles activeSlide={activeSlide} />
        </Canvas>
      </Suspense>
    </div>
  );
}
