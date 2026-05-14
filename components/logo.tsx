import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = '', size = 32 }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Equalizer "P" mark */}
      <div
        className="relative flex items-end justify-center gap-[3px] rounded-lg bg-rose-500 p-1.5"
        style={{ width: size, height: size }}
      >
        <div className="w-[4px] rounded-full bg-white" style={{ height: '50%' }} />
        <div className="w-[4px] rounded-full bg-white" style={{ height: '85%' }} />
        <div className="w-[4px] rounded-full bg-white" style={{ height: '35%' }} />
      </div>
      <span className="text-xl font-bold tracking-tight">
        Pulse
      </span>
    </div>
  );
}
