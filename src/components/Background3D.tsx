"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.08;
    meshRef.current.rotation.y = t * 0.12;
  });

  return (
    <Sphere args={[2.5, 32, 32]} ref={meshRef}>
      <MeshDistortMaterial
        color="#06b6d4"
        distort={0.3}
        speed={1.5}
        roughness={0.05}
        metalness={1.0}
        wireframe
        transparent
        opacity={0.8}
      />
    </Sphere>
  );
}

function FloatingIcons() {
  const group = useRef<THREE.Group>(null);
  const icons = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10
      ] as [number, number, number],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
      speed: 0.2 + Math.random() * 0.5
    }));
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      child.rotation.x += 0.01;
      child.rotation.y += 0.01;
      child.position.y += Math.sin(state.clock.elapsedTime * icons[i].speed) * 0.005;
    });
  });

  return (
    <group ref={group}>
      {icons.map((icon, i) => (
        <mesh key={i} position={icon.position} rotation={icon.rotation}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#06b6d4" : "#8b5cf6"} wireframe opacity={0.3} transparent />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (pointer.x * 0.4 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (-pointer.y * 0.4 - groupRef.current.rotation.x) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <AnimatedSphere />
      <FloatingIcons />
      <Stars radius={100} depth={50} count={1500} factor={4} saturation={0} fade speed={0.5} />
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={5} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={3} color="#06b6d4" />
    </group>
  );
}

export default function Background3D() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      pointerEvents: 'none',
      background: '#050505',
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: false,
          alpha: false,
        }}
        frameloop="always"
      >
        <Scene />
      </Canvas>
    </div>
  );
}
