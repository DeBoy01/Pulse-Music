'use client';

import { useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/sidebar';
import { MobileNav } from '@/components/mobile-nav';
import { HeroSection } from '@/components/hero-section';
import { MusicGrid } from '@/components/music-grid';
import { NowPlayingBar } from '@/components/now-playing-bar';
import { Logo } from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { type Song, NEW_RELEASES, TRENDING_SONGS } from '@/lib/mock-data';

export default function Home() {
  const [activeSong, setActiveSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  function handlePlay(song: Song) {
    if (activeSong?.id === song.id) {
      setIsPlaying((p) => !p);
    } else {
      setActiveSong(song);
      setIsPlaying(true);
    }
  }

  function handlePlayPause() {
    if (activeSong) setIsPlaying((p) => !p);
  }

  function handleSongChange(song: Song) {
    setActiveSong(song);
    setIsPlaying(true);
  }

  const featuredSong = NEW_RELEASES[0];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 dark:bg-[#020617] dark:text-slate-100 light-bg light-text">
      {/* Sidebar */}
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      {/* Main content */}
      <main className="flex min-h-screen flex-col md:ml-64">
        {/* Top header */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl px-4 py-3 md:px-8 dark:bg-[#020617]/80 light-header">
          {/* Logo (mobile only) */}
          <div className="md:hidden">
            <Logo size={28} />
          </div>

          {/* Search */}
          <div className="relative hidden max-w-sm flex-1 md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search songs, artists, albums…"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-4 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-rose-500/50 focus:bg-white/8 focus:ring-2 focus:ring-rose-500/20 dark:text-slate-200 dark:placeholder-slate-600"
            />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-all hover:bg-white/10 hover:text-slate-200">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
            <div className="md:hidden">
              <ThemeToggle />
            </div>
            {/* Avatar */}
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-500 to-blue-500 ring-2 ring-white/10" />
          </div>
        </header>

        {/* Page body */}
        <div className="flex-1 overflow-y-auto px-4 pb-44 pt-6 md:px-8 md:pb-28">
          {/* Welcome text */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <h2 className="text-2xl font-bold text-slate-100 dark:text-slate-100 md:text-3xl">
              Good evening
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Discover today&apos;s top sounds
            </p>
          </motion.div>

          {/* Hero */}
          <div className="mb-10">
            <HeroSection onPlay={handlePlay} featuredSong={featuredSong} />
          </div>

          {/* Trending / Quick picks */}
          <div className="mb-10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-100 dark:text-slate-100">Trending Now</h2>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {TRENDING_SONGS.map((song, i) => (
                <motion.button
                  key={song.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  onClick={() => handlePlay(song)}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                    activeSong?.id === song.id
                      ? 'bg-rose-500/10 ring-1 ring-rose-500/30'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <span className="w-5 flex-shrink-0 text-center text-sm font-bold tabular-nums text-slate-600 group-hover:text-slate-400">
                    {i + 1}
                  </span>
                  <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={song.cover} alt={song.album} className="h-full w-full object-cover" />
                    {activeSong?.id === song.id && isPlaying && (
                      <div className="absolute inset-0 flex items-end justify-center gap-[2px] bg-black/40 pb-1">
                        <span className="w-[3px] rounded-full bg-white eq-bar-1" />
                        <span className="w-[3px] rounded-full bg-white eq-bar-2" />
                        <span className="w-[3px] rounded-full bg-white eq-bar-3" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-sm font-semibold ${activeSong?.id === song.id ? 'text-rose-400' : 'text-slate-200'}`}>
                      {song.title}
                    </p>
                    <p className="truncate text-xs text-slate-500">{song.artist}</p>
                  </div>
                  <div className="flex flex-shrink-0 flex-col items-end gap-1">
                    <span className="text-xs tabular-nums text-slate-600">{song.duration}</span>
                    <span className="text-[10px] text-slate-700">{song.plays}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* New Releases Grid */}
          <MusicGrid
            activeSong={activeSong}
            isPlaying={isPlaying}
            onPlay={handlePlay}
          />

          {/* Recently Played section */}
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-100 dark:text-slate-100">
                Artist Spotlight
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {[
                { name: 'Luna Vega', cover: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=300' },
                { name: 'Caden Ross', cover: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300' },
                { name: 'Sable Echo', cover: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=300' },
                { name: 'Nova Flux', cover: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=300' },
                { name: 'Remy Laine', cover: 'https://images.pexels.com/photos/953457/pexels-photo-953457.jpeg?auto=compress&cs=tinysrgb&w=300' },
                { name: 'Zero Beat', cover: 'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=300' },
              ].map((artist, i) => (
                <motion.div
                  key={artist.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group flex cursor-pointer flex-col items-center gap-2 text-center"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full aspect-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={artist.cover}
                      alt={artist.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 rounded-full ring-2 ring-white/10 group-hover:ring-rose-500/50 transition-all duration-300" />
                  </div>
                  <span className="text-xs font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
                    {artist.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile bottom nav (above player bar) */}
      <MobileNav activeNav={activeNav} onNavChange={setActiveNav} />

      {/* Now Playing Bar */}
      <NowPlayingBar
        activeSong={activeSong}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onSongChange={handleSongChange}
      />
    </div>
  );
}
