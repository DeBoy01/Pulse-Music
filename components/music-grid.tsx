'use client';

import { ChevronRight } from 'lucide-react';
import { MusicCard } from './music-card';
import { NEW_RELEASES, type Song } from '@/lib/mock-data';

interface MusicGridProps {
  activeSong: Song | null;
  isPlaying: boolean;
  onPlay: (song: Song) => void;
}

export function MusicGrid({ activeSong, isPlaying, onPlay }: MusicGridProps) {
  return (
    <section>
      {/* Section header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100 dark:text-slate-100">New Releases</h2>
          <p className="mt-0.5 text-sm text-slate-500">Fresh tracks from artists you love</p>
        </div>
        <button className="flex items-center gap-1 text-sm font-medium text-rose-400 transition-colors hover:text-rose-300">
          See all
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* 5-column grid */}
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {NEW_RELEASES.map((song, index) => (
          <MusicCard
            key={song.id}
            song={song}
            isActive={activeSong?.id === song.id}
            isPlaying={isPlaying && activeSong?.id === song.id}
            onPlay={onPlay}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
