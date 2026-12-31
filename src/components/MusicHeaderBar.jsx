import React from "react";
import { motion } from "framer-motion";

export default function MusicHeaderBar({
  song,
  isPlaying,
  isMuted,
  progress,
  isLightSky,
  onPrev,
  onTogglePlay,
  onNext,
  onToggleMute
}) {
  if (!song) return null;

  return (
    <motion.aside
      className={`music-sticky-bar ${isLightSky ? "bar-on-light" : "bar-on-dark"}`}
      aria-label="Background music player"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="music-bar-inner">
        {/* Minimal 3-bar playing indicator */}
        <span
          className={`music-eq ${isPlaying && !isMuted ? "is-active" : ""}`}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>

        {/* Track title & artist */}
        <div className="music-track-meta">
          <span className="music-track-title">{song.title}</span>
          <span className="music-track-artist">{song.artist}</span>
        </div>

        {/* Transport & mute controls */}
        <div className="music-controls">
          <button
            type="button"
            className="music-ctrl-btn"
            onClick={onPrev}
            aria-label="Previous song"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <rect x="2" y="3" width="1.8" height="10" />
              <polygon points="13,3 5.2,8 13,13" />
            </svg>
          </button>

          <button
            type="button"
            className="music-ctrl-btn music-ctrl-play"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            aria-pressed={isPlaying}
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>

          <button
            type="button"
            className="music-ctrl-btn"
            onClick={onNext}
            aria-label="Next song"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <polygon points="3,3 10.8,8 3,13" />
              <rect x="12.2" y="3" width="1.8" height="10" />
            </svg>
          </button>

          <button
            type="button"
            className={`music-ctrl-btn ${isMuted ? "is-muted" : ""}`}
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            aria-pressed={isMuted}
          >
            {isMuted ? (
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2.5 6.2H5.2L8.8 3.2V12.8L5.2 9.8H2.5V6.2Z" />
                <line x1="11" y1="5.5" x2="14.5" y2="10.5" />
                <line x1="14.5" y1="5.5" x2="11" y2="10.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2.5 6.2H5.2L8.8 3.2V12.8L5.2 9.8H2.5V6.2Z" />
                <path d="M11 5.6C12 6.6 12 9.4 11 10.4" />
                <path d="M12.8 4C14.4 5.8 14.4 10.2 12.8 12" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Subtle hairline playback progress */}
      <div className="music-progress-track" aria-hidden="true">
        <div
          className="music-progress-fill"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </motion.aside>
  );
}
