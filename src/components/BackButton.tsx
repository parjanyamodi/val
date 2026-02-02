"use client";

import { motion } from "framer-motion";

interface BackButtonProps {
  onClick: () => void;
}

export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      onClick={onClick}
      className="fixed top-6 left-6 z-50 glass rounded-full px-5 py-3 cursor-pointer hover:scale-105 transition-transform flex items-center gap-2 group"
    >
      <motion.span
        animate={{ x: [0, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-[var(--rose-gold)]"
      >
        ←
      </motion.span>
      <span className="text-[var(--text-primary)] text-sm group-hover:text-[var(--rose-gold)] transition-colors">
        Back to Portal
      </span>
    </motion.button>
  );
}

