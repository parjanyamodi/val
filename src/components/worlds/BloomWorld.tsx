"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import { Float, Sparkles, Billboard } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import BackButton from "../BackButton";
import { loveData } from "@/lib/content";

// Beautiful stylized flower with visible petals
function Flower({
  position,
  message,
  index,
  onBloom,
  bloomed,
}: {
  position: [number, number, number];
  message: string;
  index: number;
  onBloom: (index: number, message: string) => void;
  bloomed: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const flowerRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Flower colors - beautiful pinks and reds
  const flowerColors = [
    { petals: "#FF1493", center: "#FFD700" }, // Deep pink
    { petals: "#DC143C", center: "#FFA500" }, // Crimson
    { petals: "#FF69B4", center: "#FFD700" }, // Hot pink
    { petals: "#C71585", center: "#FF8C00" }, // Medium violet red
    { petals: "#FF6B6B", center: "#FFD700" }, // Coral
    { petals: "#E91E63", center: "#FFC107" }, // Pink
    { petals: "#D63384", center: "#FFD700" }, // Rose
    { petals: "#DB7093", center: "#FFA500" }, // Pale violet red
    { petals: "#FF4081", center: "#FFD700" }, // Pink accent
    { petals: "#EC407A", center: "#FF9800" }, // Pink 400
  ];

  const colors = flowerColors[index % flowerColors.length];
  const petalCount = 8;

  useFrame((state) => {
    if (groupRef.current && flowerRef.current) {
      // Gentle sway
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.6 + index * 0.5) * 0.03;
      
      // Spin slowly when bloomed
      if (bloomed) {
        flowerRef.current.rotation.z += 0.002;
      }
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!bloomed) {
      onBloom(index, message);
    }
  };

  const flowerScale = bloomed ? 1.3 : hovered ? 1.1 : 0.85;

  return (
    <group ref={groupRef} position={position}>
      {/* Stem */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 1.5, 8]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      {/* Leaves */}
      <group position={[0.15, -0.4, 0]} rotation={[0, 0, -0.6]}>
        <mesh>
          <capsuleGeometry args={[0.06, 0.15, 4, 8]} />
          <meshStandardMaterial color="#32CD32" />
        </mesh>
      </group>
      <group position={[-0.12, -0.7, 0]} rotation={[0, 0, 0.5]}>
        <mesh>
          <capsuleGeometry args={[0.05, 0.12, 4, 8]} />
          <meshStandardMaterial color="#3CB371" />
        </mesh>
      </group>

      {/* Flower head - faces camera */}
      <Billboard position={[0, 0.4, 0]}>
        <group
          ref={flowerRef}
          scale={flowerScale}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "default";
          }}
        >
          {/* Petals - arranged in a circle */}
          {[...Array(petalCount)].map((_, i) => {
            const angle = (i / petalCount) * Math.PI * 2;
            const x = Math.cos(angle) * 0.28;
            const y = Math.sin(angle) * 0.28;
            return (
              <mesh
                key={i}
                position={[x, y, -0.01]}
                rotation={[0, 0, angle + Math.PI / 2]}
              >
                <capsuleGeometry args={[0.12, 0.2, 8, 16]} />
                <meshStandardMaterial
                  color={colors.petals}
                  emissive={colors.petals}
                  emissiveIntensity={bloomed ? 0.2 : 0.05}
                />
              </mesh>
            );
          })}

          {/* Second layer of petals (offset) */}
          {[...Array(petalCount)].map((_, i) => {
            const angle = (i / petalCount) * Math.PI * 2 + Math.PI / petalCount;
            const x = Math.cos(angle) * 0.2;
            const y = Math.sin(angle) * 0.2;
            return (
              <mesh
                key={`inner-${i}`}
                position={[x, y, 0]}
                rotation={[0, 0, angle + Math.PI / 2]}
              >
                <capsuleGeometry args={[0.1, 0.15, 8, 16]} />
                <meshStandardMaterial
                  color={colors.petals}
                  emissive={colors.petals}
                  emissiveIntensity={bloomed ? 0.15 : 0.03}
                />
              </mesh>
            );
          })}

          {/* Center of flower */}
          <mesh position={[0, 0, 0.02]}>
            <circleGeometry args={[0.15, 32]} />
            <meshStandardMaterial
              color={colors.center}
              emissive={colors.center}
              emissiveIntensity={bloomed ? 0.4 : 0.1}
            />
          </mesh>

          {/* Center dots */}
          {[...Array(5)].map((_, i) => {
            const angle = (i / 5) * Math.PI * 2;
            return (
              <mesh
                key={`dot-${i}`}
                position={[Math.cos(angle) * 0.07, Math.sin(angle) * 0.07, 0.03]}
              >
                <circleGeometry args={[0.02, 8]} />
                <meshBasicMaterial color="#8B4513" />
              </mesh>
            );
          })}
        </group>
      </Billboard>

      {/* Sparkles when bloomed */}
      {bloomed && (
        <Sparkles
          count={20}
          scale={1.5}
          size={4}
          speed={0.3}
          color="#FFD700"
          position={[0, 0.4, 0]}
        />
      )}

      {/* Glow */}
      {(hovered || bloomed) && (
        <pointLight
          position={[0, 0.4, 0.5]}
          intensity={bloomed ? 0.4 : 0.2}
          distance={2}
          color={colors.petals}
        />
      )}
    </group>
  );
}

// Falling petal
function FallingPetal({ startY, startX, index }: {
  startY: number;
  startX: number;
  index: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const speed = 0.008 + (index % 4) * 0.003;

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y -= speed;
      ref.current.position.x += Math.sin(state.clock.elapsedTime * 1.5 + index) * 0.003;
      ref.current.rotation.z += 0.02;

      if (ref.current.position.y < -2) {
        ref.current.position.y = 6 + (index % 3);
        ref.current.position.x = startX;
      }
    }
  });

  const colors = ["#FF69B4", "#FFB6C1", "#FF1493", "#DC143C", "#FF6B6B"];

  return (
    <mesh ref={ref} position={[startX, startY, -1 + (index % 3)]}>
      <circleGeometry args={[0.05, 6]} />
      <meshStandardMaterial
        color={colors[index % colors.length]}
        side={THREE.DoubleSide}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

// Butterfly
function Butterfly({ position, colorIndex }: {
  position: [number, number, number];
  colorIndex: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const target = useRef({ x: position[0], y: position[1], z: position[2] });
  const pos = useRef({ x: position[0], y: position[1], z: position[2] });

  const colors = ["#FF69B4", "#9B59B6", "#3498DB", "#F39C12"];
  const color = colors[colorIndex % colors.length];

  useFrame((state) => {
    if (ref.current) {
      // Wing flap
      const flapAngle = Math.sin(state.clock.elapsedTime * 12) * 0.6;
      if (ref.current.children[1]) ref.current.children[1].rotation.y = flapAngle;
      if (ref.current.children[2]) ref.current.children[2].rotation.y = -flapAngle;

      // Move
      pos.current.x += (target.current.x - pos.current.x) * 0.008;
      pos.current.y += (target.current.y - pos.current.y) * 0.008;
      pos.current.z += (target.current.z - pos.current.z) * 0.008;

      ref.current.position.set(pos.current.x, pos.current.y, pos.current.z);

      const dist = Math.abs(pos.current.x - target.current.x) + Math.abs(pos.current.y - target.current.y);
      if (dist < 0.3) {
        target.current.x = (Math.random() - 0.5) * 10;
        target.current.y = 1 + Math.random() * 2;
        target.current.z = (Math.random() - 0.5) * 4;
      }

      ref.current.rotation.y = Math.atan2(
        target.current.x - pos.current.x,
        target.current.z - pos.current.z
      );
    }
  });

  return (
    <group ref={ref} position={position} scale={0.18}>
      <mesh>
        <capsuleGeometry args={[0.06, 0.35, 4, 8]} />
        <meshStandardMaterial color="#2C1810" />
      </mesh>
      <mesh position={[0.22, 0, 0]}>
        <circleGeometry args={[0.35, 16]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
      <mesh position={[-0.22, 0, 0]}>
        <circleGeometry args={[0.35, 16]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

function GardenScene({
  onBloom,
  bloomedFlowers,
}: {
  onBloom: (index: number, message: string) => void;
  bloomedFlowers: Set<number>;
}) {
  const reasons = loveData.reasons.slice(0, 10);

  // Zigzag pattern with good spacing
  const positions = useMemo((): [number, number, number][] => [
    // Front row (5 flowers)
    [-4, 0, 3],
    [-2, 0, 3],
    [0, 0, 3],
    [2, 0, 3],
    [4, 0, 3],
    // Back row - offset horizontally for zigzag (5 flowers)
    [-3, 0, -1],
    [-1, 0, -1],
    [1, 0, -1],
    [3, 0, -1],
    [5, 0, -1],
  ], []);

  const petals = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => ({
      startY: 3 + (i % 4),
      startX: (i % 10 - 5) * 1.1,
      index: i,
    })), []);

  const butterflies: [number, number, number][] = useMemo(() => [
    [-3, 2, 1.5],
    [3, 2.2, 1],
    [0, 1.8, 2],
  ], []);

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} intensity={1} color="#FFF8DC" />
      <hemisphereLight args={["#87CEEB", "#228B22", 0.4]} />

      {/* Sky */}
      <mesh position={[0, 6, -6]}>
        <planeGeometry args={[35, 15]} />
        <meshBasicMaterial color="#87CEEB" />
      </mesh>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
        <planeGeometry args={[25, 15]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      {/* Petals */}
      {petals.map((p) => (
        <FallingPetal key={p.index} {...p} />
      ))}

      {/* Flowers */}
      {reasons.map((reason, i) => (
        <Flower
          key={i}
          position={positions[i]}
          message={reason}
          index={i}
          onBloom={onBloom}
          bloomed={bloomedFlowers.has(i)}
        />
      ))}

      {/* Butterflies */}
      {butterflies.map((pos, i) => (
        <Butterfly key={i} position={pos} colorIndex={i} />
      ))}
    </>
  );
}

interface BloomWorldProps {
  onBack: () => void;
}

export default function BloomWorld({ onBack }: BloomWorldProps) {
  const [bloomedFlowers, setBloomedFlowers] = useState<Set<number>>(new Set());
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);

  const handleBloom = (index: number, message: string) => {
    setBloomedFlowers((prev) => new Set([...prev, index]));
    setCurrentMessage(message);
    setTimeout(() => setCurrentMessage(null), 3000);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#87CEEB] via-[#ADD8E6] to-[#90EE90]">
      <BackButton onClick={onBack} />

      <Canvas camera={{ position: [0, 2, 9], fov: 50 }}>
        <GardenScene onBloom={handleBloom} bloomedFlowers={bloomedFlowers} />
      </Canvas>

      <div className="absolute inset-0 pointer-events-none z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute top-10 left-0 right-0 text-center"
        >
          <h1 className="font-script text-5xl md:text-7xl text-[#8B0000] drop-shadow-lg">
            Garden of Us
          </h1>
          <p className="mt-2 text-[#8B0000] font-serif text-lg opacity-80">
            Click the flowers to bloom with love 🌸
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-0 right-0 text-center"
        >
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 shadow-lg">
            <p className="text-[#8B0000]">
              Flowers bloomed: <span className="font-bold text-xl">{bloomedFlowers.size}</span> / 10
            </p>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed top-1/3 left-1/2 -translate-x-1/2 z-50 px-4"
          >
            <div className="bg-white/95 backdrop-blur-md rounded-3xl px-10 py-8 text-center shadow-2xl border-2 border-pink-400">
              <span className="text-5xl mb-4 block">🌸</span>
              <p className="font-serif text-xl md:text-2xl text-[#8B0000] max-w-md">
                {currentMessage}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
