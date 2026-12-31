import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];

const SPINE_STYLES = [
  { height: 152, width: 46, bg: "#16203A", color: "#F8EFEC", sectionBg: "#92A8D1", sectionText: "#16203A" }, // Classics
  { height: 134, width: 44, bg: "#1A1B1E", color: "#F8EFEC", sectionBg: "#1A1B1E", sectionText: "#F8EFEC" }, // The8 — black
  { height: 146, width: 48, bg: "#F2C14E", color: "#16203A", sectionBg: "#F4D576", sectionText: "#16203A" }, // K-Dramas — yellow
  { height: 128, width: 50, bg: "#2F4470", color: "#F8EFEC", sectionBg: "#2F4470", sectionText: "#F8EFEC" }, // Anime & Manga
  { height: 142, width: 44, bg: "#F8EFEC", color: "#16203A", sectionBg: "#F8EFEC", sectionText: "#16203A" }, // Manhwa
  { height: 136, width: 46, bg: "#6E7480", color: "#F8EFEC", sectionBg: "#C6CAD1", sectionText: "#16203A" }, // Cats — grey
  { height: 150, width: 46, bg: "#D98C9A", color: "#16203A", sectionBg: "#F2C4CC", sectionText: "#16203A" }, // Peonies
  { height: 132, width: 50, bg: "#4F6B52", color: "#F8EFEC", sectionBg: "#B8C7B9", sectionText: "#16203A" }  // Trails & Cafes
];

function ShelfPhoto({ src, label, isPreview }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  if (!src || (missing && !isPreview)) return null;

  return (
    <div className={`shelf-photo-wrap ${missing ? "is-missing-media" : ""}`}>
      {!missing ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          className={`media-img ${loaded ? "is-loaded" : ""}`}
          onLoad={() => setLoaded(true)}
          onError={() => setMissing(true)}
        />
      ) : (
        <MediaPlaceholder src={src} label={`${label} (landscape)`} />
      )}
    </div>
  );
}

export default function HerShelf({ shelf, isPreview }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(shelf) || shelf.length === 0) return null;

  const activeItem = shelf[activeIndex];
  const activeStyle = SPINE_STYLES[activeIndex % SPINE_STYLES.length];
  const topRow = shelf.slice(0, 4);
  const bottomRow = shelf.slice(4);

  const renderRow = (items, offset) => (
    <div className="shelf-row">
      <div className="shelf-spines">
        {items.map((item, idx) => {
          const globalIndex = offset + idx;
          const style = SPINE_STYLES[globalIndex % SPINE_STYLES.length];
          const isSelected = activeIndex === globalIndex;

          return (
            <motion.button
              key={item.label}
              type="button"
              className={`book-spine ${isSelected ? "is-selected" : ""}`}
              style={{
                height: `${style.height}px`,
                minWidth: `${style.width}px`,
                backgroundColor: style.bg,
                color: style.color
              }}
              onClick={() => setActiveIndex(globalIndex)}
              animate={{ y: isSelected ? -14 : 0 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              aria-pressed={isSelected}
            >
              <span className="spine-label">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="shelf-plank" aria-hidden="true" />
    </div>
  );

  return (
    <section
      className="section-block shelf-section"
      data-sky={activeStyle.sectionText === "#F8EFEC" ? "1" : "3"}
      aria-labelledby="shelf-title"
      style={{
        backgroundColor: activeStyle.sectionBg,
        color: activeStyle.sectionText
      }}
    >
      <div className="story-container">
        <h2 id="shelf-title" className="section-heading">
          Her shelf
        </h2>

        <div className="bookshelf">
          {renderRow(topRow, 0)}
          {bottomRow.length > 0 && renderRow(bottomRow, 4)}
        </div>

        <div className="shelf-note-stage">
          <AnimatePresence mode="wait">
            {activeItem && (
              <motion.div
                key={activeItem.label}
                className="shelf-note"
                style={{ borderLeftColor: activeStyle.sectionText }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
              >
                <p className="shelf-note-title">{activeItem.label}</p>
                <p className="story-text">{activeItem.line}</p>
                {activeItem.photo && (
                  <ShelfPhoto
                    key={activeItem.photo}
                    src={activeItem.photo}
                    label={activeItem.label}
                    isPreview={isPreview}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
