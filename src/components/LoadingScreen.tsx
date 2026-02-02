"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const quotes = [
  "Every love story is beautiful, but ours is my favorite...",
  "In all the world, there is no heart for me like yours...",
  "I have found the one whom my soul loves...",
  "You are my today and all of my tomorrows...",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [quote, setQuote] = useState(quotes[0]); // Start with first quote to avoid hydration mismatch
  
  // Select random quote only on client side
  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-[var(--bg-primary)] flex flex-col items-center justify-center"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--rose-gold)] rounded-full opacity-10 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--wine)] rounded-full opacity-10 blur-[100px]" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 text-center px-8"
      >
        {/* Heart animation */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-6xl mb-8"
        >
          💕
        </motion.div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-serif text-xl md:text-2xl text-[var(--text-secondary)] italic mb-12 max-w-lg"
        >
          &ldquo;{quote}&rdquo;
        </motion.p>

        {/* Loading bar */}
        <div className="w-64 h-1 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--rose-gold)] to-[var(--blush)]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Loading text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 text-sm text-[var(--text-secondary)] tracking-widest uppercase"
        >
          Preparing something special...
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

