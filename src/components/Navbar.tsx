import React, { useState } from 'react';
import { Menu, X, ExternalLink, Github } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  portalUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ portalUrl = 'https://portal.mohpa.net' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-300/80 bg-sand-100/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <a href="#top" className="flex items-center gap-3 shrink-0 group">
          <div className="w-9 h-9 rounded-full bg-[#071921] border border-brass-400/70 flex items-center justify-center p-1 group-hover:border-brass-300 transition-colors">
            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
              <circle cx="16" cy="16" r="12" stroke="#f0c472" strokeWidth="1.25" strokeOpacity="0.65" />
              <path d="M16 4.5L18.4 13.6L27.5 16L18.4 18.4L16 27.5L13.6 18.4L4.5 16L13.6 13.6L16 4.5Z" fill="#f0c472" />
              <circle cx="16" cy="16" r="2.2" fill="#b52e3a" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg tracking-tight text-ink block">
              mohPA
            </span>
            <span className="font-mono text-[10px] text-ink-faint hidden sm:block tracking-widest uppercase">
              Pacific Assault Revival
            </span>
          </div>
        </a>

        {/* Desktop Single-Row Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted whitespace-nowrap">
          <a href="#servers" className="hover:text-ink transition-colors">
            Live Servers
          </a>
          <a href="#deployment" className="hover:text-ink transition-colors">
            How to Connect
          </a>
          <a href="#features" className="hover:text-ink transition-colors">
            Features
          </a>
          <a href="#story" className="hover:text-ink transition-colors">
            The Revival
          </a>
          <a href="#faq" className="hover:text-ink transition-colors">
            FAQ
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />

          <a
            href="https://github.com/Appelpitje/mohPA-website"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-ink-muted hover:text-ink hover:bg-sand-200 transition-colors"
            aria-label="Website source on GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-sand-50 hover:bg-sand-200 text-brass-500 dark:text-brass-300 border border-brass-500/60 dark:border-brass-400/60 hover:border-brass-400 text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <span>Player Portal</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Mobile trigger */}
        <div className="flex md:hidden items-center gap-1.5">
          <ThemeToggle />
          <a
            href={portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-sand-50 border border-brass-500/60 dark:border-brass-400/60 text-brass-500 dark:text-brass-300 text-xs font-semibold whitespace-nowrap"
          >
            <span>Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-ink-muted hover:text-ink hover:bg-sand-200 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileMenuOpen}
        className="md:hidden border-t border-sand-300 bg-sand-50 px-4 py-4 space-y-2"
      >
        <div className="flex flex-col space-y-1 text-sm font-medium">
          <a href="#servers" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-md hover:bg-sand-200 text-ink">
            Live Servers
          </a>
          <a href="#deployment" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-md hover:bg-sand-200 text-ink">
            How to Connect
          </a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-md hover:bg-sand-200 text-ink">
            Features
          </a>
          <a href="#story" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-md hover:bg-sand-200 text-ink">
            The Revival
          </a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-md hover:bg-sand-200 text-ink">
            FAQ
          </a>
          <a
            href="https://github.com/Appelpitje/mohPA-website"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-md hover:bg-sand-200 text-ink-muted inline-flex items-center gap-2"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Source</span>
          </a>
          <div className="pt-2 mt-2 border-t border-sand-200 flex items-center justify-between px-3">
            <span className="text-xs font-mono uppercase tracking-wider text-ink-faint">Appearance</span>
            <ThemeToggle showLabel={true} />
          </div>
        </div>
      </nav>
    </header>
  );
};
