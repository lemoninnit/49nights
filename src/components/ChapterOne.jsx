import React, { useState } from "react";
import { motion } from "framer-motion";
import { hasPlaceholder } from "../data/content";
import PeonyBloom from "./PeonyBloom";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];

const CITY_LIGHTS = [
  { x: 19, y: 39, delay: 0.1, dur: 3.6 },
  { x: 36, y: 32, delay: 0.8, dur: 4.1 },
  { x: 41, y: 37, delay: 1.4, dur: 3.2 },
  { x: 57, y: 37, delay: 0.4, dur: 4.5 },
  { x: 78, y: 27, delay: 1.1, dur: 3.8 },
  { x: 83, y: 27, delay: 0.2, dur: 4.4 },
  { x: 80, y: 33, delay: 1.9, dur: 3.5 },
  { x: 99, y: 35, delay: 0.6, dur: 4.0 },
  { x: 129, y: 24, delay: 1.5, dur: 3.3 },
  { x: 135, y: 24, delay: 0.3, dur: 4.2 },
  { x: 132, y: 30, delay: 1.0, dur: 3.9 },
  { x: 129, y: 36, delay: 2.1, dur: 4.6 },
  { x: 153, y: 31, delay: 0.7, dur: 3.7 },
  { x: 177, y: 36, delay: 1.3, dur: 4.1 },
  { x: 199, y: 22, delay: 0.5, dur: 3.4 },
  { x: 205, y: 22, delay: 1.7, dur: 4.3 },
  { x: 202, y: 28, delay: 0.9, dur: 3.8 },
  { x: 205, y: 34, delay: 2.0, dur: 3.5 },
  { x: 224, y: 29, delay: 0.2, dur: 4.5 },
  { x: 228, y: 35, delay: 1.2, dur: 3.6 },
  { x: 248, y: 34, delay: 1.8, dur: 4.0 },
  { x: 273, y: 26, delay: 0.4, dur: 3.9 },
  { x: 278, y: 32, delay: 1.6, dur: 4.2 },
  { x: 298, y: 33, delay: 0.8, dur: 3.3 },
  { x: 323, y: 28, delay: 1.1, dur: 4.4 },
  { x: 328, y: 34, delay: 0.3, dur: 3.7 },
  { x: 350, y: 36, delay: 1.5, dur: 4.1 },
  { x: 371, y: 40, delay: 0.6, dur: 3.8 }
];

function FullPhoto({ media, isPreview }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  if (!media || (missing && !isPreview)) return null;

  return (
    <figure className="editorial-print">
      <div className={`media-frame media-frame-natural ${missing ? "is-missing-media" : ""}`}>
        {!missing ? (
          <img
            src={media.src}
            alt={media.alt || ""}
            loading="lazy"
            decoding="async"
            className={`media-img-natural ${loaded ? "is-loaded" : ""}`}
            onLoad={() => setLoaded(true)}
            onError={() => setMissing(true)}
          />
        ) : (
          <MediaPlaceholder src={media.src} label={media.alt} />
        )}
      </div>
      {media.caption && <figcaption className="story-caption">{media.caption}</figcaption>}
    </figure>
  );
}

function CarouselPhoto({ media, isPreview }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  if (!media || (missing && !isPreview)) return null;

  return (
    <div className={`marquee-slide ${missing ? "is-missing-media" : ""}`}>
      {!missing ? (
        <img
          src={media.src}
          alt={media.alt || ""}
          loading="lazy"
          decoding="async"
          className={`marquee-img ${loaded ? "is-loaded" : ""}`}
          onLoad={() => setLoaded(true)}
          onError={() => setMissing(true)}
        />
      ) : (
        <MediaPlaceholder src={media.src} label={media.alt} />
      )}
    </div>
  );
}

function TopsMarqueeCarousel({ items, isPreview }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className="prologue-marquee" aria-label="Tops Cebu photo carousel">
      <div className="marquee-track">
        <div className="marquee-group">
          {items.map((item) => (
            <CarouselPhoto key={`a-${item.src}`} media={item} isPreview={isPreview} />
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {items.map((item) => (
            <CarouselPhoto key={`b-${item.src}`} media={item} isPreview={isPreview} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ChapterOne({ chapter, isPreview }) {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoMissing, setPhotoMissing] = useState(false);

  const mediaList = Array.isArray(chapter?.media) ? chapter.media : [];
  const heroMedia = mediaList[0];
  const secondView = mediaList[1];
  const couplePhotos = mediaList.slice(2);

  const hasPhoto = heroMedia && heroMedia.type === "image";
  const showPhotoBlock = hasPhoto && (!photoMissing || isPreview);

  const captionText = heroMedia?.caption || "";
  const showCaption =
    captionText && (!hasPlaceholder(captionText) || isPreview);

  const messageText = chapter?.message || "";
  const showMessage =
    messageText && (!hasPlaceholder(messageText) || isPreview);
  const messageIsPlaceholder = hasPlaceholder(messageText);

  return (
    <section
      className="section-block sky-1 chapter-1-section"
      data-sky="1"
      aria-labelledby="ch1-title"
    >
      <figure className="ch1-figure">
        {showPhotoBlock && (
          <div className={`ch1-photo-wrap ${photoMissing ? "is-missing-media" : ""}`}>
            {!photoMissing ? (
              <img
                src={heroMedia.src}
                alt={heroMedia.alt || ""}
                decoding="async"
                className={`ch1-photo ${photoLoaded ? "is-loaded" : ""}`}
                onLoad={() => setPhotoLoaded(true)}
                onError={() => setPhotoMissing(true)}
              />
            ) : (
              <MediaPlaceholder src={heroMedia.src} label={heroMedia.alt} />
            )}
          </div>
        )}

        {/* Flat Cebu skyline silhouette with softly twinkling lamp-yellow city lights */}
        <motion.div
          className="ch1-skyline-wrap"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE_OUT }}
          aria-hidden="true"
        >
          <svg
            className="ch1-skyline"
            viewBox="0 0 390 50"
            width="390"
            height="50"
            preserveAspectRatio="none"
          >
            <path
              className="skyline-hills"
              d="M0 50 L0 37 L34 33 L78 36 L118 29 L168 34 L222 27 L278 33 L332 30 L390 36 L390 50 Z"
            />
            <path
              className="skyline-buildings"
              d="M14 50 V35 H26 V50 Z M32 50 V28 H45 V50 Z M52 50 V33 H64 V50 Z M74 50 V23 H89 V50 Z M94 50 V31 H108 V50 Z M124 50 V20 H142 V50 Z M148 50 V27 H162 V50 Z M172 50 V32 H184 V50 Z M194 50 V18 H212 V50 Z M218 50 V25 H234 V50 Z M242 50 V30 H256 V50 Z M268 50 V22 H284 V50 Z M292 50 V29 H308 V50 Z M318 50 V24 H334 V50 Z M344 50 V32 H358 V50 Z M366 50 V36 H378 V50 Z"
            />
            <g className="skyline-lights">
              {CITY_LIGHTS.map((light, i) => (
                <motion.rect
                  key={i}
                  x={light.x}
                  y={light.y}
                  width="2"
                  height="2"
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: [0.35, 1, 0.45, 0.9, 0.35] }}
                  transition={{
                    duration: light.dur,
                    delay: light.delay,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </g>
          </svg>
        </motion.div>

        {showCaption && (
          <figcaption className="ch1-caption">
            {hasPlaceholder(captionText) ? (
              <span className="preview-bracket">{captionText}</span>
            ) : (
              captionText
            )}
          </figcaption>
        )}
      </figure>

      <div className="story-container ch1-body">
        <div className="ch-meta">
          <span className="ch-numeral">{chapter.number}</span>
          <motion.span
            className="ch-rule"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            style={{ transformOrigin: "left center" }}
          />
          <span className="ch-place">{chapter.place}</span>
        </div>

        <h2 id="ch1-title" className="ch-title">
          {chapter.title}
        </h2>

        {showMessage && (
          <p className={`story-text ${!messageIsPlaceholder ? "has-drop-cap" : ""}`}>
            {messageIsPlaceholder ? (
              <span className="preview-bracket">{messageText}</span>
            ) : (
              messageText
            )}
          </p>
        )}

        {/* Second Tops view (uncropped) + 5 couple photos in a left-moving carousel (tops5 first) */}
        <div className="editorial-album">
          {secondView && <FullPhoto media={secondView} isPreview={isPreview} />}
          {couplePhotos.length > 0 && (
            <TopsMarqueeCarousel items={couplePhotos} isPreview={isPreview} />
          )}
        </div>

        <PeonyBloom stage={1} isPreview={isPreview} />
      </div>
    </section>
  );
}
