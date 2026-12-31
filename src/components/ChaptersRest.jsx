import React, { useState } from "react";
import { motion } from "framer-motion";
import PeonyBloom from "./PeonyBloom";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];

function StoryImage({
  media,
  isPreview,
  className = "",
  wrapClass = "",
  hideCaption = false,
  natural = false
}) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  if (!media || (missing && !isPreview)) return null;

  return (
    <figure className={`chapter-figure ${className}`}>
      <div
        className={`media-frame ${natural ? "media-frame-natural" : wrapClass} ${
          missing ? "is-missing-media" : ""
        }`}
      >
        {!missing ? (
          <img
            src={media.src}
            alt={media.alt || ""}
            loading="lazy"
            decoding="async"
            className={`${natural ? "media-img-natural" : "media-img"} ${
              loaded ? "is-loaded" : ""
            }`}
            onLoad={() => setLoaded(true)}
            onError={() => setMissing(true)}
          />
        ) : (
          <MediaPlaceholder src={media.src} label={media.alt} />
        )}
      </div>
      {!hideCaption && media.caption && (
        <figcaption className="story-caption">{media.caption}</figcaption>
      )}
    </figure>
  );
}

function StoryVideo({ media, isPreview, onOpenVideo, className = "" }) {
  const [missing, setMissing] = useState(false);

  if (!media || (missing && !isPreview)) return null;

  return (
    <div className={`media-frame video-thumb-frame video-natural-frame ${className} ${missing ? "is-missing-media" : ""}`}>
      {!missing ? (
        <button
          type="button"
          className="video-thumb-btn"
          onClick={() => onOpenVideo(media)}
          aria-label={`Play ${media.alt || "camping video"}`}
        >
          <video
            className="media-video-natural"
            src={`${media.src}#t=0.001`}
            muted
            playsInline
            preload="metadata"
            onError={() => setMissing(true)}
          />
          <span className="video-play-overlay" aria-hidden="true">
            ▶
          </span>
        </button>
      ) : (
        <MediaPlaceholder src={media.src} label={media.alt} kind="Video" />
      )}
    </div>
  );
}

export default function ChaptersRest({ chapters, isPreview, onOpenVideo }) {
  const ch2 = chapters[1];
  const ch3 = chapters[2];
  const ch4 = chapters[3];
  const ch5 = chapters[4];

  const ch2Views = (ch2?.media || []).filter((m) => m.type === "image" && m.group === "view");
  const ch2Couple = (ch2?.media || []).filter((m) => m.type === "image" && m.group === "us");
  const ch2Videos = (ch2?.media || []).filter((m) => m.type === "video");

  return (
    <>
      {/* Chapter 2: Tagaytay, Busay — overlapping photos + 4 camping videos on the darkest page */}
      {ch2 && (
        <section className="section-block sky-1" data-sky="1" aria-labelledby="ch2-title">
          <div className="story-container">
            <motion.div
              className="ch-meta"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <span className="ch-numeral">{ch2.number}</span>
              <span className="ch-rule" aria-hidden="true" />
              <span className="ch-place">{ch2.place}</span>
            </motion.div>

            <motion.h2
              id="ch2-title"
              className="ch-title"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              {ch2.title}
            </motion.h2>

            {/* Overlapping pair for the 2 Busay view photos — caption placed cleanly below */}
            <div className="ch2-stack">
              {ch2Views[0] && (
                <StoryImage
                  media={ch2Views[0]}
                  isPreview={isPreview}
                  className="ch2-card-primary"
                  wrapClass="ratio-4-3"
                  hideCaption
                />
              )}
              {ch2Views[1] && (
                <StoryImage
                  media={ch2Views[1]}
                  isPreview={isPreview}
                  className="ch2-card-secondary"
                  wrapClass="ratio-4-3"
                  hideCaption
                />
              )}
            </div>

            {ch2Views[0]?.caption && (
              <p className="story-caption ch2-stack-caption">{ch2Views[0].caption}</p>
            )}

            <motion.p
              className="story-text has-drop-cap"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              {ch2.message}
            </motion.p>

            {/* 3 photos of them together at Busay */}
            {ch2Couple.length > 0 && (
              <div className="editorial-prints-sequence">
                {ch2Couple.map((photo, idx) => (
                  <StoryImage
                    key={photo.src}
                    media={photo}
                    isPreview={isPreview}
                    className={idx === 0 ? "print-wide" : "print-offset"}
                    wrapClass={idx === 0 ? "ratio-4-3" : "ratio-3-4"}
                  />
                ))}
              </div>
            )}

            {/* 3 camping video clips (tap to open modal & pause BG music) */}
            {ch2Videos.length > 0 && (
              <div className="ch2-video-sequence">
                {ch2Videos.map((vid, idx) => (
                  <StoryVideo
                    key={vid.src}
                    media={vid}
                    isPreview={isPreview}
                    onOpenVideo={onOpenVideo}
                    className={idx === 0 ? "video-wide" : ""}
                  />
                ))}
              </div>
            )}

            <PeonyBloom stage={2} isPreview={isPreview} />
          </div>
        </section>
      )}

      {/* Chapter 3: Ayala Central Bloc — one large candid photo */}
      {ch3 && (
        <section className="section-block sky-2" data-sky="2" aria-labelledby="ch3-title">
          <div className="story-container">
            <motion.div
              className="ch-meta"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <span className="ch-numeral">{ch3.number}</span>
              <span className="ch-rule" aria-hidden="true" />
              <span className="ch-place">{ch3.place}</span>
            </motion.div>

            <motion.h2
              id="ch3-title"
              className="ch-title"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              {ch3.title}
            </motion.h2>

            <StoryImage
              media={ch3.media?.[0]}
              isPreview={isPreview}
              className="ch3-candid"
              natural
            />

            <motion.p
              className="story-text story-caption-large"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              {ch3.message}
            </motion.p>

            <PeonyBloom stage={3} isPreview={isPreview} />
          </div>
        </section>
      )}

      {/* Chapter 4: Atua Midtown + Outlook Cafe — two-part story, soft launch highlight */}
      {ch4 && (
        <section className="section-block sky-2" data-sky="2" aria-labelledby="ch4-title">
          <div className="story-container">
            <motion.div
              className="ch-meta"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <span className="ch-numeral">{ch4.number}</span>
              <span className="ch-rule" aria-hidden="true" />
              <span className="ch-place">{ch4.place}</span>
            </motion.div>

            <motion.h2
              id="ch4-title"
              className="ch-title"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              {ch4.title}
            </motion.h2>

            {/* Part 1: small photo for Atua Midtown */}
            {(ch4.media || [])
              .filter((m) => m.part === 1)
              .map((photo) => (
                <StoryImage
                  key={photo.src}
                  media={photo}
                  isPreview={isPreview}
                  className="ch4-part1-photo"
                  natural
                />
              ))}

            <motion.p
              className="story-text has-drop-cap"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              {ch4.message}
            </motion.p>

            {/* Part 2: large Outlook Cafe soft-launch photos */}
            {(ch4.media || [])
              .filter((m) => m.part === 2)
              .map((photo) => (
                <StoryImage
                  key={photo.src}
                  media={photo}
                  isPreview={isPreview}
                  className="ch4-softlaunch"
                  natural
                />
              ))}

            <PeonyBloom stage={4} isPreview={isPreview} />
          </div>
        </section>
      )}

      {/* Chapter 5: Movie house, Punta Princesa — ticket stub, NO PHOTO */}
      {ch5 && (
        <section className="section-block sky-3" data-sky="3" aria-labelledby="ch5-title">
          <div className="story-container">
            <motion.div
              className="ch-meta"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <span className="ch-numeral">{ch5.number}</span>
              <span className="ch-rule" aria-hidden="true" />
              <span className="ch-place">{ch5.place}</span>
            </motion.div>

            <motion.div
              className="ticket-stub"
              initial={{ opacity: 0, y: 20, rotate: -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: EASE_OUT }}
            >
              <div className="ticket-main">
                <h2 id="ch5-title" className="ticket-title">
                  {ch5.title}
                </h2>
                <p className="ticket-venue">{ch5.place}</p>
              </div>
              <div className="ticket-perforation" aria-hidden="true" />
              <p className="ticket-note">{ch5.message}</p>
            </motion.div>

            <PeonyBloom stage={5} isPreview={isPreview} />
          </div>
        </section>
      )}
    </>
  );
}
