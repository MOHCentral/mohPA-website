import React from 'react';
import { Gamepad2, Users, FolderArchive, Radio, Trophy, ShieldCheck } from 'lucide-react';

export const FeaturesGrid: React.FC = () => {
  const capabilities = [
    {
      icon: Gamepad2,
      title: 'In-Game Internet Server Browser',
      tag: 'Theater 18275',
      description:
        'Browse, filter, and join active mohPA rooms directly inside Medal of Honor: Pacific Assault’s native Multiplayer menu.',
    },
    {
      icon: Users,
      title: 'Persistent Soldier Personas',
      tag: 'FESL 18020',
      description:
        'Register a mohPA account on the player portal and enlist up to four soldier personas to use at the in-game login screen.',
    },
    {
      icon: FolderArchive,
      title: 'Stock v1.2 Community Patch',
      tag: 'Reversible ZIP',
      description:
        'Works alongside your existing stock v1.2 installation without virtual LAN drivers or third-party VPN tunnels.',
    },
    {
      icon: Radio,
      title: 'Community Dedicated Server Hosting',
      tag: 'Linux & Windows',
      description:
        'Run your own community room on the revival network with server-key registration and step-by-step hosting docs on the portal.',
    },
    {
      icon: Trophy,
      title: 'Leaderboards & Match History',
      tag: 'Player Portal',
      description:
        'Track scores, kills, victories, combat playtime, and live server occupancy directly on portal.mohpa.net.',
    },
    {
      icon: ShieldCheck,
      title: 'Open Community Preservation',
      tag: 'Open Source',
      description:
        'Master server, player portal, and website source code are published openly on GitHub for long-term MOHPA preservation.',
    },
  ];

  return (
    <section id="features" className="py-16 lg:py-24 bg-sand-100 border-b border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink">
            Restored Pacific Assault Multiplayer
          </h2>
          <div className="brass-rule" aria-hidden="true" />
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Every core multiplayer pillar of the 2004 PC release, wired cleanly to the community master server and web portal.
          </p>
        </div>

        {/* Clean 2-Column Editorial Index Grid (inspired by moh-db.com's category index) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 border-t border-sand-300/70">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="py-6 border-b border-sand-300/70 flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-md bg-sand-50 border border-sand-300 flex items-center justify-center text-brass-500 dark:text-brass-400 shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[11px] text-brass-500 dark:text-brass-400 shrink-0">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
