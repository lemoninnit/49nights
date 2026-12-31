import React, { useState } from "react";
import { motion } from "framer-motion";
import { hasPlaceholder } from "../data/content";
import PeonyBloom from "./PeonyBloom";
import MediaPlaceholder from "./MediaPlaceholder";

const EASE_OUT = [0.22, 1, 0.36, 1];

function Signature({ myName, isPreview }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  const showFallbackName = !hasPlaceholder(myName) || isPreview;

  return (
    <div className="letter-signature">
      {!missing && (
        <img
          src="/assets/images/signature.jpg"
          alt={hasPlaceholder(myName) ? "Signature" : myName}
          width="180"
          height="64"
          loading="lazy"
          decoding="async"
          className={`signature-img ${loaded ? "is-loaded" : ""}`}
          onLoad={() => setLoaded(true)}
          onError={() => setMissing(true)}
        />
      )}
      {missing && isPreview && (
        <div className="signature-placeholder is-missing-media">
          <MediaPlaceholder src="/assets/images/signature.jpg" label="Handwritten signature" />
        </div>
      )}
      {missing && !isPreview && showFallbackName && (
        <p className="signature-fallback">{myName}</p>
      )}
    </div>
  );
}

const SUNRISE_PETALS = [
  { x: -72, y: -26, r: -18, delay: 0.25 },
  { x: -38, y: -44, r: 14, delay: 0.4 },
  { x: 42, y: -42, r: -12, delay: 0.32 },
  { x: 76, y: -22, r: 22, delay: 0.48 },
  { x: 6, y: -54, r: 8, delay: 0.55 }
];

export default function LetterAndEpilogue({ content, isPreview, onReturnToCover }) {
  const { herName, myName, letter, epilogue, replyLink } = content;
  const herNameIsPlaceholder = hasPlaceholder(herName);
  const replyIsPlaceholder = hasPlaceholder(replyLink);

  const formatParagraph = (paragraph) => {
    if (!paragraph.includes("[HER NICKNAME]")) return paragraph;

    if (!herNameIsPlaceholder) {
      return paragraph.replace("[HER NICKNAME]", herName);
    }

    if (isPreview) {
      const parts = paragraph.split("[HER NICKNAME]");
      return (
        <>
          {parts[0]}
          <span className="preview-bracket">[HER NICKNAME]</span>
          {parts[1]}
        </>
      );
    }

    return paragraph.replace(" [HER NICKNAME]", "").replace("[HER NICKNAME]", "");
  };

  const greetingHeading = !herNameIsPlaceholder ? (
    <>Happy New Year, {herName}.</>
  ) : isPreview ? (
    <>
      Happy New Year, <span className="preview-bracket">{herName}</span>.
    </>
  ) : (
    <>Happy New Year.</>
  );

  return (
    <>
      {/* The Letter: plain cream paper, no border or decoration, full bloom peony */}
      <section className="section-block letter-paper" data-sky="paper" aria-label="The letter">
        <div className="story-container letter-container">
          <div className="letter-peony">
            <PeonyBloom stage={6} isPreview={isPreview} size="lg" />
          </div>

          <div className="letter-body">
            {letter.map((paragraph, idx) => (
              <p key={idx} className="letter-paragraph">
                {formatParagraph(paragraph)}
              </p>
            ))}
          </div>

          <Signature myName={myName} isPreview={isPreview} />
        </div>
      </section>

      {/* Epilogue: sunrise (centered per DESIGN.md) */}
      <section className="section-block sky-5 epilogue-section" data-sky="5" aria-labelledby="epilogue-title">
        <div className="story-container epilogue-container">
          {/* Subtle sunrise burst + a few gentle flat peony petals */}
          <div className="sunrise-stage" aria-hidden="true">
            <motion.svg
              className="sunrise-svg"
              viewBox="0 0 220 90"
              width="220"
              height="90"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            >
              <line x1="16" y1="74" x2="204" y2="74" stroke="#16203A" strokeWidth="1" strokeOpacity="0.35" />
              <motion.path
                d="M72 74 A38 38 0 0 1 148 74 Z"
                fill="#D98C9A"
                initial={{ scale: 0.65, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 1.05, ease: EASE_OUT }}
                style={{ transformOrigin: "110px 74px" }}
              />
              <motion.g
                stroke="#16203A"
                strokeWidth="1"
                strokeOpacity="0.45"
                initial={{ scale: 0.75, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 1.15, delay: 0.15, ease: EASE_OUT }}
                style={{ transformOrigin: "110px 74px" }}
              >
                <line x1="110" y1="14" x2="110" y2="28" />
                <line x1="72" y1="26" x2="82" y2="36" />
                <line x1="148" y1="26" x2="138" y2="36" />
                <line x1="48" y1="50" x2="62" y2="55" />
                <line x1="172" y1="50" x2="158" y2="55" />
              </motion.g>
              {/* A few subtle flat peony petals */}
              {SUNRISE_PETALS.map((petal, idx) => (
                <motion.path
                  key={idx}
                  d="M0,-6 C4,-3 4,3 0,6 C-4,3 -4,-3 0,-6 Z"
                  fill="#D98C9A"
                  initial={{ x: 110, y: 66, opacity: 0, rotate: 0, scale: 0.6 }}
                  whileInView={{
                    x: 110 + petal.x,
                    y: 66 + petal.y,
                    opacity: 0.85,
                    rotate: petal.r,
                    scale: 1
                  }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 1.2, delay: petal.delay, ease: EASE_OUT }}
                />
              ))}
            </motion.svg>
          </div>

          <motion.h2
            id="epilogue-title"
            className="epilogue-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
          >
            {greetingHeading}
          </motion.h2>

          <p className="epilogue-blank">{epilogue.blank}</p>
          <p className="epilogue-birthday">{epilogue.birthday}</p>

          <motion.a
            href={replyIsPlaceholder ? "#epilogue-title" : replyLink}
            target={replyIsPlaceholder ? undefined : "_blank"}
            rel={replyIsPlaceholder ? undefined : "noopener noreferrer"}
            className="btn-primary epilogue-cta"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            {epilogue.button}
          </motion.a>

          {isPreview && replyIsPlaceholder && (
            <p className="epilogue-link-hint">
              Set <span className="preview-bracket">replyLink</span> in src/data/content.js
            </p>
          )}

          <p className="epilogue-closing">{epilogue.closing}</p>

          {onReturnToCover && (
            <button
              type="button"
              className="btn-secondary epilogue-replay"
              onClick={onReturnToCover}
            >
              Back to the cover
            </button>
          )}
        </div>
      </section>
    </>
  );
}
