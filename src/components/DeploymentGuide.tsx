import React from 'react';
import { Download, ExternalLink } from 'lucide-react';

interface DeploymentGuideProps {
  portalUrl?: string;
}

export const DeploymentGuide: React.FC<DeploymentGuideProps> = ({ portalUrl = 'https://portal.mohpa.net' }) => {
  const steps = [
    {
      num: '01',
      title: 'Prepare MOHPA v1.2',
      body: 'Start with a stock Medal of Honor: Pacific Assault installation updated to official version v1.2. The community patch is a separate download and does not include the game or the v1.2 update. Keep a backup of your original files.',
      meta: 'Requirement: Stock game v1.2',
    },
    {
      num: '02',
      title: 'Download & Follow the Setup Guide',
      body: 'Download the complete community client patch archive and check the current portal setup guide for installation and any required network configuration before modifying game or system files.',
      meta: 'Archive: mohPA-Client-Patch.zip',
      link: {
        href: `${portalUrl}/setup`,
        label: 'Read client setup guide',
      },
    },
    {
      num: '03',
      title: 'Create Account & Sign In',
      body: 'Register a mohPA account on the player portal and create up to four soldier personas. Fully restart the game after setup, open Multiplayer, sign in with your account, and open the internet server browser.',
      meta: 'Native in-game FESL & Theater',
      link: {
        href: portalUrl,
        label: 'Register on player portal',
      },
    },
  ];

  return (
    <section id="deployment" className="py-16 lg:py-24 bg-sand-50 border-b border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink">
              How to Set Up Pacific Assault Multiplayer
            </h2>
            <div className="brass-rule" aria-hidden="true" />
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Three steps from a stock v1.2 installation to live community servers—no third-party VPN software required.
            </p>
          </div>

          <a
            href={`${portalUrl}/setup`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-sand-100 hover:bg-sand-200 border border-sand-300 text-xs font-semibold text-ink transition-colors self-start md:self-auto"
          >
            <span>Full Setup Documentation</span>
            <ExternalLink className="w-3.5 h-3.5 text-brass-500 dark:text-brass-400" />
          </a>
        </div>

        {/* Ordered 3-Step Horizontal Flow (Numbered spine inspired by moh-db.com) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex flex-col justify-between pt-5 border-t border-sand-300"
            >
              <div className="space-y-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-2xl font-bold text-brass-500 dark:text-brass-400 tabular-data">
                    {step.num}
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {step.body}
                </p>
              </div>

              <div className="pt-5 mt-5 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-ink-faint">{step.meta}</span>
                {step.link && (
                  <a
                    href={step.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-brass-500 dark:text-brass-300 hover:text-ink underline"
                  >
                    <span>{step.link.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Download Callout Strip */}
        <div className="bg-sand-100 border border-sand-300 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-display text-xl font-bold text-ink">
                mohPA Community Client Patch
              </h3>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brass-50 dark:bg-brass-100 text-brass-600 dark:text-brass-300 border border-brass-200">
                mohPA-Client-Patch.zip
              </span>
            </div>
            <p className="text-sm text-ink-muted max-w-2xl leading-relaxed">
              Built for an existing Medal of Honor: Pacific Assault v1.2 installation. Follow the maintained portal setup guide before installing; this archive does not include the game or the official v1.2 update. Because the 2004 game client uses legacy SSL without CA verification, always use a unique password exclusively for mohPA.
            </p>
          </div>

          <a
            href="/downloads/mohPA-Client-Patch.zip"
            download="mohPA-Client-Patch.zip"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-stamp-500 hover:bg-stamp-600 active:bg-stamp-700 text-white font-semibold text-sm transition-colors shadow-stamp-action shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Client Patch</span>
          </a>
        </div>
      </div>
    </section>
  );
};
