"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio("/music/song.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    audioRef.current.addEventListener("canplaythrough", () => {
      setIsLoaded(true);
    });

    audioRef.current.addEventListener("error", () => {
      console.log("Audio file not found. Add your song to /public/music/song.mp3");
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full glass flex items-center justify-center cursor-pointer hover:scale-110 transition-transform group"
      title={isPlaying ? "Pause Music" : "Play Music"}
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.div
            key="playing"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="flex items-center gap-1"
          >
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="w-1 bg-[var(--rose-gold)] rounded-full"
                animate={{
                  height: [8, 20, 8],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="paused"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="text-[var(--rose-gold)] text-2xl"
          >
            {isLoaded ? "🎵" : "⏳"}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Tooltip */}
      <span className="absolute bottom-full mb-2 px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {isLoaded 
          ? (isPlaying ? "Pause Music" : "Play 'Tum' by Atif Aslam")
          : "Add song to /public/music/song.mp3"
        }
      </span>
    </motion.button>
  );
}

