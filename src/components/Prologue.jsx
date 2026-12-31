import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { formatStoryDate, daysBetween } from "../data/content";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];

function GroupPhoto({ media, isPreview }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  if (!media || (missing && !isPreview)) return null;

  return (
    <figure className="prologue-figure">
      <div className={`prologue-photo-wrap ${missing ? "is-missing-media" : ""}`}>
        {!missing ? (
          <img
            src={media.src}
            alt={media.alt || ""}
            width="1200"
            height="800"
            decoding="async"
            className={`prologue-photo ${loaded ? "is-loaded" : ""}`}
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

function LeftMarqueeCarousel({ items, isPreview }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className="prologue-marquee" aria-label="Kawa Falls photo carousel">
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

function VideoCard({ media, isPreview, onOpenVideo }) {
  const [missing, setMissing] = useState(false);

  if (!media || (missing && !isPreview)) return null;

  return (
    <figure className="prologue-figure">
      <div className={`media-frame video-thumb-frame video-natural-frame ${missing ? "is-missing-media" : ""}`}>
        {!missing ? (
          <button
            type="button"
            className="video-thumb-btn"
            onClick={() => onOpenVideo(media)}
            aria-label={`Play ${media.alt || "video"}`}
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
      {media.caption && <figcaption className="story-caption">{media.caption}</figcaption>}
    </figure>
  );
}

export default function Prologue({ content, isPreview, onOpenVideo }) {
  const trailRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trailRef,
    offset: ["start 0.8", "end 0.5"]
  });
  const trailScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const { prologue, firstMove, newYear } = content;
  const totalDays = daysBetween(firstMove, newYear);

  return (
    <section
      className="section-block sky-1"
      data-sky="1"
      aria-label="Prologue"
    >
      <div className="story-container">
        <motion.div
          className="section-intro"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          <span className="chapter-numeral">Prologue</span>
        </motion.div>

        <div ref={trailRef} className="prologue-trail">
          <div className="trail-track" aria-hidden="true">
            <motion.div
              className="trail-fill"
              style={{ scaleY: trailScaleY, transformOrigin: "top center" }}
            />
          </div>

          {prologue.scenes.map((scene, index) => (
            <motion.div
              key={scene.date}
              className="prologue-scene"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              <span className="trail-dot" aria-hidden="true" />
              <time className="scene-date" dateTime={scene.date}>
                {formatStoryDate(scene.date)}
              </time>
              <h2 className="scene-title">{scene.title}</h2>
              <p className="story-text">{scene.text}</p>

              {index === 1 && Array.isArray(scene.media) && scene.media.length > 1 ? (
                (() => {
                  const images = scene.media.filter((m) => m.type === "image");
                  const videos = scene.media.filter((m) => m.type === "video");
                  return (
                    <div className="prologue-album">
                      {images[0] && (
                        <GroupPhoto media={images[0]} isPreview={isPreview} />
                      )}
                      {images.length > 1 && (
                        <LeftMarqueeCarousel
                          items={images.slice(1)}
                          isPreview={isPreview}
                        />
                      )}
                      {videos.map((vid) => (
                        <VideoCard
                          key={vid.src}
                          media={vid}
                          isPreview={isPreview}
                          onOpenVideo={onOpenVideo}
                        />
                      ))}
                    </div>
                  );
                })()
              ) : (
                Array.isArray(scene.media) &&
                scene.media.length > 0 && (
                  <div className="prologue-album">
                    {scene.media.map((item) => (
                      <GroupPhoto key={item.src} media={item} isPreview={isPreview} />
                    ))}
                  </div>
                )
              )}

              {Array.isArray(scene.chatBubbles) && scene.chatBubbles.length > 0 && (
                <div className="chat-thread" aria-label="First conversation">
                  {scene.chatBubbles.map((bubble, bIdx) => (
                    <motion.div
                      key={bIdx}
                      className={`chat-group chat-group-${bubble.from}`}
                      initial={{ opacity: 0, x: bubble.from === "me" ? 14 : -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.55, delay: bIdx * 0.14, ease: EASE_OUT }}
                    >
                      {bubble.context && (
                        <span className="chat-context">{bubble.context}</span>
                      )}
                      <div className={`chat-bubble chat-${bubble.from}`}>
                        {bubble.text}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          className="prologue-lucky"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          {prologue.luckyLine}
        </motion.p>

        {/* Centered beat, alone on the screen per DESIGN.md */}
        <motion.div
          className="prologue-beat"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: EASE_OUT }}
        >
          <p className="prologue-final-line">{prologue.finalLine}</p>
          <p className="prologue-counter">
            {totalDays} days from my first move to the first day of 2027
          </p>
        </motion.div>
      </div>
    </section>
  );
}
