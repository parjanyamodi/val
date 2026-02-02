"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Float, 
  Stars,
  Sparkles,
  Center,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

// Floating particles
function FloatingParticles({ count = 200 }) {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    const color1 = new THREE.Color("#B76E79");
    const color2 = new THREE.Color("#FFB6C1");
    const color3 = new THREE.Color("#D4AF37");
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
      
      const color = [color1, color2, color3][Math.floor(Math.random() * 3)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

// Central glowing heart
function GlowingHeart() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 2, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <MeshDistortMaterial
          color="#B76E79"
          emissive="#722F37"
          emissiveIntensity={0.5}
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

// Portal orb component
interface PortalOrbProps {
  position: [number, number, number];
  color: string;
  onClick: () => void;
  label: string;
  icon: string;
}

function PortalOrb({ position, color, onClick, label, icon }: PortalOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current && glowRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      glowRef.current.scale.setScalar(1.2 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group position={position}>
        {/* Outer glow */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.15} />
        </mesh>
        
        {/* Main orb */}
        <mesh
          ref={meshRef}
          onClick={onClick}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            distort={0.2}
            speed={3}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
        
        {/* Sparkles around the orb */}
        <Sparkles
          count={30}
          scale={2}
          size={2}
          speed={0.5}
          color={color}
        />
      </group>
    </Float>
  );
}

// Name text - using regular Text instead of Text3D to avoid font loading issues
function NameText({ name }: { name: string }) {
  return (
    <Center position={[0, -1.5, 0]}>
      <mesh>
        <sphereGeometry args={[0.01, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </Center>
  );
}

interface GatewaySceneProps {
  onSelectWorld: (worldId: string) => void;
}

export default function GatewayScene({ onSelectWorld }: GatewaySceneProps) {
  const worlds = [
    { id: "starlight", color: "#4A90D9", position: [-3, 0, 0] as [number, number, number], label: "Starlight", icon: "✨" },
    { id: "timeless", color: "#D4AF37", position: [-1.5, -1.5, 1] as [number, number, number], label: "Timeless", icon: "📜" },
    { id: "bloom", color: "#FFB6C1", position: [0, 0.5, 2] as [number, number, number], label: "Bloom", icon: "🌸" },
    { id: "journey", color: "#B76E79", position: [1.5, -1.5, 1] as [number, number, number], label: "Journey", icon: "📖" },
    { id: "infinite", color: "#9B59B6", position: [3, 0, 0] as [number, number, number], label: "Infinite", icon: "💫" },
  ];

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      className="canvas-container"
      gl={{ antialias: true }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#F7E7CE" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#B76E79" />
      
      {/* Background stars */}
      <Stars
        radius={50}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
      
      {/* Floating particles */}
      <FloatingParticles count={300} />
      
      {/* Central glowing heart */}
      <GlowingHeart />
      
      {/* Portal orbs */}
      {worlds.map((world) => (
        <PortalOrb
          key={world.id}
          position={world.position}
          color={world.color}
          onClick={() => onSelectWorld(world.id)}
          label={world.label}
          icon={world.icon}
        />
      ))}
      
    </Canvas>
  );
}

