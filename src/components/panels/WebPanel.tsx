import React, { useEffect, useMemo, useState } from 'react';
import { PinnedSite } from '../../types';
import { bridge } from '../../lib/bridge';
import {
  evaluateQuickCommand,
  fetchLiveFxRates,
  FxRateCache,
  loadCachedFxRates,
} from '../../lib/quickEval';
import { CopyIcon, ExternalLinkIcon, PlusIcon, RefreshIcon, TrashIcon } from '../Icons';

interface Props {
  sites: PinnedSite[];
  onAddSite: (name: string, url: string) => void;
  onRemoveSite: (id: string) => void;
  onCopyQuickResult?: (value: string) => void;
}

type ToolboxSubTab = 'calc' | 'notes' | 'web';

const TILE_ACCENTS = ['#7AC7FF', '#6EE7B7', '#B7A2FF', '#F2A93B', '#FF8FB1', '#FF9F68'];
const NOTES_STORAGE_KEY = 'notchtiva.scratchpad.v1';

const CALC_HINTS = ['250k + 11%', '100 usd to idr', '14:00 utc to wib', '24 px to rem'];

export const WebPanel: React.FC<Props> = ({ sites, onAddSite, onRemoveSite, onCopyQuickResult }) => {
  const [subTab, setSubTab] = useState<ToolboxSubTab>('calc');
  const [quickExpr, setQuickExpr] = useState('');
  const [copiedQuick, setCopiedQuick] = useState(false);
  const [fxCache, setFxCache] = useState<FxRateCache>(() => loadCachedFxRates());
  const [syncingFx, setSyncingFx] = useState(false);

  const [noteText, setNoteText] = useState(() => {
    try {
      return localStorage.getItem(NOTES_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [copiedNote, setCopiedNote] = useState(false);

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [addingSite, setAddingSite] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, noteText);
    } catch {
      // Ignore quota issues.
    }
  }, [noteText]);

  useEffect(() => {
    fetchLiveFxRates(false).then(setFxCache);
  }, []);

  const syncRates = async (force: boolean) => {
    setSyncingFx(true);
    setFxCache(await fetchLiveFxRates(force));
    setSyncingFx(false);
  };

  const quickResult = useMemo(
    () => evaluateQuickCommand(quickExpr, fxCache.rates, fxCache.isLive),
    [quickExpr, fxCache.rates, fxCache.isLive],
  );

  const handleSiteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawUrl = url.trim();
    const normalized = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;
    try {
      const parsed = new URL(normalized);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('Unsupported scheme');
      }
      onAddSite(name.trim() || parsed.hostname.replace(/^www\./, ''), parsed.toString());
      setName('');
      setUrl('');
      setAddingSite(false);
      setError(null);
    } catch {
      setError('Invalid URL');
    }
  };

  return (
    <div className="zen-panel">
      <div className="zen-top-row">
        <div className="zen-tabs" role="tablist" aria-label="Tools views">
          {([
            { id: 'calc', label: 'Calc' },
            { id: 'notes', label: 'Note' },
            { id: 'web', label: 'Web' },
          ] as Array<{ id: ToolboxSubTab; label: string }>).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={subTab === tab.id}
              className={`zen-tab ${subTab === tab.id ? 'on' : ''}`}
              onClick={() => setSubTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {subTab === 'calc' && (
          <button
            type="button"
            className="zen-icon-ghost sm"
            onClick={() => syncRates(true)}
            disabled={syncingFx}
            aria-label="Refresh exchange rates"
            title={fxCache.isLive ? 'Live FX' : 'Sync FX'}
          >
            <RefreshIcon size={11} />
          </button>
        )}

        {subTab === 'notes' && (
          <div className="zen-mini-acts">
            {noteText && (
              <button type="button" className="zen-text-btn" onClick={() => setNoteText('')}>
                Clear
              </button>
            )}
            <button
              type="button"
              className="zen-text-btn bright"
              disabled={!noteText.trim()}
              onClick={() => {
                onCopyQuickResult?.(noteText);
                setCopiedNote(true);
                setTimeout(() => setCopiedNote(false), 1200);
              }}
            >
              {copiedNote ? 'Copied' : 'Copy'}
            </button>
          </div>
        )}

        {subTab === 'web' && (addingSite || sites.length >= 6) && (
          <button type="button" className="zen-text-btn bright" onClick={() => setAddingSite((v) => !v)}>
            {addingSite ? 'Done' : 'Pin'}
          </button>
        )}
      </div>

      <div key={subTab} className="zen-body sub-morph">
        {subTab === 'calc' && (
          <div className="zen-calc">
            <form
              className="zen-field"
              onSubmit={(e) => {
                e.preventDefault();
                if (!quickResult) return;
                onCopyQuickResult?.(quickResult.copyValue);
                setCopiedQuick(true);
              }}
            >
              <input
                type="text"
                value={quickExpr}
                onChange={(e) => {
                  setQuickExpr(e.target.value);
                  setCopiedQuick(false);
                }}
                placeholder="Calculate or convert..."
                aria-label="Calculator, currency, unit, or timezone expression"
              />
              {quickExpr && (
                <button
                  type="button"
                  className="zen-hover-x always"
                  aria-label="Clear"
                  onClick={() => {
                    setQuickExpr('');
                    setCopiedQuick(false);
                  }}
                >
                  ×
                </button>
              )}
            </form>

            {quickResult ? (
              <div className="zen-calc-out">
                <span className="zen-big-result">{quickResult.display}</span>
                <button
                  type="button"
                  className={`zen-cta ${copiedQuick ? 'soft' : 'solid'} sm`}
                  onClick={() => {
                    onCopyQuickResult?.(quickResult.copyValue);
                    setCopiedQuick(true);
                  }}
                >
                  <CopyIcon size={10} />
                  <span>{copiedQuick ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ) : (
              <div className="zen-calc-hints">
                {CALC_HINTS.map((expr) => (
                  <button
                    key={expr}
                    type="button"
                    className="zen-hint-link"
                    onClick={() => {
                      setQuickExpr(expr);
                      setCopiedQuick(false);
                    }}
                  >
                    <span>{expr}</span>
                    <strong>{evaluateQuickCommand(expr, fxCache.rates, fxCache.isLive)?.display}</strong>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {subTab === 'notes' && (
          <textarea
            className="zen-note"
            value={noteText}
            onChange={(e) => {
              setNoteText(e.target.value);
              setCopiedNote(false);
            }}
            placeholder="Quick note..."
            aria-label="Quick note"
          />
        )}

        {subTab === 'web' && (
          <div className="zen-web">
            {addingSite && (
              <form className="zen-task-form row" onSubmit={handleSiteSubmit}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="zen-input sm"
                  aria-label="Site name"
                />
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="zen-input"
                  aria-label="Site URL"
                />
                <button type="submit" className="zen-cta solid sm">
                  Add
                </button>
              </form>
            )}
            {error && <span className="panel-error">{error}</span>}
            <div className="zen-tile-grid">
              {sites.slice(0, 6).map((site, i) => {
                const tint = TILE_ACCENTS[i % TILE_ACCENTS.length];
                return (
                  <div key={site.id} className="zen-site-tile">
                    <button
                      type="button"
                      className="zen-site-open"
                      title={site.url}
                      onClick={() => bridge.openWebWindow(site.url, site.name).catch((e) => setError(String(e)))}
                    >
                      <span className="zen-site-monogram" style={{ color: tint, background: `${tint}20` }}>
                        {site.name.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="zen-site-name">{site.name}</span>
                    </button>
                    <button
                      type="button"
                      className="zen-tile-hover"
                      aria-label={`Open ${site.name} in browser`}
                      onClick={() => bridge.launchTarget(site.url)}
                    >
                      <ExternalLinkIcon size={10} />
                    </button>
                    <button
                      type="button"
                      className="zen-tile-hover"
                      aria-label={`Remove ${site.name}`}
                      onClick={() => onRemoveSite(site.id)}
                    >
                      <TrashIcon size={10} />
                    </button>
                  </div>
                );
              })}
              {sites.length < 6 && !addingSite && (
                <button
                  type="button"
                  className={`zen-site-add ${sites.length % 3 === 0 ? 'full' : ''}`}
                  onClick={() => setAddingSite(true)}
                >
                  <PlusIcon size={11} />
                  <span>Pin</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
