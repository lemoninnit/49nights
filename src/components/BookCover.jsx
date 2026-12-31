import React, { useState } from "react";
import { motion } from "framer-motion";
import { hasPlaceholder } from "../data/content";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_IN = [0.4, 0, 1, 1];

const coverVariants = {
  initial: {
    opacity: 0,
    scale: 0.97,
    rotateY: 6
  },
  animate: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: {
      duration: 0.75,
      ease: EASE_OUT,
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    x: -36,
    rotateY: -16,
    scale: 0.97,
    transition: {
      duration: 0.55,
      ease: EASE_IN
    }
  }
};

const itemVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT }
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: EASE_IN }
  }
};

export default function BookCover({ content, isPreview, onOpen }) {
  const [peonyLoaded, setPeonyLoaded] = useState(false);
  const [peonyMissing, setPeonyMissing] = useState(false);

  const showDedication =
    content.herName && (!hasPlaceholder(content.herName) || isPreview);

  const showPeony = !peonyMissing || isPreview;

  return (
    <motion.section
      className="cover-stage"
      aria-label="Book cover"
      variants={coverVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="cover-cloth">
        <div className="cover-grain" aria-hidden="true" />
        <div className="cover-spine" aria-hidden="true" />
        <div className="cover-spine-inner" aria-hidden="true" />

        <div className="cover-frame">
          {/* Corner registration hairlines */}
          <span className="frame-corner corner-tl" aria-hidden="true" />
          <span className="frame-corner corner-tr" aria-hidden="true" />
          <span className="frame-corner corner-bl" aria-hidden="true" />
          <span className="frame-corner corner-br" aria-hidden="true" />

          <motion.header className="cover-header" variants={itemVariants}>
            <h1 className="cover-title">{content.bookTitle}</h1>

            {showDedication && (
              <p className="cover-dedication">
                for{" "}
                {hasPlaceholder(content.herName) ? (
                  <span className="preview-bracket">{content.herName}</span>
                ) : (
                  content.herName
                )}
              </p>
            )}
          </motion.header>

          {showPeony && (
            <motion.div
              className={`cover-peony ${peonyMissing ? "is-missing-media" : ""}`}
              variants={itemVariants}
              aria-hidden={!peonyMissing}
            >
              {!peonyMissing ? (
                <img
                  src="/assets/images/cover-peony.png"
                  alt=""
                  width="156"
                  height="208"
                  decoding="async"
                  className={`cover-peony-img ${peonyLoaded ? "is-loaded" : ""}`}
                  onLoad={() => setPeonyLoaded(true)}
                  onError={() => setPeonyMissing(true)}
                />
              ) : (
                <MediaPlaceholder
                  src="/assets/images/cover-peony.png"
                  label="Cover peony"
                />
              )}
            </motion.div>
          )}

          <motion.div className="cover-actions" variants={itemVariants}>
            <motion.button
              type="button"
              className="btn-primary"
              onClick={() => onOpen(true)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
            >
              Tap to open
            </motion.button>

            <motion.button
              type="button"
              className="btn-secondary"
              onClick={() => onOpen(false)}
              whileHover={{ opacity: 0.72 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              Open without music
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
