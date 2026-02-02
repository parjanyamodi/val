"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loveData } from "@/lib/content";

interface GatewayProps {
  onSelectWorld: (worldId: string) => void;
}

// Animated stars background
function StarsBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Static stars */}
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          className="absolute w-px h-px bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3 + Math.random() * 0.5,
          }}
        />
      ))}
      {/* Twinkling stars */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`twinkle-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

// World card component
function WorldCard({ 
  world, 
  index, 
  onClick, 
  isHovered, 
  onHover 
}: { 
  world: typeof loveData.worlds[0]; 
  index: number;
  onClick: () => void;
  isHovered: boolean;
  onHover: (hover: boolean) => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className="group relative cursor-pointer"
    >
      {/* Glow effect */}
      <div 
        className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300"
        style={{ background: world.color }}
      />
      
      {/* Card */}
      <div 
        className="relative rounded-2xl p-6 md:p-8 transition-all duration-300 min-w-[160px] md:min-w-[180px]"
        style={{
          background: `linear-gradient(145deg, rgba(30,25,40,0.9), rgba(20,15,30,0.95))`,
          boxShadow: isHovered 
            ? `0 20px 60px ${world.color}40, 0 0 0 1px ${world.color}60, inset 0 1px 0 rgba(255,255,255,0.1)`
            : `0 10px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.05)`,
          borderColor: isHovered ? world.color : 'transparent',
        }}
      >
        {/* Icon */}
        <motion.div 
          className="text-4xl md:text-5xl mb-4 text-center"
          animate={isHovered ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {world.icon}
        </motion.div>
        
        {/* Name */}
        <h3 
          className="font-serif text-xl md:text-2xl font-semibold text-center mb-1 transition-colors"
          style={{ color: isHovered ? world.color : '#F5E6D3' }}
        >
          {world.name}
        </h3>
        
        {/* Subtitle */}
        <p className="text-sm text-white/50 text-center">
          {world.subtitle}
        </p>
        
        {/* Decorative line */}
        <motion.div 
          className="h-0.5 mt-4 rounded-full mx-auto"
          style={{ background: `linear-gradient(90deg, transparent, ${world.color}, transparent)` }}
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '80%' : '0%' }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.button>
  );
}

export default function Gateway({ onSelectWorld }: GatewayProps) {
  const [hoveredWorld, setHoveredWorld] = useState<string | null>(null);

  const worlds = loveData.worlds;

  return (
    <div 
      className="fixed inset-0 overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at center, #1a1025 0%, #0d0a14 50%, #050308 100%)",
      }}
    >
      <StarsBackground />
      
      {/* Ambient glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(183,110,121,0.15) 0%, transparent 60%)",
            filter: "blur(40px)",
          }}
        />
        <div 
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(155,89,182,0.1) 0%, transparent 60%)",
            filter: "blur(60px)",
          }}
        />
        <div 
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 60%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 py-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.h1
            className="font-script text-5xl md:text-7xl lg:text-8xl mb-4"
            style={{
              background: "linear-gradient(135deg, #FFB6C1 0%, #B76E79 50%, #D4AF37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 4px 20px rgba(183,110,121,0.4))",
            }}
            animate={{
              filter: [
                "drop-shadow(0 4px 20px rgba(183,110,121,0.4))",
                "drop-shadow(0 4px 40px rgba(183,110,121,0.6))",
                "drop-shadow(0 4px 20px rgba(183,110,121,0.4))",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            For {loveData.herName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/60 font-serif text-lg md:text-xl italic"
          >
            Choose a world to explore, my love
          </motion.p>
        </motion.div>

        {/* World cards grid */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-5xl">
          {worlds.map((world, index) => (
            <WorldCard
              key={world.id}
              world={world}
              index={index}
              onClick={() => onSelectWorld(world.id)}
              isHovered={hoveredWorld === world.id}
              onHover={(hover) => setHoveredWorld(hover ? world.id : null)}
            />
          ))}
        </div>

        {/* Description tooltip */}
        <AnimatePresence>
          {hoveredWorld && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-8 md:mt-12 max-w-md text-center"
            >
              <div 
                className="px-6 py-3 rounded-xl"
                style={{
                  background: "rgba(30,25,40,0.8)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <p className="text-white/80 font-serif italic">
                  {worlds.find(w => w.id === hoveredWorld)?.description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-6 left-0 right-0 text-center text-white/40 text-sm"
        >
          Click any card to enter that world ✨
        </motion.p>
      </div>
    </div>
  );
}
