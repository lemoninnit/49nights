import React, { useState } from "react";
import { motion } from "framer-motion";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Vintage botanical peony print that starts in grayscale and gains color
 * progressively across chapters (stage 1 -> 0.18 up to stage 6 -> 1.0).
 */
export default function PeonyBloom({ stage = 1, isPreview = false, size = "md" }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  if (missing && !isPreview) return null;

  const clampedStage = Math.min(6, Math.max(1, Number(stage) || 1));
  const src = `/assets/images/peony${clampedStage}.png`;
  const targetOpacity = Math.min(1, Math.max(0.25, clampedStage / 6));

  return (
    <motion.div
      className={`peony-mark peony-size-${size} ${missing ? "is-missing-media" : ""}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      aria-hidden={!missing}
    >
      {!missing ? (
        <>
          <img
            src={src}
            alt=""
            width="96"
            height="128"
            decoding="async"
            className={`peony-layer peony-layer-gray ${loaded ? "is-loaded" : ""}`}
            onLoad={() => setLoaded(true)}
            onError={() => setMissing(true)}
          />
          <motion.img
            src={src}
            alt=""
            width="96"
            height="128"
            decoding="async"
            className="peony-layer peony-layer-color"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: loaded ? targetOpacity : 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.15, delay: 0.15, ease: EASE_OUT }}
          />
        </>
      ) : (
        <MediaPlaceholder
          src={src}
          label={`Peony stage ${clampedStage}/6`}
        />
      )}
    </motion.div>
  );
}
