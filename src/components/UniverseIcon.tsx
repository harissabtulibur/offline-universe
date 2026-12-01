import React from 'react';

interface UniverseIconProps {
  size?: number;
  className?: string;
}

export const UniverseIcon: React.FC<UniverseIconProps> = ({ size = 40, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    width={size}
    height={size}
    className={className}
    role="img"
    aria-label="Offline Universe Logo"
  >
    <defs>
      <radialGradient id="webOuBg" cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#132247" />
        <stop offset="55%" stopColor="#091229" />
        <stop offset="100%" stopColor="#050914" />
      </radialGradient>
      <linearGradient id="webOuOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22D3EE" />
        <stop offset="55%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#6366F1" />
      </linearGradient>
      <linearGradient id="webOuPlanet" x1="20%" y1="15%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#22D3EE" />
        <stop offset="48%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#4F46E5" />
      </linearGradient>
    </defs>
    <rect width="512" height="512" rx="112" fill="url(#webOuBg)" />
    <circle cx="256" cy="256" r="176" fill="none" stroke="#1E3A5F" strokeWidth="4" strokeDasharray="10 14" opacity="0.65" />
    <ellipse cx="256" cy="256" rx="172" ry="68" transform="rotate(-28 256 256)" fill="none" stroke="url(#webOuOrbit)" strokeWidth="20" strokeLinecap="round" />
    <circle cx="256" cy="256" r="92" fill="url(#webOuPlanet)" />
    <path d="M214 236 L256 204 L298 236 L282 288 L230 288 Z" fill="none" stroke="#061024" strokeWidth="8" strokeLinejoin="round" opacity="0.4" />
    <path d="M214 236 L256 256 L298 236 M256 256 L256 204 M256 256 L230 288 M256 256 L282 288" fill="none" stroke="#E0F2FE" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
    <circle cx="256" cy="256" r="14" fill="#ECFEFF" />
    <path d="M 106 336 A 172 68 -28 0 0 406 176" fill="none" stroke="#67E8F9" strokeWidth="20" strokeLinecap="round" />
    <circle cx="118" cy="328" r="18" fill="#060B18" stroke="#22D3EE" strokeWidth="8" />
    <circle cx="394" cy="184" r="18" fill="#060B18" stroke="#818CF8" strokeWidth="8" />
    <circle cx="256" cy="80" r="14" fill="#060B18" stroke="#2DD4BF" strokeWidth="7" />
  </svg>
);

export const LauncherIconPreviewGrid: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="rounded-xl border border-slate-300 bg-[#EEF2F7] p-5 flex items-center gap-4">
      <div className="shrink-0">
        <UniverseIcon size={72} />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">Light Wallpaper Launcher Preview</p>
        <p className="text-xs text-slate-600 mt-1">Adaptive Squircle · ic_launcher.xml · mipmap-anydpi-v26</p>
        <p className="text-xs text-slate-500 mt-0.5">Label: Offline Universe</p>
      </div>
    </div>

    <div className="rounded-xl border border-[#1E2E4E] bg-[#040812] p-5 flex items-center gap-4">
      <div className="shrink-0">
        <UniverseIcon size={72} />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-100">Dark Wallpaper Launcher Preview</p>
        <p className="text-xs text-slate-400 mt-1">Adaptive + Monochrome Themed Icon (Android 13+)</p>
        <p className="text-xs text-cyan-400 mt-0.5">design/offline_universe_icon.svg</p>
      </div>
    </div>
  </div>
);
