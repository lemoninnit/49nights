import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function VideoModal({ video, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!video) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    const el = videoRef.current;
    if (el) {
      const p = el.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (el) {
        el.pause();
      }
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <motion.div
      className="video-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={video.alt || "Video player"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="video-modal-dialog"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.32, ease: EASE_OUT }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="video-modal-header">
          <span className="video-modal-title">
            {video.caption || video.alt || "Video"}
          </span>
          <button
            type="button"
            className="video-modal-close"
            onClick={onClose}
            aria-label="Close video"
          >
            Close
          </button>
        </div>

        <video
          ref={videoRef}
          className="video-modal-player"
          src={video.src}
          controls
          playsInline
          autoPlay
        />
      </motion.div>
    </motion.div>
  );
}
