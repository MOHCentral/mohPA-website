import React from 'react';
import { Cpu, Network, Radio } from 'lucide-react';

export const RevivalStory: React.FC = () => {
  return (
    <section id="story" className="py-16 lg:py-24 bg-sand-50 border-b border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink">
              Keeping the Pacific Front Online
            </h2>
            <div className="brass-rule" aria-hidden="true" />
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              When the original EA master servers shut down, Medal of Honor: Pacific Assault lost its built-in account login and internet server browser. <strong className="text-ink font-semibold">mohPA</strong> implements a community FESL and Theater replacement so stock v1.2 installations connect natively again.
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              You bring your own copy of the game updated to v1.2. mohPA handles authentication, soldier rosters, server listings, and optional stats—nothing official, no EA affiliation, built purely for players who still love the 2004 Pacific campaign.
            </p>
          </div>

          {/* Clean 3-Stage Architecture Pipeline */}
          <div className="lg:col-span-7 divide-y divide-sand-300/70 border-y border-sand-300/70">
            <div className="py-5 flex items-start gap-4">
              <div className="w-9 h-9 rounded-md bg-sand-100 border border-sand-300 flex items-center justify-center text-brass-500 dark:text-brass-400 shrink-0 mt-0.5">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-display text-base font-bold text-ink">
                    Stock Game Installation (v1.2)
                  </h3>
                  <span className="font-mono text-[11px] text-ink-faint">PREREQUISITE</span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Start with your existing retail, GOG, or EA copy updated to v1.2, then apply the community patch per the setup guide.
                </p>
              </div>
            </div>

            <div className="py-5 flex items-start gap-4">
              <div className="w-9 h-9 rounded-md bg-sand-100 border border-sand-300 flex items-center justify-center text-brass-500 dark:text-brass-400 shrink-0 mt-0.5">
                <Network className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-display text-base font-bold text-ink">
                    mohPA Account &amp; FESL Authentication
                  </h3>
                  <span className="font-mono text-[11px] text-brass-500 dark:text-brass-400">PORT 18020</span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Create your account and soldier personas on the portal, then sign in directly from the game’s Multiplayer menu.
                </p>
              </div>
            </div>

            <div className="py-5 flex items-start gap-4">
              <div className="w-9 h-9 rounded-md bg-sand-100 border border-sand-300 flex items-center justify-center text-brass-500 dark:text-brass-400 shrink-0 mt-0.5">
                <Radio className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-display text-base font-bold text-ink">
                    Theater Server Browser &amp; Community Hosts
                  </h3>
                  <span className="font-mono text-[11px] text-brass-500 dark:text-brass-400">PORT 18275</span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Discover active rooms inside the game or copy direct-connect addresses from the live web roster.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
