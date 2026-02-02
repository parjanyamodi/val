"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BackButton from "../BackButton";
import { loveData } from "@/lib/content";

// Card colors - beautiful gradient pairs
const cardGradients = [
  ["#E91E63", "#9C27B0"], // Pink to Purple
  ["#FF5722", "#E91E63"], // Orange to Pink
  ["#9C27B0", "#3F51B5"], // Purple to Indigo
  ["#00BCD4", "#009688"], // Cyan to Teal
  ["#FF9800", "#FF5722"], // Amber to Orange
  ["#4CAF50", "#00BCD4"], // Green to Cyan
  ["#3F51B5", "#00BCD4"], // Indigo to Cyan
  ["#E91E63", "#FF5722"], // Pink to Orange
];

interface ReasonCardProps {
  reason: string;
  index: number;
  isRevealed: boolean;
  onReveal: (index: number) => void;
  delay: number;
}

function ReasonCard({ reason, index, isRevealed, onReveal, delay }: ReasonCardProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const gradient = cardGradients[index % cardGradients.length];
  
  const handleClick = () => {
    if (!isRevealed && !isFlipping) {
      setIsFlipping(true);
      onReveal(index);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: delay * 0.05, duration: 0.4, ease: "easeOut" }}
      className="perspective-1000"
    >
      <motion.div
        onClick={handleClick}
        className={`relative w-full aspect-[4/3] cursor-pointer transform-style-3d transition-transform duration-700 ${
          isRevealed ? "rotate-y-180" : ""
        }`}
        whileHover={!isRevealed ? { scale: 1.05, y: -5 } : {}}
        whileTap={!isRevealed ? { scale: 0.98 } : {}}
        style={{
          transformStyle: "preserve-3d",
          transform: isRevealed ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Card Front */}
        <div
          className="absolute inset-0 rounded-xl flex items-center justify-center overflow-hidden backface-hidden"
          style={{
            background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
            boxShadow: `0 10px 40px ${gradient[0]}40, 0 0 0 1px ${gradient[0]}30, inset 0 1px 0 rgba(255,255,255,0.2)`,
            backfaceVisibility: "hidden",
          }}
        >
          {/* Shimmer effect */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)",
              backgroundSize: "200% 200%",
              animation: "shimmer 3s ease-in-out infinite",
            }}
          />
          
          {/* Card number */}
          <motion.div 
            className="text-white/90 text-2xl md:text-3xl font-bold select-none"
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {index + 1}
          </motion.div>
          
          {/* Decorative corner elements */}
          <div className="absolute top-3 left-3 text-white/30 text-sm">✦</div>
          <div className="absolute bottom-3 right-3 text-white/30 text-sm">✦</div>
          <div className="absolute top-3 right-3 text-white/30 text-sm">✦</div>
          <div className="absolute bottom-3 left-3 text-white/30 text-sm">✦</div>
        </div>

        {/* Card Back (Revealed) */}
        <div
          className="absolute inset-0 rounded-xl flex items-center justify-center p-4 overflow-hidden"
          style={{
            background: "linear-gradient(145deg, #FFF8F0 0%, #FFF0E5 50%, #FFE8D6 100%)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.2), 0 0 0 1px rgba(212,175,55,0.3), inset 0 1px 0 rgba(255,255,255,0.8)",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Decorative border */}
          <div 
            className="absolute inset-2 rounded-lg pointer-events-none"
            style={{
              border: "1px solid rgba(212,175,55,0.3)",
            }}
          />
          
          {/* Corner flourishes */}
          <div className="absolute top-2 left-2 text-[#C9A227]/50 text-lg">❦</div>
          <div className="absolute top-2 right-2 text-[#C9A227]/50 text-lg transform scale-x-[-1]">❦</div>
          <div className="absolute bottom-2 left-2 text-[#C9A227]/50 text-lg transform scale-y-[-1]">❦</div>
          <div className="absolute bottom-2 right-2 text-[#C9A227]/50 text-lg transform scale-[-1]">❦</div>
          
          {/* Reason text */}
          <p className="text-center font-serif text-sm md:text-base text-[#5D4037] leading-relaxed px-2">
            {reason}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Floating hearts background
function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}

interface InfiniteWorldProps {
  onBack: () => void;
}

export default function InfiniteWorld({ onBack }: InfiniteWorldProps) {
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());
  const [currentReason, setCurrentReason] = useState<string | null>(null);
  const [showFinalMessage, setShowFinalMessage] = useState(false);

  const allRevealed = revealedCards.size === loveData.reasons.length;

  const handleReveal = useCallback((index: number) => {
    setRevealedCards((prev) => new Set([...prev, index]));
    setCurrentReason(loveData.reasons[index]);

    setTimeout(() => {
      setCurrentReason(null);
      
      // Check if all revealed
      if (revealedCards.size + 1 === loveData.reasons.length) {
        setTimeout(() => setShowFinalMessage(true), 500);
      }
    }, 2500);
  }, [revealedCards.size]);

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: "linear-gradient(135deg, #0D0D1A 0%, #1a0a1a 50%, #0D0D1A 100%)" }}>
      <BackButton onClick={onBack} />
      
      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%]"
          style={{
            background: "radial-gradient(ellipse at center, rgba(233,30,99,0.1) 0%, rgba(156,39,176,0.05) 30%, transparent 60%)",
          }}
        />
        {/* Sparkle overlay */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,215,0,0.1) 0%, transparent 0.5%),
                              radial-gradient(circle at 80% 30%, rgba(255,215,0,0.1) 0%, transparent 0.5%),
                              radial-gradient(circle at 40% 70%, rgba(255,215,0,0.1) 0%, transparent 0.5%),
                              radial-gradient(circle at 70% 80%, rgba(255,215,0,0.1) 0%, transparent 0.5%)`,
          }}
        />
      </div>
      
      <FloatingHearts />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="absolute top-6 md:top-10 left-0 right-0 text-center z-10 px-4"
      >
        <h1 
          className="font-script text-4xl md:text-6xl lg:text-7xl mb-2"
          style={{
            background: "linear-gradient(135deg, #FFB6C1 0%, #FF69B4 30%, #E91E63 60%, #FF69B4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 2px 10px rgba(233,30,99,0.3))",
          }}
        >
          Infinite Reasons
        </h1>
        <p className="text-[#C9A227]/80 font-serif text-sm md:text-base tracking-wide">
          Click the cards to reveal why I love you ✨
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="absolute inset-0 flex items-center justify-center px-4 pt-28 pb-16 md:pt-32 md:pb-20 overflow-auto">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
            {loveData.reasons.map((reason, i) => (
              <ReasonCard
                key={i}
                reason={reason}
                index={i}
                isRevealed={revealedCards.has(i)}
                onReveal={handleReveal}
                delay={i}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Progress counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-4 md:bottom-6 left-0 right-0 text-center z-10"
      >
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
          <span className="text-white/60 text-sm font-medium">Reasons revealed</span>
          <div className="flex items-center gap-1">
            <span 
              className="text-lg font-bold"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {revealedCards.size}
            </span>
            <span className="text-white/40">/</span>
            <span className="text-white/60">{loveData.reasons.length}</span>
          </div>
          {allRevealed && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-lg"
            >
              🎉
            </motion.span>
          )}
        </div>
      </motion.div>

      {/* Current reason popup */}
      <AnimatePresence>
        {currentReason && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: -30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-md w-full"
            >
              <div 
                className="rounded-2xl p-8 text-center"
                style={{
                  background: "linear-gradient(145deg, rgba(30,20,40,0.95), rgba(40,25,50,0.95))",
                  boxShadow: "0 25px 80px rgba(233,30,99,0.3), 0 0 0 1px rgba(255,255,255,0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-5xl mb-4"
                >
                  💕
                </motion.div>
                <p 
                  className="font-serif text-xl md:text-2xl leading-relaxed"
                  style={{
                    background: "linear-gradient(135deg, #FFF8F0, #FFE4D6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {currentReason}
                </p>
                
                {/* Sparkle decorations */}
                <motion.div
                  className="absolute top-4 left-4 text-[#FFD700] text-xl"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✦
                </motion.div>
                <motion.div
                  className="absolute bottom-4 right-4 text-[#FFD700] text-xl"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  ✦
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final message */}
      <AnimatePresence>
        {showFinalMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-auto"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", damping: 20 }}
              className="max-w-2xl w-full my-8"
            >
              <div 
                className="rounded-3xl p-8 md:p-10 text-center"
                style={{
                  background: "linear-gradient(145deg, rgba(30,20,40,0.98), rgba(40,25,50,0.98))",
                  boxShadow: "0 30px 100px rgba(233,30,99,0.25), 0 0 0 1px rgba(255,255,255,0.1)",
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-6xl md:text-7xl mb-6"
                >
                  💝
                </motion.div>
                
                <h2 
                  className="font-script text-4xl md:text-5xl mb-6"
                  style={{
                    background: "linear-gradient(135deg, #FFB6C1 0%, #FF69B4 50%, #E91E63 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  And so many more...
                </h2>
                
                <p 
                  className="font-serif text-lg md:text-xl leading-relaxed mb-8 whitespace-pre-line"
                  style={{ color: "rgba(255,248,240,0.85)" }}
                >
                  {loveData.finalMessage}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowFinalMessage(false)}
                  className="px-8 py-3.5 rounded-full text-white font-semibold cursor-pointer transition-shadow hover:shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #E91E63, #9C27B0)",
                    boxShadow: "0 8px 30px rgba(233,30,99,0.4)",
                  }}
                >
                  Continue Exploring 💕
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS for card flip animation */}
      <style jsx global>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
