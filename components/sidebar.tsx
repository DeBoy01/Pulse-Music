'use client';

import { Chrome as Home, Compass, BookOpen, Heart, TrendingUp, Settings } from 'lucide-react';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: Compass, label: 'Discover', id: 'discover' },
  { icon: BookOpen, label: 'Library', id: 'library' },
  { icon: Heart, label: 'Liked Songs', id: 'liked' },
  { icon: TrendingUp, label: 'Charts', id: 'charts' },
];

interface SidebarProps {
  activeNav: string;
  onNavChange: (id: string) => void;
}

export function Sidebar({ activeNav, onNavChange }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col border-r border-white/5 bg-black/20 backdrop-blur-xl md:flex dark:bg-black/20 dark:border-white/5 light-sidebar"
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-6">
        <Logo />
        <ThemeToggle />
      </div>

      {/* Navigation */}
      <nav className="mt-2 flex-1 px-3">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Menu
        </p>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavChange(item.id)}
                  className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-rose-500/15 text-rose-400 dark:bg-rose-500/15 dark:text-rose-400'
                      : 'text-slate-500 hover:bg-white/5 hover:text-slate-100 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-xl bg-rose-500/15"
                    />
                  )}
                  <item.icon
                    className={`relative h-4 w-4 flex-shrink-0 transition-colors ${
                      isActive ? 'text-rose-400' : 'text-slate-500 group-hover:text-slate-300'
                    }`}
                  />
                  <span className="relative">{item.label}</span>
                  {isActive && (
                    <span className="relative ml-auto h-1.5 w-1.5 rounded-full bg-rose-400" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Playlists */}
        <p className="mb-3 mt-8 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Your Playlists
        </p>
        <ul className="space-y-1">
          {['Chill Vibes', 'Late Night Drive', 'Workout Mix', 'Focus Mode'].map((name) => (
            <li key={name}>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-500 transition-all hover:bg-white/5 hover:text-slate-300 dark:text-slate-500 dark:hover:text-slate-300">
                <span className="h-7 w-7 flex-shrink-0 rounded-md bg-gradient-to-br from-slate-700 to-slate-800 text-xs" />
                <span className="truncate">{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-white/5 px-5 py-4">
        <button className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-sm text-slate-500 transition-all hover:text-slate-300">
          <Settings className="h-4 w-4" />
          <span>Settings</span>
        </button>
      </div>
    </motion.aside>
  );
}
