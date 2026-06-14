'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, X } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);
  const [finishing, setFinishing] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const play = async () => {
      try {
        await video.play();
      } catch {
        setReady(true);
      }
    };

    play();
  }, []);

  function finish() {
    if (finishing) return;
    setFinishing(true);
    window.setTimeout(onComplete, 850);
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.paused) void video.play();
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-[#050608]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(24px)' }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setReady(true)}
        onEnded={finish}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(125,211,252,0.04),transparent_34rem),linear-gradient(180deg,rgba(5,6,8,0.18),rgba(5,6,8,0.8))]" />

      <AnimatePresence>
        {finishing && (
          <motion.div
            className="absolute inset-0 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.12, 0] }}
            transition={{ duration: 0.72, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="absolute left-1/2 top-8 w-[min(520px,calc(100%-32px))] -translate-x-1/2 rounded-full border border-white/10 bg-black/25 px-5 py-3 backdrop-blur-2xl"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">AI Portfolio Intro</p>
            <p className="text-sm font-semibold text-white">Mohammed Anfas</p>
          </div>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-200 to-violet-300"
              initial={{ width: '0%' }}
              animate={{ width: ready ? '100%' : '18%' }}
              transition={{ duration: ready ? 12 : 1.2, ease: 'linear' }}
            />
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={toggleMute}
          className="premium-button premium-button-secondary bg-black/30 backdrop-blur-2xl"
          aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          {muted ? 'Unmute' : 'Mute'}
        </button>

        <button
          type="button"
          onClick={finish}
          className="premium-button premium-button-secondary bg-black/30 backdrop-blur-2xl"
        >
          <X size={16} />
          Skip Intro
        </button>
      </div>
    </motion.div>
  );
}
