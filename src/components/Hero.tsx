import React from 'react';
import { Download, ArrowRight, BookOpen } from 'lucide-react';

interface HeroProps {
  portalUrl?: string;
}

export const Hero: React.FC<HeroProps> = ({ portalUrl = 'https://portal.mohpa.net' }) => {
  return (
    <section
      aria-label="Medal of Honor: Pacific Assault Multiplayer Revival"
      className="relative overflow-hidden bg-[#071921] text-[#fbf6ea] border-b border-sand-300/70"
    >
      {/* Bespoke Guadalcanal Dusk Pacific Theater Plate */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src="/assets/pacific-hero.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-right lg:object-[72%_center] opacity-90"
        />
        {/* Seamless dark ocean-trench atmospheric scrim for high-contrast left copy and bottom merge */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #071921 0%, rgba(7,25,33,0.96) 34%, rgba(7,25,33,0.68) 54%, rgba(7,25,33,0.12) 78%, rgba(7,25,33,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,25,33,0) 0%, rgba(7,25,33,0.85) 75%, #071921 100%)',
          }}
        />
      </div>

      {/* Subtle Nautical Coordinate Margin Scale (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center justify-between absolute right-6 top-10 bottom-10 pointer-events-none select-none text-[#9ec0c7]/45 font-mono text-[10px] tracking-widest"
      >
        <div className="w-2.5 h-px bg-[#f0c472]/40" />
        <div className="w-px flex-1 bg-gradient-to-b from-[#f0c472]/35 via-[#9ec0c7]/20 to-[#f0c472]/35 my-2 relative flex items-center justify-center">
          <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap bg-[#071921]/75 px-1 py-2 text-[#f0c472]/65">
            9° 39&apos; S, 160° 09&apos; E
          </span>
        </div>
        <div className="w-2.5 h-px bg-[#f0c472]/40" />
      </div>

      {/* Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="max-w-2xl space-y-6 pacific-hero-enter">
          <h1 className="font-display font-bold uppercase tracking-tight text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] text-[#fbf6ea]">
            Pacific multiplayer is live again
          </h1>

          <p className="text-base sm:text-lg text-[#b7d2d7] leading-relaxed max-w-xl">
            <strong className="text-[#fbf6ea] font-semibold">mohPA</strong> restores native in-game
            login, Theater server browsing, and community multiplayer for{' '}
            <em>Medal of Honor: Pacific Assault</em> (2004). Start with a stock v1.2 installation,
            apply the community patch, and sign in with your mohPA account.
          </p>

          {/* Direct Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href="/downloads/mohPA-Client-Patch.zip"
              download="mohPA-Client-Patch.zip"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#b52e3a] hover:bg-[#cc3845] active:bg-[#8f222c] text-[#fbf6ea] font-semibold text-sm sm:text-base transition-colors border border-[#d64e5a]/40 shadow-[0_6px_20px_rgba(181,46,58,0.35)]"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Client Patch</span>
              <span className="text-[11px] font-mono bg-[#7f1d26] text-[#fbf6ea]/90 px-2 py-0.5 rounded">
                ZIP
              </span>
            </a>

            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0d232e]/90 hover:bg-[#153341] border border-[#f0c472]/65 hover:border-[#f0c472] text-[#f7dba2] font-semibold text-sm sm:text-base transition-colors"
            >
              <span>Enlist on Player Portal</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Protocol & Prerequisite Telemetry Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs font-mono text-[#9ec0c7] border-t border-[#1f4556]/75 max-w-xl">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#4ad295]" />
              <span>
                FESL <strong className="text-[#f0c472] font-semibold">18020</strong>
              </span>
            </span>
            <span aria-hidden="true" className="text-[#2f5f73] hidden sm:inline">·</span>
            <span>
              THEATER <strong className="text-[#f0c472] font-semibold">18275</strong>
            </span>
            <span aria-hidden="true" className="text-[#2f5f73] hidden sm:inline">·</span>
            <span>STOCK v1.2 REQUIRED</span>
            <span aria-hidden="true" className="text-[#2f5f73] hidden sm:inline">·</span>
            <a
              href={`${portalUrl}/setup`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#f7dba2] hover:text-[#fbf6ea] underline"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Setup Guide</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
