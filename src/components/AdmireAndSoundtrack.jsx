import React from "react";
import { motion } from "framer-motion";
import { hasPlaceholder } from "../data/content";

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function AdmireAndSoundtrack({
  admire,
  songs,
  isPreview,
  currentTrack,
  isPlaying,
  onSelectTrack
}) {
  return (
    <>
      {/* What I admire — quiet text-only section with generous space */}
      <section className="section-block sky-4 admire-section" data-sky="4" aria-label="What I admire">
        <div className="story-container">
          <motion.p
            className="admire-text"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            {admire}
          </motion.p>
        </div>
      </section>

      {/* Our soundtrack */}
      <section className="section-block sky-4" data-sky="4" aria-labelledby="soundtrack-title">
        <div className="story-container">
          <h2 id="soundtrack-title" className="section-heading">
            Our soundtrack
          </h2>

          <ul className="song-list">
            {songs.map((song, idx) => {
              const isCurrent = currentTrack === idx && isPlaying;
              const titlePlaceholder = hasPlaceholder(song.title);
              const artistPlaceholder = hasPlaceholder(song.artist);

              if (!isPreview && titlePlaceholder) {
                return null;
              }

              return (
                <li key={idx} className="song-item">
                  <motion.button
                    type="button"
                    className={`song-btn ${isCurrent ? "is-playing" : ""}`}
                    onClick={() => onSelectTrack(idx)}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.15 }}
                    aria-label={`${isCurrent ? "Pause" : "Play"} ${song.title}`}
                  >
                    <span className="song-symbol" aria-hidden="true">
                      {isCurrent ? "❚❚" : "▶"}
                    </span>
                    <span className="song-info">
                      <span className="song-title">
                        {titlePlaceholder ? (
                          <span className="preview-bracket">{song.title}</span>
                        ) : (
                          song.title
                        )}
                      </span>
                      <span className="song-artist">
                        {artistPlaceholder ? (
                          <span className="preview-bracket">{song.artist}</span>
                        ) : (
                          song.artist
                        )}
                      </span>
                      {song.note && <span className="song-note">{song.note}</span>}
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
