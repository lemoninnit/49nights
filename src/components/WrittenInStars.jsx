import React from "react";
import { motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1];

const STARS = [
  { x: 32, y: 44, r: 3 },
  { x: 96, y: 58, r: 2.5 },
  { x: 162, y: 66, r: 3 },
  { x: 248, y: 48, r: 3.5 },
  { x: 288, y: 34, r: 3 },
  { x: 236, y: 108, r: 2.5 },
  { x: 174, y: 132, r: 3 },
  { x: 104, y: 112, r: 2.5 }
];

export default function WrittenInStars({ zodiac }) {
  if (!zodiac) return null;

  return (
    <section className="section-block sky-3" data-sky="3" aria-labelledby="zodiac-title">
      <div className="story-container">
        <div className="constellation-wrap" aria-hidden="true">
          <svg
            className="constellation-svg"
            viewBox="0 0 320 160"
            width="320"
            height="160"
          >
            {/* Simplified Capricornus constellation lines drawing once on scroll */}
            <motion.path
              d="M32 44 L96 58 L162 66 L248 48 L288 34 L236 108 L174 132 L104 112 L32 44"
              fill="none"
              stroke="#16203A"
              strokeWidth="1.2"
              strokeOpacity="0.65"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 1.8, ease: EASE_OUT }}
            />
            {STARS.map((star, idx) => (
              <motion.circle
                key={idx}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill="#16203A"
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.5, delay: 0.12 * idx, ease: EASE_OUT }}
              />
            ))}
          </svg>
        </div>

        <motion.h2
          id="zodiac-title"
          className="section-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          {zodiac.heading}
        </motion.h2>

        <ul className="zodiac-lines">
          {zodiac.lines.map((line, idx) => (
            <motion.li
              key={idx}
              className="story-text"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_OUT }}
            >
              {line}
            </motion.li>
          ))}
        </ul>

        <p className="zodiac-closing">{zodiac.closing}</p>
      </div>
    </section>
  );
}
