"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BackButton from "../BackButton";
import { loveData } from "@/lib/content";

// Star messages
const starMessages = [
  "तू मेरा चाँद है ✨",
  "My starlight, my everything",
  "You light up my universe",
  "Every star whispers your name",
  "In this vast cosmos, I found you",
  "My love, my forever",
  "You're my lucky star",
  "Dreaming of you among the stars",
];

// Generate star positions
function generateStarPositions(count: number) {
  const positions: { x: number; y: number; size: number; delay: number }[] = [];
  
  // Create a grid-like distribution for message stars
  const messageStarPositions = [
    { x: 20, y: 25 },
    { x: 75, y: 20 },
    { x: 15, y: 55 },
    { x: 50, y: 45 },
    { x: 85, y: 50 },
    { x: 30, y: 75 },
    { x: 60, y: 70 },
    { x: 80, y: 80 },
  ];
  
  for (let i = 0; i < count; i++) {
    positions.push({
      x: messageStarPositions[i].x,
      y: messageStarPositions[i].y,
      size: 1 + Math.random() * 0.5,
      delay: i * 0.1,
    });
  }
  
  return positions;
}

// Interactive star component
function InteractiveStar({
  x,
  y,
  size,
  delay,
  message,
  index,
  isRevealed,
  onReveal,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
  message: string;
  index: number;
  isRevealed: boolean;
  onReveal: (index: number, message: string) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (!isRevealed) {
      onReveal(index, message);
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + delay, duration: 0.5, type: "spring" }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="absolute cursor-pointer z-10"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
      }}
      whileHover={{ scale: 1.3 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: isRevealed 
            ? "radial-gradient(circle, rgba(255,215,0,0.6) 0%, transparent 70%)"
            : isHovered
            ? "radial-gradient(circle, rgba(255,182,193,0.5) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
          width: `${60 * size}px`,
          height: `${60 * size}px`,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(8px)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2 + Math.random(),
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Star shape */}
      <motion.div
        className="relative"
        style={{
          width: `${24 * size}px`,
          height: `${24 * size}px`,
        }}
        animate={{
          rotate: isRevealed ? 360 : 0,
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-full h-full"
          style={{
            filter: isRevealed 
              ? "drop-shadow(0 0 10px #FFD700) drop-shadow(0 0 20px #FFD700)"
              : isHovered 
              ? "drop-shadow(0 0 8px #FFB6C1) drop-shadow(0 0 15px #FFB6C1)"
              : "drop-shadow(0 0 5px #FFF)",
          }}
        >
          <path
            d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z"
            fill={isRevealed ? "#FFD700" : isHovered ? "#FFB6C1" : "#FFFFFF"}
          />
        </svg>
      </motion.div>
      
      {/* Sparkle effects when hovered or revealed */}
      {(isHovered || isRevealed) && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                background: isRevealed ? "#FFD700" : "#FFB6C1",
              }}
              initial={{ 
                x: 0, 
                y: 0, 
                opacity: 0, 
                scale: 0 
              }}
              animate={{
                x: Math.cos((i / 6) * Math.PI * 2) * 30,
                y: Math.sin((i / 6) * Math.PI * 2) * 30,
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </>
      )}
    </motion.button>
  );
}

// Twinkling background stars
function BackgroundStars() {
  const stars = useMemo(() => {
    return [...Array(150)].map((_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Shooting star
function ShootingStar({ delay }: { delay: number }) {
  return (
    <motion.div
      className="fixed pointer-events-none"
      initial={{ x: "110vw", y: "-10vh", opacity: 0 }}
      animate={{ 
        x: "-10vw", 
        y: "60vh",
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2,
        delay: delay,
        repeat: Infinity,
        repeatDelay: 8 + Math.random() * 10,
        ease: "easeIn",
      }}
    >
      <div 
        className="w-1 h-1 bg-white rounded-full"
        style={{
          boxShadow: "0 0 6px 2px rgba(255,255,255,0.8), -30px 0 20px 2px rgba(255,255,255,0.4), -60px 0 30px 1px rgba(255,255,255,0.2)",
        }}
      />
    </motion.div>
  );
}

interface StarlightWorldProps {
  onBack: () => void;
}

export default function StarlightWorld({ onBack }: StarlightWorldProps) {
  const [revealedStars, setRevealedStars] = useState<Set<number>>(new Set());
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const starPositions = useMemo(() => generateStarPositions(starMessages.length), []);

  const handleReveal = useCallback((index: number, message: string) => {
    // Clear existing timeout if any
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    setRevealedStars((prev) => new Set([...prev, index]));
    setCurrentMessage(message);
    
    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      setCurrentMessage(null);
    }, 3000);
  }, []);

  return (
    <div 
      className="fixed inset-0 overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at center, #0a0a20 0%, #050510 50%, #020208 100%)",
      }}
    >
      <BackButton onClick={onBack} />
      
      {/* Background stars */}
      <BackgroundStars />
      
      {/* Shooting stars */}
      <ShootingStar delay={2} />
      <ShootingStar delay={8} />
      <ShootingStar delay={15} />
      
      {/* Nebula effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(183,110,121,0.4) 0%, transparent 60%)",
            filter: "blur(60px)",
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(155,89,182,0.4) 0%, transparent 60%)",
            filter: "blur(50px)",
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, rgba(74,144,217,0.3) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
      </div>
      
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="absolute top-8 md:top-16 left-0 right-0 text-center z-20 px-4"
      >
        <h1 
          className="font-script text-4xl md:text-6xl lg:text-7xl mb-3"
          style={{
            background: "linear-gradient(135deg, #F7E7CE 0%, #FFB6C1 50%, #B76E79 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 2px 10px rgba(183,110,121,0.4))",
          }}
        >
          Our Constellation
        </h1>
        <p className="text-white/60 font-serif text-sm md:text-base">
          Click the stars to reveal hidden messages ✨
        </p>
      </motion.div>
      
      {/* Her name as a constellation label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
      >
        <h2 
          className="font-script text-6xl md:text-8xl lg:text-9xl opacity-10"
          style={{
            color: "#B76E79",
            textShadow: "0 0 60px rgba(183,110,121,0.5)",
          }}
        >
          {loveData.herName}
        </h2>
      </motion.div>
      
      {/* Interactive stars */}
      <div className="absolute inset-0 pt-32 pb-20">
        {starMessages.map((message, i) => (
          <InteractiveStar
            key={i}
            x={starPositions[i].x}
            y={starPositions[i].y}
            size={starPositions[i].size}
            delay={starPositions[i].delay}
            message={message}
            index={i}
            isRevealed={revealedStars.has(i)}
            onReveal={handleReveal}
          />
        ))}
      </div>
      
      {/* Progress counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-0 right-0 text-center z-20"
      >
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
          <span className="text-white/60 text-sm">Stars revealed</span>
          <div className="flex items-center gap-1">
            <span 
              className="text-lg font-bold"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {revealedStars.size}
            </span>
            <span className="text-white/40">/</span>
            <span className="text-white/60">{starMessages.length}</span>
          </div>
        </div>
      </motion.div>
      
      {/* Message popup */}
      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none px-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: -20 }}
              className="max-w-md"
            >
              <div 
                className="rounded-2xl px-8 py-6 text-center"
                style={{
                  background: "linear-gradient(145deg, rgba(20,15,35,0.95), rgba(30,20,50,0.95))",
                  boxShadow: "0 20px 60px rgba(255,215,0,0.2), 0 0 0 1px rgba(255,215,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-4xl mb-4"
                >
                  ⭐
                </motion.div>
                <p 
                  className="font-serif text-xl md:text-2xl"
                  style={{
                    background: "linear-gradient(135deg, #F7E7CE, #FFD700)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {currentMessage}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
