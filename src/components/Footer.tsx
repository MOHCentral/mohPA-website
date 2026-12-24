import React from 'react';
import { ExternalLink, Github, ArrowUp } from 'lucide-react';

const GITHUB_REPOS = [
  { href: 'https://github.com/Appelpitje/mohPA-frontend', label: 'Portal source' },
  { href: 'https://github.com/Appelpitje/mohPA-backend', label: 'Master server source' },
  { href: 'https://github.com/Appelpitje/mohPA-website', label: 'Website source' },
] as const;

interface FooterProps {
  portalUrl?: string;
}

export const Footer: React.FC<FooterProps> = ({ portalUrl = 'https://portal.mohpa.net' }) => {
  return (
    <footer className="bg-sand-50 py-14 text-ink-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-sand-300/70">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#071921] border border-brass-400/70 flex items-center justify-center p-1">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
                <circle cx="16" cy="16" r="12" stroke="#f0c472" strokeWidth="1.25" strokeOpacity="0.65" />
                <path d="M16 4.5L18.4 13.6L27.5 16L18.4 18.4L16 27.5L13.6 18.4L4.5 16L13.6 13.6L16 4.5Z" fill="#f0c472" />
                <circle cx="16" cy="16" r="2.2" fill="#b52e3a" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-base text-ink block leading-none">mohPA</span>
              <span className="font-mono text-[10px] text-ink-faint uppercase tracking-widest">
                Medal of Honor: Pacific Assault
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-signal-400" />
              <span>mohpa.net · FESL 18020 · Theater 18275</span>
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-sand-100 hover:bg-sand-200 border border-sand-300 text-ink font-mono text-[11px] transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3 text-brass-500 dark:text-brass-400" />
            </a>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-ink-muted leading-relaxed max-w-md text-sm">
              An independent, community-driven preservation initiative keeping Medal of Honor: Pacific Assault multiplayer accessible on modern systems.
            </p>
            <p className="font-mono text-[11px] text-ink-faint">
              Maintained by{' '}
              <a
                href="https://github.com/Appelpitje"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brass-500 dark:text-brass-300 underline hover:text-ink"
              >
                Appelpitje
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-mono font-semibold text-ink uppercase tracking-wider text-[11px]">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#servers" className="hover:text-ink transition-colors">Live Server Roster</a></li>
              <li><a href="#deployment" className="hover:text-ink transition-colors">Client Setup Guide</a></li>
              <li><a href="#features" className="hover:text-ink transition-colors">Multiplayer Features</a></li>
              <li><a href="#story" className="hover:text-ink transition-colors">The Revival</a></li>
              <li><a href="#faq" className="hover:text-ink transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-mono font-semibold text-ink uppercase tracking-wider text-[11px]">
              Portal &amp; Source Code
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brass-500 dark:text-brass-300 hover:text-ink font-medium transition-colors"
                >
                  <span>Player Management Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="/downloads/mohPA-Client-Patch.zip" download="mohPA-Client-Patch.zip" className="hover:text-ink transition-colors">
                  Client Patch Download (ZIP)
                </a>
              </li>
              <li>
                <a href={`${portalUrl}/setup?tab=dedicated`} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
                  Dedicated Server Hosting Guide
                </a>
              </li>
              {GITHUB_REPOS.map((repo) => (
                <li key={repo.href}>
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-ink-faint" />
                    <span>{repo.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="border-t border-sand-300/70 pt-6 text-[11px] text-ink-faint leading-relaxed">
          Medal of Honor: Pacific Assault is an Electronic Arts game. mohPA is an independent non-profit community preservation project, not affiliated with or endorsed by Electronic Arts.
        </div>
      </div>
    </footer>
  );
};
