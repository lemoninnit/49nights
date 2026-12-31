import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { hasPlaceholder } from "../data/content";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_IN = [0.4, 0, 1, 1];

const UNLOCK_TIME = new Date("2027-01-01T00:00:00+08:00").getTime();

function getRemainingMs() {
  return Math.max(0, UNLOCK_TIME - Date.now());
}

function formatCountdown(ms) {
  const totalSec = Math.ceil(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n) => String(n).padStart(2, "0");
  if (days > 0) {
    return `${days}d ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}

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

export default function BookCover({ content, isPreview, bypassLock, onOpen }) {
  const [peonyLoaded, setPeonyLoaded] = useState(false);
  const [peonyMissing, setPeonyMissing] = useState(false);
  const [remainingMs, setRemainingMs] = useState(() =>
    content.lockUntilNewYear && !bypassLock ? getRemainingMs() : 0
  );

  const isLocked = Boolean(content.lockUntilNewYear && !bypassLock && remainingMs > 0);

  useEffect(() => {
    if (!content.lockUntilNewYear || bypassLock) {
      setRemainingMs(0);
      return;
    }

    const tick = () => {
      const next = getRemainingMs();
      setRemainingMs(next);
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [content.lockUntilNewYear, bypassLock]);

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

          {isLocked && (
            <motion.div
              className="cover-countdown-hero"
              aria-live="polite"
              variants={itemVariants}
            >
              <span className="countdown-time">{formatCountdown(remainingMs)}</span>
            </motion.div>
          )}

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
            {isLocked ? (
              <p className="cover-locked-msg">This book opens at midnight.</p>
            ) : (
              <>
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
              </>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
