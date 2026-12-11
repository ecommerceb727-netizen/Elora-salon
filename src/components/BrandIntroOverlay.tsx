import {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {SALON_IMAGES} from '../data/salonData';
import {EloraLogoSvg} from './EloraLogoSvg';

const INTRO_SESSION_KEY = 'elora_intro_seen_v1';

export function triggerBrandIntroReplay() {
  window.dispatchEvent(new CustomEvent('elora-replay-intro'));
}

export function BrandIntroOverlay() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return false;
      if (window.location.pathname !== '/') return false;
      return !sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [videoFallback, setVideoFallback] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    const handleReplay = () => {
      setVideoFallback(false);
      setVisible(true);
    };
    window.addEventListener('elora-replay-intro', handleReplay);
    return () => window.removeEventListener('elora-replay-intro', handleReplay);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKey);

    // Safety ceiling so the intro always transitions gracefully into the homepage (~6.4s)
    const maxTimer = window.setTimeout(() => {
      dismiss();
    }, 6400);

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(maxTimer);
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (!visible || videoFallback) return;
    const vid = videoRef.current;
    if (!vid) return;

    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setVideoFallback(true);
      });
    }
  }, [visible, videoFallback]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="elora-brand-intro"
          initial={{opacity: 1}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-[100] bg-[#E8DDD0] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Élora Beauty Lounge Introductory Brand Film"
        >
          {!videoFallback ? (
            <div className="relative w-full h-full flex items-center justify-center bg-[#E8DDD0]">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                poster={SALON_IMAGES.introCurtains}
                onEnded={dismiss}
                onError={() => setVideoFallback(true)}
                className="w-full h-full object-cover"
              >
                <source src="/elora-intro.mp4" type="video/mp4" />
              </video>
            </div>
          ) : (
            /* Animated Vector + Champagne Curtain Fallback when Video Playback Is Unavailable */
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#E8DDD0]">
              <motion.img
                src={SALON_IMAGES.introCurtains}
                alt="Élora Beauty Lounge champagne silk curtains"
                referrerPolicy="no-referrer"
                initial={{scale: 1.05, opacity: 0.55}}
                animate={{scale: 1, opacity: 1}}
                transition={{duration: 3.5, ease: 'easeOut'}}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#29221F]/35" />

              {/* Left & Right Champagne Curtains Parting */}
              <motion.div
                initial={{x: '0%'}}
                animate={{x: '-100%'}}
                transition={{duration: 2.1, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#E8DDD0] via-[#DFD1C0] to-[#D4C2AE] z-10"
              />
              <motion.div
                initial={{x: '0%'}}
                animate={{x: '100%'}}
                transition={{duration: 2.1, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#E8DDD0] via-[#DFD1C0] to-[#D4C2AE] z-10"
              />

              {/* Subtle Golden Bokeh Orbs */}
              <motion.div
                initial={{opacity: 0, y: 16}}
                animate={{opacity: [0, 0.65, 0.45], y: -24}}
                transition={{duration: 5.0, ease: 'easeOut'}}
                className="absolute inset-0 pointer-events-none z-10"
              >
                <div className="absolute left-[22%] top-[34%] w-5 h-5 rounded-full bg-[#B69A70]/35 blur-sm" />
                <div className="absolute right-[24%] top-[28%] w-7 h-7 rounded-full bg-[#F8F5F0]/40 blur-md" />
                <div className="absolute left-[38%] bottom-[26%] w-4 h-4 rounded-full bg-[#B69A70]/40 blur-xs" />
                <div className="absolute right-[34%] bottom-[30%] w-6 h-6 rounded-full bg-[#F8F5F0]/30 blur-sm" />
              </motion.div>

              {/* Feminine Editorial Silhouette */}
              <motion.svg
                viewBox="0 0 240 300"
                initial={{opacity: 0, scale: 0.96}}
                animate={{opacity: 0.26, scale: 1}}
                transition={{duration: 1.8, delay: 1.1}}
                className="absolute w-64 sm:w-80 h-auto z-10 pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M72 285 C78 232 90 198 82 174 C72 164 68 152 75 140 C70 132 69 124 75 117 C72 108 77 97 82 88 C74 58 88 24 120 18 C148 12 172 28 178 52 C186 58 194 72 187 90 C180 107 166 116 158 126 C152 150 150 176 158 202 C169 234 179 262 184 285 Z"
                  fill="#29221F"
                />
              </motion.svg>

              {/* Glowing Logo & Tagline */}
              <motion.div
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 1.4, delay: 2.0, ease: [0.16, 1, 0.3, 1]}}
                className="relative z-20 px-6 max-w-xl w-full drop-shadow-[0_0_28px_rgba(182,154,112,0.45)]"
              >
                <EloraLogoSvg variant="light" showTagline />
              </motion.div>
            </div>
          )}

          {/* Skip Intro Control */}
          <button
            type="button"
            onClick={dismiss}
            className="fixed bottom-7 right-7 z-30 px-5 py-2.5 bg-[#29221F]/80 hover:bg-[#29221F] text-[#F8F5F0] border border-[#E8DDD0]/40 text-xs uppercase tracking-[0.2em] backdrop-blur-sm transition-colors"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
