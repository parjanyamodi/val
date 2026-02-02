"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Photo {
  src: string;
  alt: string;
  caption?: string;
}

// Placeholder photos - replace with actual paths
const photos: Photo[] = [
  { src: "/photos/couple-1.jpg", alt: "Us together", caption: "Our favorite moment 💕" },
  { src: "/photos/couple-2.jpg", alt: "Us together", caption: "Making memories" },
  { src: "/photos/couple-3.jpg", alt: "Us together", caption: "Forever and always" },
  { src: "/photos/couple-4.jpg", alt: "Us together", caption: "Cute and perfect" },
  { src: "/photos/her-1.jpg", alt: "Vaibhavi", caption: "My beautiful Mithudi 🌸" },
  { src: "/photos/her-2.jpg", alt: "Vaibhavi", caption: "That smile that makes my day" },
  { src: "/photos/her-3.jpg", alt: "Vaibhavi", caption: "My sunshine ☀️" },
  { src: "/photos/her-4.jpg", alt: "Vaibhavi", caption: "Always in my heart" },
];

interface PhotoGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PhotoGallery({ isOpen, onClose }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set([...prev, index]));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative max-w-4xl w-full mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute -top-12 right-0 text-white/70 hover:text-white text-xl z-10"
          >
            ✕ Close
          </button>

          {/* Main image */}
          <div className="relative aspect-[4/3] bg-black/50 rounded-2xl overflow-hidden">
            {photos.map((photo, index) => (
              <motion.div
                key={index}
                initial={false}
                animate={{
                  opacity: index === selectedIndex ? 1 : 0,
                  scale: index === selectedIndex ? 1 : 0.95,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
                style={{ display: index === selectedIndex ? "block" : "none" }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {!loadedImages.has(index) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="text-3xl"
                      >
                        💕
                      </motion.div>
                    </div>
                  )}
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-contain"
                    onLoad={() => handleImageLoad(index)}
                    onError={() => handleImageLoad(index)}
                  />
                </div>
              </motion.div>
            ))}

            {/* Navigation arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-2xl transition-colors"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-2xl transition-colors"
            >
              →
            </button>
          </div>

          {/* Caption */}
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-4"
          >
            <p className="font-script text-2xl text-[var(--champagne)]">
              {photos[selectedIndex].caption}
            </p>
          </motion.div>

          {/* Thumbnail strip */}
          <div className="flex justify-center gap-2 mt-6 overflow-x-auto pb-2">
            {photos.map((photo, index) => (
              <button
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`relative w-16 h-16 rounded-lg overflow-hidden transition-all ${
                  index === selectedIndex
                    ? "ring-2 ring-[var(--rose-gold)] scale-110"
                    : "opacity-50 hover:opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Counter */}
          <p className="text-center text-white/50 text-sm mt-4">
            {selectedIndex + 1} / {photos.length}
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

