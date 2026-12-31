import React, { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTENT } from "./data/content";
import BookCover from "./components/BookCover";
import Prologue from "./components/Prologue";
import ChapterOne from "./components/ChapterOne";
import ChaptersRest from "./components/ChaptersRest";
import HerShelf from "./components/HerShelf";
import WrittenInStars from "./components/WrittenInStars";
import AdmireAndSoundtrack from "./components/AdmireAndSoundtrack";
import LetterAndEpilogue from "./components/LetterAndEpilogue";
import MusicHeaderBar from "./components/MusicHeaderBar";
import VideoModal from "./components/VideoModal";

const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_IN = [0.4, 0, 1, 1];

const SKY_BG = {
  "1": "#16203A",
  "2": "#2F4470",
  "3": "#92A8D1",
  "4": "#F7CAC9",
  paper: "#F8EFEC",
  "5": "#F9DDB1"
};

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSky, setActiveSky] = useState("1");
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  const [isPreview] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "0") return false;
    return params.get("preview") === "1" || import.meta.env.DEV;
  });

  const [bypassLock] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
    return params.get("preview") === "1" || path === "/admin";
  });

  const audioRef = useRef(null);
  const trackIndexRef = useRef(0);
  const wasPlayingBeforeVideoRef = useRef(false);

  const songs = Array.isArray(CONTENT.songs) ? CONTENT.songs : [];

  const playTrack = useCallback(
    (index) => {
      const audio = audioRef.current;
      if (!audio || !songs[index]?.src) return;
      trackIndexRef.current = index;
      setCurrentTrack(index);
      audio.src = songs[index].src;
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => setIsPlaying(false));
      }
    },
    [songs]
  );

  const handleOpenBook = useCallback(
    (withMusic) => {
      if (withMusic && audioRef.current && songs.length > 0) {
        if (!audioRef.current.getAttribute("src")) {
          audioRef.current.src = songs[trackIndexRef.current].src;
        }
        const p = audioRef.current.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => setIsPlaying(false));
        }
      }
      setActiveSky("1");
      setIsOpen(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [songs]
  );

  const handleCloseBook = useCallback(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || songs.length === 0) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (!audio.getAttribute("src")) {
      audio.src = songs[trackIndexRef.current].src;
    }
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => setIsPlaying(false));
    }
  }, [songs]);

  const handleSelectTrack = useCallback(
    (index) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (trackIndexRef.current === index && !audio.paused) {
        audio.pause();
        return;
      }

      playTrack(index);
    },
    [playTrack]
  );

  const handleNextTrack = useCallback(() => {
    if (songs.length === 0) return;
    const next = (trackIndexRef.current + 1) % songs.length;
    playTrack(next);
  }, [songs.length, playTrack]);

  const handlePrevTrack = useCallback(() => {
    if (songs.length === 0) return;
    const prev = (trackIndexRef.current - 1 + songs.length) % songs.length;
    playTrack(prev);
  }, [songs.length, playTrack]);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  const handleOpenVideo = useCallback((videoMedia) => {
    const audio = audioRef.current;
    if (audio) {
      wasPlayingBeforeVideoRef.current = !audio.paused;
      if (!audio.paused) {
        audio.pause();
      }
    }
    setActiveVideo(videoMedia);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setActiveVideo(null);
    const audio = audioRef.current;
    if (audio && wasPlayingBeforeVideoRef.current) {
      wasPlayingBeforeVideoRef.current = false;
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    }
  }, []);

  /* Audio lifecycle — keeps playing continuously across tabs and apps */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const onError = () => {
      setIsPlaying(false);
      if (trackIndexRef.current + 1 < songs.length) {
        playTrack(trackIndexRef.current + 1);
      }
    };

    const onEnded = () => {
      if (songs.length === 0) return;
      const next = (trackIndexRef.current + 1) % songs.length;
      playTrack(next);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
    };
  }, [songs, playTrack]);

  /* Media Session API for lock-screen / background playback controls on mobile */
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const song = songs[currentTrack];
    if (song && typeof MediaMetadata !== "undefined") {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.title,
        artist: song.artist,
        album: CONTENT.bookTitle,
        artwork: [
          {
            src: "/assets/images/cover-peony.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      });
    }
    try {
      navigator.mediaSession.setActionHandler("play", () => handleToggleMusic());
      navigator.mediaSession.setActionHandler("pause", () => handleToggleMusic());
      navigator.mediaSession.setActionHandler("previoustrack", () => handlePrevTrack());
      navigator.mediaSession.setActionHandler("nexttrack", () => handleNextTrack());
    } catch {
      /* Ignore unsupported action handlers */
    }
  }, [songs, currentTrack, handleToggleMusic, handlePrevTrack, handleNextTrack]);

  /* Responsive sky tracking for sticky music bar contrast */
  useEffect(() => {
    if (!isOpen) return;

    const sections = Array.from(document.querySelectorAll("[data-sky]"));
    if (sections.length === 0) return;

    const updateActiveSky = () => {
      const probeY = 72;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const sky = el.getAttribute("data-sky");
          if (sky && SKY_BG[sky]) {
            setActiveSky(sky);
          }
          return;
        }
      }
    };

    updateActiveSky();
    window.addEventListener("scroll", updateActiveSky, { passive: true });
    window.addEventListener("resize", updateActiveSky, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSky);
      window.removeEventListener("resize", updateActiveSky);
    };
  }, [isOpen]);

  const shellBg = isOpen ? SKY_BG[activeSky] || "#16203A" : "#D98C9A";
  const isLightSky =
    activeSky === "3" || activeSky === "4" || activeSky === "paper" || activeSky === "5";

  return (
    <div
      className={`app-shell ${isOpen ? "state-reading" : "state-cover"}`}
      style={{ backgroundColor: shellBg }}
    >
      <audio ref={audioRef} preload="none" />

      {/* Fixed UI rendered outside motion.main so position: fixed stays truly sticky */}
      {isOpen && (
        <MusicHeaderBar
          song={songs[currentTrack]}
          isPlaying={isPlaying}
          isMuted={isMuted}
          progress={progress}
          isLightSky={isLightSky}
          onPrev={handlePrevTrack}
          onTogglePlay={handleToggleMusic}
          onNext={handleNextTrack}
          onToggleMute={handleToggleMute}
        />
      )}

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <BookCover
            key="book-cover"
            content={CONTENT}
            isPreview={isPreview}
            bypassLock={bypassLock}
            onOpen={handleOpenBook}
          />
        ) : (
          <motion.main
            key="book-story"
            className="book-story"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <div className="story-topbar">
              <motion.button
                type="button"
                className="btn-back"
                onClick={handleCloseBook}
                whileHover={{ x: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: EASE_IN }}
              >
                ← Cover
              </motion.button>
            </div>

            <Prologue
              content={CONTENT}
              isPreview={isPreview}
              onOpenVideo={handleOpenVideo}
            />

            <ChapterOne chapter={CONTENT.chapters[0]} isPreview={isPreview} />

            <ChaptersRest
              chapters={CONTENT.chapters}
              isPreview={isPreview}
              onOpenVideo={handleOpenVideo}
            />

            <HerShelf shelf={CONTENT.shelf} isPreview={isPreview} />

            <WrittenInStars zodiac={CONTENT.zodiac} />

            <AdmireAndSoundtrack
              admire={CONTENT.admire}
              songs={CONTENT.songs}
              isPreview={isPreview}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              onSelectTrack={handleSelectTrack}
            />

            <LetterAndEpilogue
              content={CONTENT}
              isPreview={isPreview}
              onReturnToCover={handleCloseBook}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeVideo && (
          <VideoModal video={activeVideo} onClose={handleCloseVideo} />
        )}
      </AnimatePresence>
    </div>
  );
}
