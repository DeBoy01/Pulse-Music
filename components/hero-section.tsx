'use client';

import { Play, Users, Disc3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { FEATURED_ARTIST, type Song } from '@/lib/mock-data';

interface HeroSectionProps {
  onPlay: (song: Song) => void;
  featuredSong: Song;
}

export function HeroSection({ onPlay, featuredSong }: HeroSectionProps) {
  return (
    <section className="relative min-h-[420px] overflow-hidden rounded-2xl md:min-h-[500px]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${FEATURED_ARTIST.heroImage})` }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />

      {/* Content */}
      <div className="relative flex h-full min-h-[420px] flex-col justify-end p-6 md:min-h-[500px] md:p-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-300 ring-1 ring-rose-500/30"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
          Featured Artist
        </motion.div>

        {/* Artist Name */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-2 text-4xl font-bold text-white md:text-6xl"
        >
          {FEATURED_ARTIST.name}
        </motion.h1>

        {/* Genre + Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-1 text-sm font-medium text-rose-400"
        >
          {FEATURED_ARTIST.genre}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mb-6 text-base text-slate-300"
        >
          {FEATURED_ARTIST.tagline} — <span className="font-semibold text-white">{FEATURED_ARTIST.newRelease}</span>
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-7 flex items-center gap-5 text-sm text-slate-400"
        >
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-blue-400" />
            <span className="font-semibold text-white">{FEATURED_ARTIST.followers}</span> followers
          </span>
          <span className="flex items-center gap-1.5">
            <Disc3 className="h-3.5 w-3.5 text-blue-400" />
            New release
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center gap-3"
        >
          <button
            onClick={() => onPlay(featuredSong)}
            className="group flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition-all duration-200 hover:bg-rose-400 hover:shadow-rose-500/40 hover:scale-105 active:scale-95"
          >
            <Play className="h-4 w-4 fill-white transition-transform group-hover:scale-110" />
            Listen Now
          </button>
          <button className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/10">
            View Profile
          </button>
        </motion.div>
      </div>
    </section>
  );
}
