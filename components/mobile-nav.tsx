'use client';

import { Chrome as Home, Compass, BookOpen, Heart } from 'lucide-react';

const TABS = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: Compass, label: 'Discover', id: 'discover' },
  { icon: BookOpen, label: 'Library', id: 'library' },
  { icon: Heart, label: 'Liked', id: 'liked' },
];

interface MobileNavProps {
  activeNav: string;
  onNavChange: (id: string) => void;
}

export function MobileNav({ activeNav, onNavChange }: MobileNavProps) {
  return (
    <div className="fixed bottom-[72px] left-0 right-0 z-[90] flex border-t border-white/5 bg-[#020617]/90 backdrop-blur-xl md:hidden dark:bg-[#020617]/90">
      {TABS.map((tab) => {
        const isActive = activeNav === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavChange(tab.id)}
            className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs transition-colors ${
              isActive ? 'text-rose-400' : 'text-slate-500'
            }`}
          >
            <tab.icon className={`h-5 w-5 ${isActive ? 'text-rose-400' : ''}`} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
