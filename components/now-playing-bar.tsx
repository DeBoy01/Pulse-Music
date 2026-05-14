'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Heart,
  ChevronUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type Song, NEW_RELEASES } from '@/lib/mock-data';

interface NowPlayingBarProps {
  activeSong: Song | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onSongChange: (song: Song) => void;
}

export function NowPlayingBar({
  activeSong,
  isPlaying,
  onPlayPause,
  onSongChange,
}: NowPlayingBarProps) {
  const [progress, setProgress] = useState(28);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Auto-advance progress
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.15));
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleSkipNext = useCallback(() => {
    if (!activeSong) return;
    const idx = NEW_RELEASES.findIndex((s) => s.id === activeSong.id);
    const next = NEW_RELEASES[(idx + 1) % NEW_RELEASES.length];
    onSongChange(next);
    setProgress(0);
  }, [activeSong, onSongChange]);

  const handleSkipPrev = useCallback(() => {
    if (!activeSong) return;
    const idx = NEW_RELEASES.findIndex((s) => s.id === activeSong.id);
    const prev = NEW_RELEASES[(idx - 1 + NEW_RELEASES.length) % NEW_RELEASES.length];
    onSongChange(prev);
    setProgress(0);
  }, [activeSong, onSongChange]);

  const progressStyle = {
    background: `linear-gradient(to right, #f43f5e ${progress}%, rgba(255,255,255,0.15) ${progress}%)`,
  };

  const volumeStyle = {
    background: `linear-gradient(to right, #3b82f6 ${isMuted ? 0 : volume}%, rgba(255,255,255,0.15) ${isMuted ? 0 : volume}%)`,
  };

  const isEmpty = !activeSong;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-white/5 bg-[#020617]/80 backdrop-blur-xl dark:bg-[#020617]/80 light-player"
    >
      {/* Progress bar (full width, sits at top of bar) */}
      <div className="relative h-[3px] w-full bg-white/10">
        <div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-rose-500 to-rose-400 transition-all duration-100"
          style={{ width: `${isEmpty ? 0 : progress}%` }}
        />
      </div>

      {/* Main player content */}
      <div className="flex items-center gap-4 px-4 py-3 md:px-6 md:py-4">
        {/* Song Info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSong?.id ?? 'empty'}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="flex min-w-0 flex-1 items-center gap-3 md:w-64 md:flex-none"
          >
            {/* Album art */}
            <div className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg bg-slate-800 shadow-md md:h-12 md:w-12">
              {activeSong ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeSong.cover}
                  alt={activeSong.album}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <svg className="h-5 w-5 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
              )}
              {isPlaying && activeSong && (
                <div className="absolute inset-0 flex items-end justify-center gap-[2px] bg-black/30 pb-1.5">
                  <span className="w-[3px] rounded-full bg-white eq-bar-1" />
                  <span className="w-[3px] rounded-full bg-white eq-bar-2" />
                  <span className="w-[3px] rounded-full bg-white eq-bar-3" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className={`truncate text-sm font-semibold ${isEmpty ? 'text-slate-600' : 'text-slate-100'}`}>
                {activeSong?.title ?? 'Nothing playing'}
              </p>
              <p className="truncate text-xs text-slate-500">
                {activeSong?.artist ?? 'Select a song to start'}
              </p>
            </div>

            <button
              onClick={() => setLiked((l) => !l)}
              className="hidden flex-shrink-0 md:block"
            >
              <Heart
                className={`h-4 w-4 transition-all ${
                  liked ? 'fill-rose-500 text-rose-500 scale-110' : 'text-slate-600 hover:text-rose-400'
                }`}
              />
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Controls — desktop: center, mobile: right side */}
        <div className="flex flex-1 flex-col items-center gap-2">
          {/* Buttons */}
          <div className="flex items-center gap-1 md:gap-3">
            <button className="hidden p-1.5 text-slate-600 transition-colors hover:text-slate-300 md:block">
              <Shuffle className="h-4 w-4" />
            </button>
            <button
              onClick={handleSkipPrev}
              className="p-1.5 text-slate-400 transition-all hover:scale-110 hover:text-white disabled:opacity-40"
              disabled={isEmpty}
            >
              <SkipBack className="h-5 w-5 fill-current" />
            </button>
            <button
              onClick={onPlayPause}
              disabled={isEmpty}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 md:h-10 md:w-10"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>
            <button
              onClick={handleSkipNext}
              className="p-1.5 text-slate-400 transition-all hover:scale-110 hover:text-white disabled:opacity-40"
              disabled={isEmpty}
            >
              <SkipForward className="h-5 w-5 fill-current" />
            </button>
            <button className="hidden p-1.5 text-slate-600 transition-colors hover:text-slate-300 md:block">
              <Repeat className="h-4 w-4" />
            </button>
          </div>

          {/* Progress slider — hidden on mobile */}
          <div className="hidden w-full max-w-lg items-center gap-3 md:flex">
            <span className="w-8 text-right text-[11px] tabular-nums text-slate-600">
              {formatTime(progress)}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={isEmpty ? 0 : progress}
              onChange={(e) => !isEmpty && setProgress(Number(e.target.value))}
              className="range-slider flex-1"
              style={isEmpty ? { background: 'rgba(255,255,255,0.1)' } : progressStyle}
            />
            <span className="w-8 text-[11px] tabular-nums text-slate-600">
              {activeSong?.duration ?? '0:00'}
            </span>
          </div>
        </div>

        {/* Volume — desktop only */}
        <div className="hidden w-44 items-center gap-2 md:flex">
          <button onClick={() => setIsMuted((m) => !m)} className="flex-shrink-0 text-slate-500 hover:text-slate-300 transition-colors">
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              setIsMuted(false);
            }}
            className="range-slider flex-1"
            style={volumeStyle}
          />
        </div>

        {/* Mobile expand button */}
        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex-shrink-0 text-slate-600 transition-colors hover:text-slate-400 md:hidden"
        >
          <ChevronUp className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </motion.div>
  );
}

function formatTime(percent: number): string {
  const totalSeconds = Math.floor((percent / 100) * 210);
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
