"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Text } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import BackButton from "../BackButton";
import PhotoGallery from "./PhotoGallery";
import { loveData, getDaysTogether } from "@/lib/content";

// Heart particle
function HeartParticle({ position, delay }: { position: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const startY = useRef(position[1]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = startY.current + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.3;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime + delay) * 0.2;
    }
  });

  return (
    <mesh ref={ref} position={position} scale={0.1}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#B76E79" transparent opacity={0.6} />
    </mesh>
  );
}

// Timeline path
function TimelinePath() {
  const points = [];
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    points.push(
      new THREE.Vector3(
        Math.sin(t * Math.PI * 2) * 2,
        t * 15 - 7.5,
        Math.cos(t * Math.PI * 2) * 2 - 5
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(points);
  const tubeGeometry = new THREE.TubeGeometry(curve, 100, 0.02, 8, false);

  return (
    <mesh geometry={tubeGeometry}>
      <meshStandardMaterial
        color="#B76E79"
        emissive="#B76E79"
        emissiveIntensity={0.5}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

// Milestone marker
function MilestoneMarker({
  position,
  event,
  index,
  isActive,
  onClick,
}: {
  position: [number, number, number];
  event: typeof loveData.timeline[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.5;
      const targetScale = isActive ? 1.5 : (hovered ? 1.3 : 1);
      ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group
        ref={ref}
        position={position}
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
        {/* Marker sphere */}
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial
            color={isActive ? "#FFD700" : "#B76E79"}
            emissive={isActive ? "#FFD700" : "#B76E79"}
            emissiveIntensity={isActive ? 0.8 : 0.4}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>

        {/* Outer ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.35, 0.02, 16, 32]} />
          <meshStandardMaterial
            color={isActive ? "#FFD700" : "#D4A5A5"}
            transparent
            opacity={0.6}
          />
        </mesh>

        {(hovered || isActive) && (
          <Sparkles
            count={20}
            scale={1}
            size={3}
            speed={0.5}
            color={isActive ? "#FFD700" : "#FFB6C1"}
          />
        )}
      </group>
    </Float>
  );
}

// Camera that follows scroll
function ScrollCamera({ activeIndex }: { activeIndex: number }) {
  const { camera } = useThree();
  const targetY = useRef(0);

  useFrame(() => {
    targetY.current = activeIndex * 2 - 3;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY.current, 0.05);
    camera.lookAt(0, targetY.current, -3);
  });

  return null;
}

function TimelineScene({
  activeIndex,
  onSelectMilestone,
}: {
  activeIndex: number;
  onSelectMilestone: (index: number) => void;
}) {
  const milestonePositions = loveData.timeline.map((_, i) => {
    const t = i / (loveData.timeline.length - 1);
    return [
      Math.sin(t * Math.PI * 2) * 2,
      t * 15 - 7.5,
      Math.cos(t * Math.PI * 2) * 2 - 5,
    ] as [number, number, number];
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#F7E7CE" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#B76E79" />

      {/* Background gradient */}
      <mesh position={[0, 0, -15]}>
        <planeGeometry args={[50, 50]} />
        <meshBasicMaterial color="#0D0D1A" />
      </mesh>

      {/* Ambient particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <HeartParticle
          key={i}
          position={[
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10 - 5,
          ]}
          delay={i}
        />
      ))}

      <TimelinePath />

      {loveData.timeline.map((event, i) => (
        <MilestoneMarker
          key={i}
          position={milestonePositions[i]}
          event={event}
          index={i}
          isActive={i === activeIndex}
          onClick={() => onSelectMilestone(i)}
        />
      ))}

      <ScrollCamera activeIndex={activeIndex} />
    </>
  );
}

interface JourneyWorldProps {
  onBack: () => void;
}

export default function JourneyWorld({ onBack }: JourneyWorldProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const daysTogether = getDaysTogether();

  const currentEvent = loveData.timeline[activeIndex];

  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)]">
      <BackButton onClick={onBack} />
      
      {/* Photo Gallery Button */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        onClick={() => setShowGallery(true)}
        className="fixed top-6 right-6 z-50 glass rounded-full px-5 py-3 cursor-pointer hover:scale-105 transition-transform flex items-center gap-2"
      >
        <span className="text-xl">📸</span>
        <span className="text-[var(--text-primary)] text-sm">Our Photos</span>
      </motion.button>
      
      {/* Photo Gallery Modal */}
      <PhotoGallery isOpen={showGallery} onClose={() => setShowGallery(false)} />

      <Canvas camera={{ position: [0, -3, 5], fov: 60 }}>
        <TimelineScene
          activeIndex={activeIndex}
          onSelectMilestone={setActiveIndex}
        />
      </Canvas>

      {/* Overlay UI */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute top-20 left-0 right-0 text-center"
        >
          <h1 className="font-script text-4xl md:text-6xl gradient-text">
            Our Journey
          </h1>
          <p className="mt-4 text-[var(--text-secondary)] font-serif">
            {daysTogether} days of love and counting ❤️
          </p>
        </motion.div>

        {/* Timeline navigation */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
          {loveData.timeline.map((event, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "bg-[var(--gold)] scale-125 glow-gold"
                  : "bg-[var(--rose-gold)] opacity-50 hover:opacity-100"
              }`}
              title={event.title}
            />
          ))}
        </div>
      </div>

      {/* Event card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.3 }}
          className="fixed left-8 bottom-8 max-w-md z-20"
        >
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl">{currentEvent.emoji}</span>
              <div>
                <h3 className="font-serif text-xl text-[var(--champagne)]">
                  {currentEvent.title}
                </h3>
                <p className="text-sm text-[var(--rose-gold)]">
                  {currentEvent.date}
                </p>
              </div>
            </div>
            <p className="text-[var(--text-secondary)] font-serif leading-relaxed">
              {currentEvent.description}
            </p>
          </div>

          {/* Navigation arrows */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              className="glass px-4 py-2 rounded-lg disabled:opacity-30 hover:bg-[var(--rose-gold)]/20 transition-colors pointer-events-auto"
            >
              ← Previous
            </button>
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  Math.min(loveData.timeline.length - 1, prev + 1)
                )
              }
              disabled={activeIndex === loveData.timeline.length - 1}
              className="glass px-4 py-2 rounded-lg disabled:opacity-30 hover:bg-[var(--rose-gold)]/20 transition-colors pointer-events-auto"
            >
              Next →
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

