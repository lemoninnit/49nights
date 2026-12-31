import React from "react";

/**
 * Displays a clear template filename & folder guide whenever a local image or video
 * has not been placed yet (shown automatically in `npm run dev` or with `?preview=1`).
 */
export default function MediaPlaceholder({ src, label, kind = "Image" }) {
  const cleanSrc = (src || "").replace(/^\//, "");
  const fileName = cleanSrc.split("/").pop() || cleanSrc;
  const fullPath = `public/${cleanSrc}`;

  return (
    <div className="media-placeholder-card" role="note" aria-label={`Missing ${kind}: ${fileName}`}>
      <span className="mp-kind">{kind} placeholder</span>
      <code className="mp-filename">{fileName}</code>
      {label && <span className="mp-label">{label}</span>}
      <span className="mp-path">Place in: {fullPath}</span>
    </div>
  );
}
