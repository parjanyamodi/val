"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import BackButton from "../BackButton";
import { loveData } from "@/lib/content";

// Luxurious tall candle with dramatic flame
function LuxuryCandle({ position, scale = 1, delay = 0 }: { position: [number, number, number]; scale?: number; delay?: number }) {
  const flameRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const outerFlameRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (flameRef.current && lightRef.current) {
      const flicker1 = Math.sin(time * 12 + position[0] * 5) * 0.2;
      const flicker2 = Math.cos(time * 18 + position[1] * 3) * 0.15;
      const flicker3 = Math.sin(time * 25) * 0.08;
      
      flameRef.current.scale.y = 1 + flicker1 + flicker2;
      flameRef.current.scale.x = 1 + flicker3 * 0.5;
      flameRef.current.rotation.z = flicker1 * 0.15;
      
      lightRef.current.intensity = 4 + flicker1 * 3 + flicker2 * 2;
    }
    
    if (outerFlameRef.current) {
      outerFlameRef.current.rotation.y = time * 1.5;
    }
    
    if (glowRef.current) {
      const glowPulse = 1 + Math.sin(time * 6) * 0.3;
      glowRef.current.scale.setScalar(glowPulse);
    }
  });

  if (!visible) return null;

  return (
    <group position={position} scale={scale}>
      {/* Ornate golden candle holder - base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.22, 0.08, 32]} />
        <meshStandardMaterial color="#B8860B" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Holder stem */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 0.1, 32]} />
        <meshStandardMaterial color="#DAA520" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Holder cup */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.1, 32]} />
        <meshStandardMaterial color="#C9A227" metalness={0.9} roughness={0.15} />
      </mesh>
      
      {/* Candle body - rich cream, taller */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.06, 0.07, 0.95, 16]} />
        <meshStandardMaterial 
          color="#FFF8E7" 
          roughness={0.8}
          emissive="#FFA500"
          emissiveIntensity={0.05}
        />
      </mesh>
      
      {/* Dripping wax */}
      {[0, 1.2, 2.4, 3.8, 5].map((angle, i) => (
        <group key={i}>
          <mesh position={[Math.cos(angle) * 0.06, 0.9 - i * 0.12, Math.sin(angle) * 0.06]}>
            <sphereGeometry args={[0.022 + Math.sin(i * 1.5) * 0.008, 12, 12]} />
            <meshStandardMaterial color="#FFF8DC" roughness={0.85} />
          </mesh>
          <mesh position={[Math.cos(angle + 0.3) * 0.065, 0.75 - i * 0.14, Math.sin(angle + 0.3) * 0.065]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshStandardMaterial color="#FFFACD" roughness={0.85} />
          </mesh>
        </group>
      ))}
      
      {/* Wick */}
      <mesh position={[0, 1.22, 0]}>
        <cylinderGeometry args={[0.004, 0.003, 0.06, 6]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Flame group */}
      <group ref={flameRef} position={[0, 1.32, 0]}>
        {/* Outer flame glow */}
        <mesh ref={glowRef} position={[0, 0.03, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#FF6B00" transparent opacity={0.1} />
        </mesh>
        
        {/* Outer flame - orange */}
        <mesh ref={outerFlameRef}>
          <coneGeometry args={[0.04, 0.18, 16]} />
          <meshBasicMaterial color="#FF4500" transparent opacity={0.9} />
        </mesh>
        
        {/* Middle flame - bright orange */}
        <mesh position={[0, -0.01, 0]} scale={[0.7, 0.8, 0.7]}>
          <coneGeometry args={[0.04, 0.15, 16]} />
          <meshBasicMaterial color="#FF8C00" transparent opacity={0.95} />
        </mesh>
        
        {/* Inner flame - yellow */}
        <mesh position={[0, -0.025, 0]} scale={[0.45, 0.6, 0.45]}>
          <coneGeometry args={[0.04, 0.12, 12]} />
          <meshBasicMaterial color="#FFD700" />
        </mesh>
        
        {/* Core - white hot */}
        <mesh position={[0, -0.045, 0]} scale={[0.2, 0.3, 0.2]}>
          <coneGeometry args={[0.04, 0.08, 8]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>
      
      {/* Dynamic warm light - at flame height */}
      <pointLight
        ref={lightRef}
        position={[0, 1.4, 0]}
        intensity={5}
        distance={6}
        color="#FF8833"
        decay={2}
      />
      
      {/* Ambient glow - around candle body */}
      <pointLight
        position={[0, 0.8, 0]}
        intensity={2}
        distance={3}
        color="#FFAA55"
        decay={2}
      />
    </group>
  );
}

// Envelope flap geometry component
function EnvelopeFlap() {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      -1.5, 0, 0,
      1.5, 0, 0,
      0, 0.7, 0,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh position={[0, 0.65, 0.03]} rotation={[0.2, 0, 0]} geometry={geometry}>
      <meshStandardMaterial color="#E8D4B8" side={THREE.DoubleSide} roughness={0.8} />
    </mesh>
  );
}

// Magnificent wax-sealed envelope
function MagnificentEnvelope({ onClick, opened, breaking }: { onClick: () => void; opened: boolean; breaking: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const envelopeRef = useRef<THREE.Mesh>(null);
  const sparkleIntensity = useRef(0);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (ref.current && !opened) {
      // Elegant floating motion
      ref.current.position.y = Math.sin(time * 0.6) * 0.1 + 0.5;
      ref.current.rotation.z = Math.sin(time * 0.4) * 0.03;
      ref.current.rotation.x = -0.1 + Math.sin(time * 0.3) * 0.02;
      
      // Scale animation
      const targetScale = hovered ? 1.08 : 1;
      ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
    
    if (sealRef.current && !opened) {
      // Seal pulsing with golden glow
      const pulse = 1 + Math.sin(time * 3) * (hovered ? 0.08 : 0.04);
      sealRef.current.scale.setScalar(pulse);
      sealRef.current.rotation.z = Math.sin(time * 0.5) * 0.05;
    }

    // Update sparkle intensity
    sparkleIntensity.current = hovered ? 1 : 0.4;
  });

  if (opened) return null;

  return (
    <Float speed={1} rotationIntensity={0.02} floatIntensity={0.08}>
      <group
        ref={ref}
        position={[0, 0.5, 2.5]}
        onClick={onClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        {/* Envelope shadow */}
        <mesh position={[0, -0.05, -0.1]} rotation={[-0.1, 0, 0]}>
          <planeGeometry args={[3.2, 2.1]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.3} />
        </mesh>

        {/* Envelope back layer */}
        <mesh ref={envelopeRef} position={[0, 0, -0.03]}>
          <boxGeometry args={[3, 2, 0.03]} />
          <meshStandardMaterial 
            color="#E8D4B8" 
            roughness={0.85}
            metalness={0.02}
          />
        </mesh>
        
        {/* Envelope front - aged parchment */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3, 2, 0.03]} />
          <meshStandardMaterial 
            color="#F5E6D3" 
            roughness={0.8}
            metalness={0.02}
          />
        </mesh>
        
        {/* Envelope flap */}
        <EnvelopeFlap />
        
        {/* Decorative gold border */}
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[3.1, 2.1, 0.005]} />
          <meshStandardMaterial 
            color="#D4AF37" 
            metalness={0.85} 
            roughness={0.2} 
            transparent 
            opacity={0.4} 
          />
        </mesh>
        
        {/* Inner gold filigree lines */}
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[2.8, 1.8, 0.002]} />
          <meshStandardMaterial 
            color="#C9A227" 
            metalness={0.9} 
            roughness={0.15} 
            transparent 
            opacity={0.25} 
          />
        </mesh>

        {/* Magnificent wax seal */}
        <group ref={sealRef} position={[0, 0.55, 0.12]}>
          {/* Wax base - deep crimson */}
          <mesh>
            <cylinderGeometry args={[0.35, 0.4, 0.08, 32]} />
            <meshStandardMaterial
              color="#8B0000"
              emissive={hovered ? "#FF2020" : "#660000"}
              emissiveIntensity={hovered ? 0.5 : 0.2}
              roughness={0.35}
              metalness={0.15}
            />
          </mesh>
          
          {/* Wax seal drips - asymmetric */}
          {[0, 0.8, 1.9, 2.8, 4.0, 5.2].map((angle, i) => (
            <mesh key={i} position={[Math.cos(angle) * 0.32, -0.02, Math.sin(angle) * 0.32]}>
              <sphereGeometry args={[0.06 + Math.sin(i * 1.7) * 0.025, 12, 12]} />
              <meshStandardMaterial
                color="#8B0000"
                emissive="#660000"
                emissiveIntensity={0.15}
                roughness={0.4}
                metalness={0.1}
              />
            </mesh>
          ))}
          
          {/* Seal imprint ring */}
          <mesh position={[0, 0.045, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.025, 12, 32]} />
            <meshStandardMaterial 
              color="#5A0000" 
              roughness={0.5}
              metalness={0.2}
            />
          </mesh>
          
          {/* Heart center emblem */}
          <mesh position={[0, 0.055, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color="#AA0000"
              emissive="#FF3333"
              emissiveIntensity={hovered ? 0.6 : 0.25}
              roughness={0.4}
              metalness={0.25}
            />
          </mesh>
          
          {/* Inner heart glow */}
          <pointLight
            position={[0, 0.1, 0.1]}
            intensity={hovered ? 2 : 0.8}
            distance={1.5}
            color="#FF4444"
          />
        </group>
        
        {/* Decorative ribbon tails */}
        <group position={[0, 0.35, 0.06]}>
          <mesh position={[-0.18, 0, 0]} rotation={[0.1, 0, -0.4]}>
            <boxGeometry args={[0.4, 0.06, 0.015]} />
            <meshStandardMaterial color="#722F37" roughness={0.5} metalness={0.1} />
          </mesh>
          <mesh position={[0.18, 0, 0]} rotation={[0.1, 0, 0.4]}>
            <boxGeometry args={[0.4, 0.06, 0.015]} />
            <meshStandardMaterial color="#722F37" roughness={0.5} metalness={0.1} />
          </mesh>
          {/* Ribbon ends */}
          <mesh position={[-0.4, -0.12, 0]} rotation={[0.1, 0, -0.6]}>
            <boxGeometry args={[0.25, 0.05, 0.01]} />
            <meshStandardMaterial color="#5C1F27" roughness={0.6} />
          </mesh>
          <mesh position={[0.4, -0.12, 0]} rotation={[0.1, 0, 0.6]}>
            <boxGeometry args={[0.25, 0.05, 0.01]} />
            <meshStandardMaterial color="#5C1F27" roughness={0.6} />
          </mesh>
        </group>
        
        {/* Magical sparkles around envelope */}
        <Sparkles
          count={80}
          scale={4}
          size={3}
          speed={0.5}
          color="#FFD700"
          opacity={hovered ? 0.9 : 0.5}
        />
        
        {/* Seal glow effect */}
        <Sparkles
          count={30}
          scale={1.5}
          size={2}
          speed={0.8}
          color="#FF6B6B"
          opacity={hovered ? 0.8 : 0.4}
          position={[0, 0.55, 0.15]}
        />
        
        {/* Hover spotlight */}
        {hovered && (
          <>
            <pointLight
              position={[0, 0.5, 1]}
              intensity={3}
              distance={4}
              color="#FFD700"
            />
            <pointLight
              position={[0, 0, 1.5]}
              intensity={2}
              distance={3}
              color="#FFF8DC"
            />
          </>
        )}
      </group>
    </Float>
  );
}

// Floating embers and particles
function FloatingEmbers({ count = 60 }) {
  const ref = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      scales[i] = Math.random();
      speeds[i] = 0.5 + Math.random() * 1.5;
    }
    
    return { positions, scales, speeds };
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      const positions = ref.current.geometry.attributes.position.array as Float32Array;
      const time = state.clock.elapsedTime;
      
      for (let i = 0; i < count; i++) {
        // Upward drift with swirl
        positions[i * 3 + 1] += 0.008 * particles.speeds[i];
        positions[i * 3] += Math.sin(time * particles.speeds[i] + i * 0.5) * 0.003;
        positions[i * 3 + 2] += Math.cos(time * particles.speeds[i] * 0.7 + i) * 0.002;
        
        if (positions[i * 3 + 1] > 6) {
          positions[i * 3 + 1] = -5;
          positions[i * 3] = (Math.random() - 0.5) * 14;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
        }
      }
      
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.positions, 3));
    return geo;
  }, [particles.positions]);

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        color="#FF8C00"
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Golden dust motes
function GoldenMotes({ count = 120 }) {
  const ref = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      phases[i] = Math.random() * Math.PI * 2;
    }
    
    return { positions, phases };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.positions, 3));
    return geo;
  }, [particles.positions]);

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      ref.current.rotation.y = time * 0.015;
      ref.current.rotation.x = Math.sin(time * 0.1) * 0.05;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.025}
        color="#D4AF37"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Falling rose petals
function RosePetals({ count = 35 }) {
  const petalsRef = useRef<THREE.Group>(null);
  
  const petalsData = useMemo(() => 
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 16,
      y: Math.random() * 12 - 4,
      z: (Math.random() - 0.5) * 10 - 3,
      rotX: Math.random() * Math.PI,
      rotY: Math.random() * Math.PI,
      rotZ: Math.random() * Math.PI,
      rotSpeedX: (Math.random() - 0.5) * 0.025,
      rotSpeedY: (Math.random() - 0.5) * 0.02,
      rotSpeedZ: (Math.random() - 0.5) * 0.015,
      fallSpeed: 0.006 + Math.random() * 0.012,
      swaySpeed: 0.4 + Math.random() * 0.8,
      swayAmount: 0.015 + Math.random() * 0.025,
      scale: 0.1 + Math.random() * 0.08,
      colorIndex: Math.floor(Math.random() * 4),
    })), [count]);

  const petalGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-0.35, 0.35, -0.35, 0.85, 0, 1.1);
    shape.bezierCurveTo(0.35, 0.85, 0.35, 0.35, 0, 0);
    return new THREE.ShapeGeometry(shape);
  }, []);

  const colors = ["#DC143C", "#8B0000", "#B22222", "#C41E3A"];

  useFrame((state) => {
    if (petalsRef.current) {
      const time = state.clock.elapsedTime;
      petalsRef.current.children.forEach((child, i) => {
        const petal = petalsData[i];
        
        child.position.y -= petal.fallSpeed;
        child.position.x += Math.sin(time * petal.swaySpeed + i * 0.3) * petal.swayAmount;
        child.position.z += Math.cos(time * petal.swaySpeed * 0.5 + i) * petal.swayAmount * 0.5;
        child.rotation.x += petal.rotSpeedX;
        child.rotation.y += petal.rotSpeedY;
        child.rotation.z += petal.rotSpeedZ;
        
        if (child.position.y < -6) {
          child.position.y = 8;
          child.position.x = (Math.random() - 0.5) * 16;
        }
      });
    }
  });

  return (
    <group ref={petalsRef}>
      {petalsData.map((petal, i) => (
        <mesh
          key={i}
          position={[petal.x, petal.y, petal.z]}
          rotation={[petal.rotX, petal.rotY, petal.rotZ]}
          scale={petal.scale}
          geometry={petalGeometry}
        >
          <meshStandardMaterial
            color={colors[petal.colorIndex]}
            side={THREE.DoubleSide}
            transparent
            opacity={0.8}
            roughness={0.7}
            emissive={colors[petal.colorIndex]}
            emissiveIntensity={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// Floating light orbs (fireflies)
function Fireflies({ count = 25 }) {
  const ref = useRef<THREE.Group>(null);
  
  const firefliesData = useMemo(() =>
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 14,
      y: (Math.random() - 0.5) * 8,
      z: (Math.random() - 0.5) * 6,
      speed: 0.2 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      glowPhase: Math.random() * Math.PI * 2,
      size: 0.03 + Math.random() * 0.02,
    })), [count]);

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      ref.current.children.forEach((child, i) => {
        const data = firefliesData[i];
        child.position.x = data.x + Math.sin(time * data.speed + data.phase) * 0.8;
        child.position.y = data.y + Math.cos(time * data.speed * 0.6 + data.phase) * 0.5;
        child.position.z = data.z + Math.sin(time * data.speed * 0.4 + data.phase * 0.5) * 0.4;
        
        const glow = (Math.sin(time * 2.5 + data.glowPhase) + 1) * 0.5;
        child.scale.setScalar(data.size * (0.5 + glow));
      });
    }
  });

  return (
    <group ref={ref}>
      {firefliesData.map((data, i) => (
        <mesh key={i} position={[data.x, data.y, data.z]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#FFE4B5" transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// Ambient fog layer
function AmbientFog() {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      ref.current.rotation.z = time * 0.02;
      const material = ref.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.08 + Math.sin(time * 0.3) * 0.02;
    }
  });

  return (
    <mesh ref={ref} position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[30, 20]} />
      <meshBasicMaterial 
        color="#FF8C00" 
        transparent 
        opacity={0.08}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function LetterScene({ onOpenSeal, sealOpened, sealBreaking }: { onOpenSeal: () => void; sealOpened: boolean; sealBreaking: boolean }) {
  return (
    <>
      {/* Deep ambient light */}
      <ambientLight intensity={0.06} color="#2a1008" />
      
      {/* Warm spotlight from above */}
      <spotLight
        position={[0, 8, 5]}
        intensity={0.5}
        angle={0.5}
        penumbra={0.9}
        color="#FF9955"
        castShadow
      />
      
      {/* Rim lights */}
      <pointLight position={[-6, 3, 2]} intensity={0.3} color="#FF6600" distance={12} />
      <pointLight position={[6, 3, 2]} intensity={0.3} color="#FF6600" distance={12} />
      
      {/* Background gradient plane */}
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[40, 30]} />
        <meshBasicMaterial color="#0a0303" />
      </mesh>
      
      {/* Secondary background glow */}
      <mesh position={[0, 2, -7]}>
        <circleGeometry args={[6, 32]} />
        <meshBasicMaterial 
          color="#1a0505" 
          transparent 
          opacity={0.8}
        />
      </mesh>
      
      {/* Floor with subtle reflection */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial 
          color="#1a0808" 
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>
      
      {/* Warm floor glow */}
      <mesh position={[0, -1.95, 1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[6, 32]} />
        <meshBasicMaterial 
          color="#FF6B00" 
          transparent 
          opacity={0.08}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Elegant candle arrangement - symmetrical around the envelope */}
      {/* Inner pair - closest to envelope, in front */}
      <LuxuryCandle position={[-2.2, -2, 3]} scale={1.1} delay={100} />
      <LuxuryCandle position={[2.2, -2, 3]} scale={1.1} delay={200} />
      
      {/* Middle pair - flanking the envelope */}
      <LuxuryCandle position={[-3.8, -2, 1.5]} scale={1} delay={300} />
      <LuxuryCandle position={[3.8, -2, 1.5]} scale={1} delay={400} />
      
      {/* Behind envelope pair */}
      <LuxuryCandle position={[-2.5, -2, -0.5]} scale={0.9} delay={500} />
      <LuxuryCandle position={[2.5, -2, -0.5]} scale={0.9} delay={600} />
      
      {/* Far back corners for depth */}
      <LuxuryCandle position={[-4.5, -2, -1.5]} scale={0.8} delay={700} />
      <LuxuryCandle position={[4.5, -2, -1.5]} scale={0.8} delay={800} />

      {/* Atmospheric effects */}
      <FloatingEmbers count={50} />
      <GoldenMotes count={100} />
      <RosePetals count={30} />
      <Fireflies count={20} />
      <AmbientFog />
      
      {/* Large scale ambient sparkles */}
      <Sparkles
        count={100}
        scale={[18, 12, 10]}
        size={2}
        speed={0.15}
        color="#D4AF37"
        opacity={0.35}
      />
      
      {/* Warm sparkles near candles */}
      <Sparkles
        count={50}
        scale={[12, 3, 8]}
        size={1.5}
        speed={0.3}
        color="#FF9933"
        opacity={0.5}
        position={[0, -0.5, 1]}
      />

      {/* The magnificent envelope */}
      <MagnificentEnvelope onClick={onOpenSeal} opened={sealOpened} breaking={sealBreaking} />
    </>
  );
}

interface TimelessWorldProps {
  onBack: () => void;
}

// Animated ornamental divider
function OrnamentalDivider() {
  return (
    <motion.div 
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="flex items-center justify-center my-6"
    >
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C9A227]" />
      <div className="mx-4 text-[#C9A227] text-xl">❧</div>
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C9A227]" />
    </motion.div>
  );
}

export default function TimelessWorld({ onBack }: TimelessWorldProps) {
  const [sealOpened, setSealOpened] = useState(false);
  const [sealBreaking, setSealBreaking] = useState(false);
  const [currentPoemIndex, setCurrentPoemIndex] = useState(0);
  const [showPoem, setShowPoem] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);

  const handleOpenSeal = useCallback(() => {
    setSealBreaking(true);
    setTimeout(() => {
      setSealOpened(true);
      setTimeout(() => {
        setShowPoem(true);
        setTimeout(() => setLetterRevealed(true), 400);
      }, 600);
    }, 400);
  }, []);

  const nextPoem = useCallback(() => {
    if (currentPoemIndex < loveData.poems.length - 1) {
      setLetterRevealed(false);
      setShowPoem(false);
      setTimeout(() => {
        setCurrentPoemIndex((prev) => prev + 1);
        setShowPoem(true);
        setTimeout(() => setLetterRevealed(true), 300);
      }, 350);
    }
  }, [currentPoemIndex]);

  const prevPoem = useCallback(() => {
    if (currentPoemIndex > 0) {
      setLetterRevealed(false);
      setShowPoem(false);
      setTimeout(() => {
        setCurrentPoemIndex((prev) => prev - 1);
        setShowPoem(true);
        setTimeout(() => setLetterRevealed(true), 300);
      }, 350);
    }
  }, [currentPoemIndex]);

  const currentPoem = loveData.poems[currentPoemIndex];

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#0a0303] via-[#0d0505] to-[#0a0303] overflow-hidden">
      <BackButton onClick={onBack} />

      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial warm glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,120,50,0.08) 0%, transparent 60%)",
          }}
        />
        {/* Top vignette */}
        <div 
          className="absolute top-0 left-0 right-0 h-48"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)",
          }}
        />
        {/* Bottom vignette */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)",
          }}
        />
      </div>

      <Canvas 
        camera={{ position: [0, 0.5, 8], fov: 50 }}
        dpr={[1, 2]}
      >
        <LetterScene onOpenSeal={handleOpenSeal} sealOpened={sealOpened} sealBreaking={sealBreaking} />
      </Canvas>

      {/* Title overlay */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <AnimatePresence>
          {!sealOpened && (
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="absolute top-16 md:top-20 left-0 right-0 text-center px-4"
            >
              <motion.h1 
                className="font-script text-5xl md:text-7xl lg:text-8xl"
                style={{
                  background: "linear-gradient(135deg, #F5DEB3 0%, #FFE4B5 25%, #D4AF37 50%, #FFE4B5 75%, #F5DEB3 100%)",
                  backgroundSize: "200% 200%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "0 0 40px rgba(212,175,55,0.3)",
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                Love Letters
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-6 md:mt-8"
              >
                <p className="text-lg md:text-xl text-[#C9A227]/90 font-serif tracking-wide">
                  Break the seal to reveal the words of my heart
                </p>
                <motion.div 
                  className="mt-4 text-2xl"
                  animate={{ 
                    y: [0, -5, 0],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  ✧
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Letter content modal */}
      <AnimatePresence>
        {showPoem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-20 p-4 md:p-8"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.95) 100%)",
            }}
          >
            {/* Floating particles behind letter */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0.85, y: 30, rotateX: 10 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="relative max-w-2xl w-full pointer-events-auto"
              style={{ perspective: "1000px" }}
            >
              {/* Letter paper */}
              <div 
                className="relative rounded-sm overflow-hidden"
                style={{
                  background: "linear-gradient(160deg, #FAF0E6 0%, #F5E6D3 30%, #EDE0CF 70%, #E8D5B7 100%)",
                  padding: "clamp(24px, 5vw, 48px)",
                  boxShadow: `
                    0 25px 80px rgba(0,0,0,0.6),
                    0 10px 30px rgba(0,0,0,0.4),
                    inset 0 1px 0 rgba(255,255,255,0.4),
                    inset 0 0 80px rgba(139,69,19,0.08)
                  `,
                }}
              >
                {/* Decorative corner flourishes */}
                <div className="absolute top-3 left-3 text-[#C9A227]/40 text-2xl">❦</div>
                <div className="absolute top-3 right-3 text-[#C9A227]/40 text-2xl transform scale-x-[-1]">❦</div>
                <div className="absolute bottom-3 left-3 text-[#C9A227]/40 text-2xl transform scale-y-[-1]">❦</div>
                <div className="absolute bottom-3 right-3 text-[#C9A227]/40 text-2xl transform scale-[-1]">❦</div>

                {/* Gold border */}
                <div 
                  className="absolute inset-2 rounded-sm pointer-events-none"
                  style={{
                    border: "1px solid rgba(201,162,39,0.3)",
                    boxShadow: "inset 0 0 20px rgba(201,162,39,0.05)",
                  }}
                />

                {/* Paper texture overlay */}
                <div 
                  className="absolute inset-0 opacity-[0.12] pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Date */}
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: letterRevealed ? 1 : 0, x: letterRevealed ? 0 : 20 }}
                    transition={{ delay: 0.1 }}
                    className="text-right font-serif italic text-sm md:text-base mb-4"
                    style={{ color: "#8B6914" }}
                  >
                    {currentPoem.date}
                  </motion.div>

                  <OrnamentalDivider />

                  {/* Title */}
                  <motion.h2 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: letterRevealed ? 1 : 0, y: letterRevealed ? 0 : 15 }}
                    transition={{ delay: 0.2 }}
                    className="font-script text-3xl md:text-4xl lg:text-5xl text-center mb-6"
                    style={{ 
                      color: "#722F37",
                      textShadow: "0 1px 2px rgba(114,47,55,0.2)",
                    }}
                  >
                    {currentPoem.title}
                  </motion.h2>

                  <OrnamentalDivider />

                  {/* Poem content */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: letterRevealed ? 1 : 0 }}
                    transition={{ delay: 0.4 }}
                    className="font-serif text-base md:text-lg leading-relaxed md:leading-loose whitespace-pre-line text-center px-2 md:px-6 my-8"
                    style={{ color: "#4A3728" }}
                  >
                    {currentPoem.content}
                  </motion.div>

                  {/* Signature */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: letterRevealed ? 1 : 0, y: letterRevealed ? 0 : 10 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 text-right pr-4"
                  >
                    <span 
                      className="font-script text-2xl md:text-3xl"
                      style={{ color: "#722F37" }}
                    >
                      Forever yours,
                    </span>
                    <br />
                    <span 
                      className="font-script text-3xl md:text-4xl"
                      style={{ 
                        color: "#8B4513",
                        textShadow: "0 1px 2px rgba(139,69,19,0.2)",
                      }}
                    >
                      {loveData.hisName}
                    </span>
                  </motion.div>

                </div>

                {/* Navigation */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: letterRevealed ? 1 : 0, y: letterRevealed ? 0 : 20 }}
                  transition={{ delay: 0.8 }}
                  className="relative z-10 flex justify-between items-center mt-10 pt-6"
                  style={{ borderTop: "1px solid rgba(139,69,19,0.2)" }}
                >
                  <button
                    onClick={prevPoem}
                    disabled={currentPoemIndex === 0}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ color: "#8B4513" }}
                  >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    <span className="font-serif">Previous</span>
                  </button>
                  
                  <div className="flex items-center gap-3">
                    {loveData.poems.map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full transition-all duration-300"
                        style={{
                          background: i === currentPoemIndex 
                            ? "linear-gradient(135deg, #C9A227, #8B6914)" 
                            : "rgba(139,69,19,0.25)",
                          transform: i === currentPoemIndex ? "scale(1.3)" : "scale(1)",
                          boxShadow: i === currentPoemIndex ? "0 0 8px rgba(201,162,39,0.5)" : "none",
                        }}
                      />
                    ))}
                  </div>
                  
                  <button
                    onClick={nextPoem}
                    disabled={currentPoemIndex === loveData.poems.length - 1}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ color: "#8B4513" }}
                  >
                    <span className="font-serif">Next</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </motion.div>
              </div>
              
              {/* Close hint */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.2 }}
                onClick={onBack}
                className="absolute -top-12 right-0 text-[#C9A227]/60 hover:text-[#C9A227] text-sm font-serif transition-colors"
              >
                ✕ Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

