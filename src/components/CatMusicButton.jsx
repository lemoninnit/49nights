import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * Fixed Persian cat cutout button (/assets/images/cat-cutout.webp).
 * Tilts gently while music plays. Falls back cleanly to a flat play/pause button
 * until the real cat cutout image is added.
 */
export default function CatMusicButton({ isPlaying, onToggle }) {
  const [catMissing, setCatMissing] = useState(false);

  return (
    <motion.button
      type="button"
      className={`cat-music-btn ${isPlaying ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-label={isPlaying ? "Pause music" : "Play music"}
      aria-pressed={isPlaying}
      whileTap={{ scale: 0.94 }}
    >
      {!catMissing && (
        <motion.img
          src="/assets/images/cat-cutout.webp"
          alt=""
          width="52"
          height="52"
          className="cat-cutout-img"
          onError={() => setCatMissing(true)}
          animate={isPlaying ? { rotate: [-4, 4, -4] } : { rotate: 0 }}
          transition={
            isPlaying
              ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.25 }
          }
        />
      )}
      <span className="cat-play-symbol" aria-hidden="true">
        {isPlaying ? "❚❚" : "▶"}
      </span>
    </motion.button>
  );
}
