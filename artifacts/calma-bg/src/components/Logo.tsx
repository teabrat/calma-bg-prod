import { FC } from 'react';

export const Logo: FC<{ className?: string }> = ({ className = "h-8" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <svg viewBox="0 0 100 100" className="h-full w-auto drop-shadow-[0_0_8px_rgba(0,201,177,0.5)]" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 90 C50 90 20 70 20 45 C20 20 50 10 50 10 C50 10 80 20 80 45 C80 70 50 90 50 90 Z" fill="url(#teal-grad)" opacity="0.9" />
      <path d="M50 90 C50 90 30 75 30 55 C30 35 50 20 50 20 C50 20 70 35 70 55 C70 75 50 90 50 90 Z" fill="url(#orange-grad)" opacity="0.9" />
      <path d="M50 90 C50 90 40 80 40 65 C40 50 50 30 50 30 C50 30 60 50 60 65 C60 80 50 90 50 90 Z" fill="url(#green-grad)" opacity="0.9" />
      <defs>
        <linearGradient id="teal-grad" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="1" stopColor="#0077FF" />
        </linearGradient>
        <linearGradient id="orange-grad" x1="30" y1="20" x2="70" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9D00" />
          <stop offset="1" stopColor="#FF3C00" />
        </linearGradient>
        <linearGradient id="green-grad" x1="40" y1="30" x2="60" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FF88" />
          <stop offset="1" stopColor="#00AA44" />
        </linearGradient>
      </defs>
    </svg>
    <span className="text-xl font-bold tracking-wider text-white">
      CALMA <span className="text-[#00c9b1]">BG</span>
    </span>
  </div>
);
