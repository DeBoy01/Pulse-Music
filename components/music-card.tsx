'use client';

import { Play, Heart, MoveHorizontal as MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { type Song } from '@/lib/mock-data';

interface MusicCardProps {
  song: Song;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: (song: Song) => void;
  index: number;
}

export function MusicCard({ song, isActive, isPlaying, onPlay, index }: MusicCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative flex flex-col gap-3"
    >
      {/* Album Art */}
      <div
        className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl"
        onClick={() => onPlay(song)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={song.cover}
          alt={song.album}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500 shadow-lg shadow-rose-500/40 transition-all"
          >
            <Play className="h-5 w-5 fill-white text-white ml-0.5" />
          </motion.button>
        </div>

        {/* Active indicator */}
        {isActive && (
          <div className="absolute bottom-2 right-2 flex items-end gap-[2px] rounded-md bg-black/60 px-1.5 py-1 backdrop-blur-sm">
            <span className={`w-[3px] rounded-full bg-rose-400 ${isPlaying ? 'eq-bar-1' : 'h-[6px]'}`} style={{ height: isPlaying ? undefined : '6px' }} />
            <span className={`w-[3px] rounded-full bg-rose-400 ${isPlaying ? 'eq-bar-2' : 'h-[9px]'}`} style={{ height: isPlaying ? undefined : '9px' }} />
            <span className={`w-[3px] rounded-full bg-rose-400 ${isPlaying ? 'eq-bar-3' : 'h-[5px]'}`} style={{ height: isPlaying ? undefined : '5px' }} />
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="flex items-start justify-between gap-1">
        <div className="min-w-0 flex-1">
          <p
            className={`truncate text-sm font-semibold transition-colors ${
              isActive
                ? 'text-rose-400'
                : 'text-slate-100 dark:text-slate-100 group-hover:text-white'
            }`}
          >
            {song.title}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-500">
            {song.artist}
          </p>
        </div>
        <button className="mt-0.5 opacity-0 transition-opacity group-hover:opacity-100">
          <MoreHorizontal className="h-4 w-4 text-slate-500 hover:text-slate-300" />
        </button>
      </div>

      {/* Play count */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-slate-600 dark:text-slate-600">{song.plays} plays</span>
        <button className="opacity-0 transition-opacity group-hover:opacity-100">
          <Heart className="h-3.5 w-3.5 text-slate-500 hover:text-rose-400 transition-colors" />
        </button>
      </div>
    </motion.div>
  );
}
