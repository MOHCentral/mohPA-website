import React, { useState, useEffect, useCallback } from 'react';
import { Server, Users, Signal, Copy, Check, RefreshCw, AlertCircle, ExternalLink } from 'lucide-react';
import { GameServer, ServerListResponse } from '../types/server';
import { formatMapName, formatGameMode, countryCodeToFlag } from '../utils/formatters';

interface ServerShowcaseProps {
  portalUrl?: string;
}

export const ServerShowcase: React.FC<ServerShowcaseProps> = ({ portalUrl = 'https://portal.mohpa.net' }) => {
  const [servers, setServers] = useState<GameServer[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [filterMode, setFilterMode] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const apiBase = import.meta.env.VITE_API_URL || 'https://backend.mohpa.net';

  const fetchServers = useCallback(async (manual: boolean = false) => {
    if (manual) setIsRefreshing(true);

    try {
      const response = await fetch(`${apiBase}/api/v1/servers?game_slug=mohpa&is_online=true`, {
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Master server responded with status: ${response.status}`);
      }

      const data: ServerListResponse = await response.json();
      setServers(data.servers || []);
      setLastUpdated(new Date());
      setError(null);
    } catch (err: unknown) {
      console.error('Failed to query live servers:', err);
      setError(
        err instanceof Error && err.name === 'TimeoutError'
          ? 'The server-list request timed out. Try refreshing the list.'
          : 'The server list could not be loaded. Check your connection or try again later.'
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [apiBase]);

  useEffect(() => {
    fetchServers(false);
    const interval = setInterval(() => {
      fetchServers(false);
    }, 20000);
    return () => clearInterval(interval);
  }, [fetchServers]);

  const handleCopyIp = (id: string, ip: string) => {
    navigator.clipboard.writeText(ip);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredServers = servers.filter((s) => {
    if (filterMode === 'all') return true;
    const mode = (s.gameMode || '').toLowerCase();
    return mode.includes(filterMode.toLowerCase());
  });

  const hasServerData = lastUpdated !== null;
  const hasPlayerCounts = servers.every((server) => server.currentPlayers != null || server.details?.players != null);
  const totalPlayers = hasPlayerCounts
    ? servers.reduce((acc, server) => acc + (server.currentPlayers ?? server.details?.players?.length ?? 0), 0)
    : null;
  const unknownCount = isLoading ? '…' : '—';

  return (
    <section id="servers" className="py-16 lg:py-24 bg-sand-100 border-b border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Mode Filters Row (matching Pacific Campaign Atlas comp) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink">
              Live Dedicated Server Roster
            </h2>
            <div className="brass-rule" aria-hidden="true" />
            <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
              Queried directly from the community master server every 20 seconds while open. Availability changes with active community hosts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Live Telemetry Summary */}
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-md bg-sand-50 border border-sand-300 text-xs font-mono tabular-data">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${hasServerData && !error ? 'bg-signal-400' : 'bg-sand-400'}`}
                />
                <strong className="font-semibold text-brass-500 dark:text-brass-400">
                  {hasServerData ? servers.length : unknownCount}
                </strong>
                <span className="text-ink-muted">{servers.length === 1 ? 'Server' : 'Servers'}</span>
              </span>
              <span aria-hidden="true" className="text-sand-300">|</span>
              <span className="inline-flex items-center gap-1.5 text-ink">
                <Users className="w-3.5 h-3.5 text-brass-500 dark:text-brass-400" />
                <strong className="font-semibold text-ink">
                  {hasServerData ? totalPlayers ?? '—' : unknownCount}
                </strong>
                <span className="text-ink-muted">Players</span>
              </span>
            </div>

            {/* Refresh Control */}
            <button
              type="button"
              onClick={() => fetchServers(true)}
              disabled={isLoading || isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-sand-50 hover:bg-sand-200 border border-sand-300 text-xs font-mono text-ink transition-colors disabled:opacity-50"
              title="Refresh live server query"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-brass-500 dark:text-brass-400 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Refreshing' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Mode Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div
            role="group"
            aria-label="Filter servers by game mode"
            className="inline-flex items-center gap-1 border-b border-sand-300"
          >
            {[
              { id: 'all', label: `All Servers (${hasServerData ? servers.length : '—'})` },
              { id: 'invader', label: 'Invader' },
              { id: 'team', label: 'Team Deathmatch' },
            ].map((tab) => {
              const active = filterMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors border-b-2 -mb-px ${
                    active
                      ? 'border-brass-400 text-brass-500 dark:text-brass-300 bg-sand-50/70'
                      : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {lastUpdated && (
            <span className="text-[11px] font-mono text-ink-faint tabular-data">
              {error ? 'Last known snapshot' : 'Updated'} {lastUpdated.toLocaleTimeString()}
            </span>
          )}
        </div>

        {/* Live Server Table Surface */}
        <div className="bg-sand-50 border border-sand-300 rounded-lg shadow-tactical overflow-hidden mb-8">
          {error && hasServerData && (
            <div role="status" className="px-4 py-3 bg-stamp-50 border-b border-stamp-500/30 text-xs sm:text-sm text-ink">
              <strong className="font-semibold">Server list may be out of date.</strong> {error} Showing the last successful update.
            </div>
          )}

          {isLoading ? (
            <div role="status" className="p-12 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-sand-200 text-brass-500 dark:text-brass-400 animate-spin">
                <RefreshCw className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium text-ink">Querying live dedicated servers…</p>
              <p className="text-xs text-ink-faint font-mono">{apiBase.replace(/^https?:\/\//, '')}/api/v1/servers</p>
            </div>
          ) : error && !hasServerData ? (
            <div role="status" className="p-10 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-stamp-50 text-stamp-500 border border-stamp-500/30">
                <AlertCircle className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-ink">Server list unavailable</p>
              <p className="text-xs text-ink-muted max-w-md mx-auto">{error}</p>
              <button
                type="button"
                onClick={() => fetchServers(true)}
                disabled={isRefreshing}
                className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-sand-200 hover:bg-sand-300 text-ink text-xs font-semibold transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isRefreshing ? 'Retrying…' : 'Retry Server List'}</span>
              </button>
            </div>
          ) : filteredServers.length === 0 ? (
            <div className="p-12 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-sand-200 text-ink-faint border border-sand-300">
                <Server className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-display font-bold text-ink">
                  {servers.length > 0 ? 'No servers match this game mode' : 'No servers listed right now'}
                </p>
                <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                  {servers.length > 0
                    ? 'Switch back to All Servers to see every active room.'
                    : 'Check back soon or review the dedicated server hosting guide to spin up a community room.'}
                </p>
              </div>
              <div className="pt-1">
                {servers.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setFilterMode('all')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-stamp-500 hover:bg-stamp-600 text-white text-xs font-semibold transition-colors"
                  >
                    Show All Servers
                  </button>
                ) : (
                  <a
                    href={`${portalUrl}/setup?tab=dedicated`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-sand-200 hover:bg-sand-300 border border-brass-500/50 text-ink text-xs font-semibold transition-colors"
                  >
                    <span>Dedicated Server Hosting Guide</span>
                    <ExternalLink className="w-3.5 h-3.5 text-brass-500 dark:text-brass-400" />
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div
              tabIndex={0}
              role="region"
              aria-label="Live dedicated servers"
              className="overflow-x-auto"
            >
              <table className="w-full text-left text-sm border-collapse">
                <thead className="sticky top-0 bg-sand-200/70 border-b border-sand-300 text-[11px] font-mono text-ink-muted uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-semibold">Server Name</th>
                    <th scope="col" className="py-3 px-4 font-semibold">Map</th>
                    <th scope="col" className="py-3 px-4 font-semibold">Mode</th>
                    <th scope="col" className="py-3 px-4 font-semibold">Players</th>
                    <th scope="col" className="py-3 px-4 font-semibold">Latency</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-right">Direct Connect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-200 tabular-data">
                  {filteredServers.map((server) => {
                    const connectIp = `${server.ipAddress}:${server.port}`;
                    const playersCount = server.currentPlayers ?? server.details?.players?.length ?? '?';
                    const maxCount = server.maxPlayers ?? '?';
                    const flag = countryCodeToFlag(server.countryCode);
                    const locationText = server.city || server.country || server.region || 'Location unknown';

                    return (
                      <tr key={server.id} className="hover:bg-sand-200/45 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-ink flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`w-2 h-2 rounded-full shrink-0 ${error ? 'bg-sand-400' : 'bg-signal-400'}`}
                            />
                            <span>{server.name}</span>
                          </div>
                          <div className="text-xs text-ink-faint font-mono pl-4.5 mt-0.5">
                            {flag} {locationText}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-mono text-xs text-ink-muted">
                            {formatMapName(server.mapName)}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs font-medium text-ink-muted">
                          {formatGameMode(server.gameMode)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-mono text-xs">
                            <strong className="font-semibold text-ink">{playersCount}</strong>
                            <span className="text-ink-faint"> / {maxCount}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-signal-500 dark:text-signal-400">
                            <Signal className="w-3 h-3" />
                            <span>{server.ping != null ? `${server.ping} ms` : '—'}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleCopyIp(server.id, connectIp)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-sand-100 hover:bg-sand-200 border border-sand-300 hover:border-brass-400/60 text-xs font-mono text-ink transition-colors"
                            title="Copy direct connect IP"
                          >
                            {copiedId === server.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-signal-500 dark:text-signal-400" />
                                <span className="text-signal-500 dark:text-signal-400 font-semibold">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-brass-500 dark:text-brass-400" />
                                <span>{connectIp}</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Dedicated Server Host Notice Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-sand-300/70">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-ink font-display font-bold text-base">
              <Server className="w-4 h-4 text-brass-500 dark:text-brass-400" />
              <span>Hosting a dedicated Pacific Assault server?</span>
            </div>
            <p className="text-sm text-ink-muted max-w-2xl">
              Review the dedicated server guide for setup requirements and server-key registration on the portal.
            </p>
          </div>

          <a
            href={`${portalUrl}/setup?tab=dedicated`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-sand-50 hover:bg-sand-200 border border-sand-300 hover:border-brass-400/60 text-ink text-xs font-semibold transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Server Admin Guide</span>
            <ExternalLink className="w-3.5 h-3.5 text-brass-500 dark:text-brass-400" />
          </a>
        </div>
      </div>
    </section>
  );
};
