"use client";

import { useState, useEffect, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import AudioPlayer from "@/components/AudioPlayer";

// Dynamically import components to reduce initial bundle
const Gateway = dynamic(() => import("@/components/Gateway"), {
  ssr: false,
  loading: () => null,
});

const StarlightWorld = dynamic(
  () => import("@/components/worlds/StarlightWorld"),
  { ssr: false, loading: () => <WorldLoading /> }
);

const BloomWorld = dynamic(
  () => import("@/components/worlds/BloomWorld"),
  { ssr: false, loading: () => <WorldLoading /> }
);

const TimelessWorld = dynamic(
  () => import("@/components/worlds/TimelessWorld"),
  { ssr: false, loading: () => <WorldLoading /> }
);

const JourneyWorld = dynamic(
  () => import("@/components/worlds/JourneyWorld"),
  { ssr: false, loading: () => <WorldLoading /> }
);

const InfiniteWorld = dynamic(
  () => import("@/components/worlds/InfiniteWorld"),
  { ssr: false, loading: () => <WorldLoading /> }
);

// Loading component for worlds
function WorldLoading() {
  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)] flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="text-5xl"
      >
        💕
      </motion.div>
    </div>
  );
}

type WorldId = "gateway" | "starlight" | "timeless" | "bloom" | "journey" | "infinite";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentWorld, setCurrentWorld] = useState<WorldId>("gateway");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  const handleSelectWorld = (worldId: string) => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentWorld(worldId as WorldId);
      setIsTransitioning(false);
    }, 500);
  };

  const handleBackToGateway = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentWorld("gateway");
      setIsTransitioning(false);
    }, 500);
  };

  // Save visited worlds to localStorage
  useEffect(() => {
    if (currentWorld !== "gateway") {
      const visited = JSON.parse(localStorage.getItem("visitedWorlds") || "[]");
      if (!visited.includes(currentWorld)) {
        visited.push(currentWorld);
        localStorage.setItem("visitedWorlds", JSON.stringify(visited));
      }
    }
  }, [currentWorld]);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] overflow-hidden">
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* Transition overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[var(--bg-primary)] z-[90] flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-5xl"
            >
              ✨
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      {!isLoading && (
        <AnimatePresence mode="wait">
          {currentWorld === "gateway" && (
            <motion.div
              key="gateway"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Gateway onSelectWorld={handleSelectWorld} />
            </motion.div>
          )}

          {currentWorld === "starlight" && (
            <motion.div
              key="starlight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StarlightWorld onBack={handleBackToGateway} />
            </motion.div>
          )}

          {currentWorld === "bloom" && (
            <motion.div
              key="bloom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BloomWorld onBack={handleBackToGateway} />
            </motion.div>
          )}

          {currentWorld === "timeless" && (
            <motion.div
              key="timeless"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TimelessWorld onBack={handleBackToGateway} />
            </motion.div>
          )}

          {currentWorld === "journey" && (
            <motion.div
              key="journey"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <JourneyWorld onBack={handleBackToGateway} />
            </motion.div>
          )}

          {currentWorld === "infinite" && (
            <motion.div
              key="infinite"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <InfiniteWorld onBack={handleBackToGateway} />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Audio player - always visible */}
      {!isLoading && <AudioPlayer />}

      {/* Mobile warning */}
      <div className="fixed bottom-4 left-4 right-4 z-[100] md:hidden">
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            💡 For the best experience, view on a larger screen
          </p>
        </div>
      </div>
    </main>
  );
}
