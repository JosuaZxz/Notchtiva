import React, { useMemo, useState } from 'react';
import { PinnedSite } from '../../types';
import { bridge } from '../../lib/bridge';
import { evaluateQuickCommand } from '../../lib/quickEval';
import { CloseIcon, ExternalLinkIcon } from '../Icons';

interface Props {
  sites: PinnedSite[];
  onAddSite: (name: string, url: string) => void;
  onRemoveSite: (id: string) => void;
  onCopyQuickResult?: (value: string) => void;
}

const TILE_ACCENTS = ['#FF4D6D', '#FF5252', '#38D97A', '#7EC8FF', '#C3A6FF', '#F2A93B'];

function shortHost(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}

export const WebPanel: React.FC<Props> = ({ sites, onAddSite, onRemoveSite, onCopyQuickResult }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [quickExpr, setQuickExpr] = useState('');
  const [copiedQuick, setCopiedQuick] = useState(false);
  const [drawerSite, setDrawerSite] = useState<PinnedSite | null>(null);
  const [addingSite, setAddingSite] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const quickResult = useMemo(() => evaluateQuickCommand(quickExpr), [quickExpr]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawUrl = url.trim();
    const normalized = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;
    try {
      const parsed = new URL(normalized);
      onAddSite(name.trim() || parsed.hostname.replace(/^www\./, ''), parsed.toString());
      setName('');
      setUrl('');
      setAddingSite(false);
      setError(null);
    } catch {
      setError('Enter a valid URL (for example, youtube.com or localhost:3000).');
    }
  };

  if (drawerSite) {
    return (
      <div className="web-drawer-open">
        <div className="drawer-bar">
          <div className="drawer-title-group">
            <span className="drawer-host-dot" />
            <span className="drawer-title">{drawerSite.name}</span>
            <span className="drawer-host-sub">{shortHost(drawerSite.url)}</span>
          </div>
          <div className="drawer-actions">
            <button type="button" className="chip-btn" onClick={() => bridge.launchTarget(drawerSite.url)}>
              Browser ↗
            </button>
            <button type="button" className="mini-icon-btn" aria-label="Close web drawer" onClick={() => setDrawerSite(null)}>
              <CloseIcon size={13} />
            </button>
          </div>
        </div>
        <iframe
          title={drawerSite.name}
          src={drawerSite.url}
          className="web-frame"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
        <p className="panel-hint">
          If a site blocks embedding, click Browser ↗ to open externally.
        </p>
      </div>
    );
  }

  return (
    <div className="panel-stack web-panel-v2">
      <div className="panel-header-row">
        <span className="panel-kicker">Web Drawer & Math</span>
        <button
          type="button"
          className={`chip-btn ${addingSite ? 'primary' : ''}`}
          onClick={() => {
            setAddingSite((v) => !v);
            setError(null);
          }}
        >
          {addingSite ? 'Done' : '+ Pin Site'}
        </button>
      </div>

      <div className="math-calc-card">
        <span className="math-calc-badge" aria-hidden="true">=</span>
        <input
          type="text"
          value={quickExpr}
          onChange={(e) => {
            setQuickExpr(e.target.value);
            setCopiedQuick(false);
          }}
          placeholder="100 usd to idr=  or  1280*0.85="
          className="math-calc-input"
          aria-label="Quick math or currency expression"
        />
        {quickResult ? (
          <button
            type="button"
            className={`math-result-pill ${copiedQuick ? 'copied' : ''}`}
            title={quickResult.note}
            onClick={() => {
              onCopyQuickResult?.(quickResult.copyValue);
              setCopiedQuick(true);
            }}
          >
            <span>{copiedQuick ? 'Copied' : quickResult.display}</span>
          </button>
        ) : (
          <span className="math-hint-tag">Calc · FX</span>
        )}
      </div>

      {addingSite && (
        <form className="inline-form web-add-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Label (e.g. Docs)"
            className="compact-input short"
            aria-label="Site name"
          />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://..."
            className="compact-input"
            aria-label="Site URL"
          />
          <button type="submit" className="chip-btn primary">
            Add
          </button>
        </form>
      )}
      {error && <p className="panel-error">{error}</p>}

      {sites.length === 0 ? (
        <p className="panel-hint">No pinned sites yet. Click + Pin Site above to bookmark any URL.</p>
      ) : (
        <div className="site-grid">
          {sites.map((site, i) => {
            const tint = TILE_ACCENTS[i % TILE_ACCENTS.length];
            return (
              <div key={site.id} className="site-tile glass-card-item">
                <button type="button" className="site-open-btn" onClick={() => setDrawerSite(site)}>
                  <span className="site-dot" style={{ background: `${tint}26`, color: tint, borderColor: `${tint}44` }}>
                    {site.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="site-meta-col">
                    <span className="site-name">{site.name}</span>
                    <span className="site-host">{shortHost(site.url)}</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="site-ext-btn"
                  title="Open in browser"
                  aria-label={`Open ${site.name} in browser`}
                  onClick={() => bridge.launchTarget(site.url)}
                >
                  <ExternalLinkIcon size={11} />
                </button>
                <button
                  type="button"
                  className="site-del-btn"
                  aria-label={`Remove ${site.name}`}
                  onClick={() => onRemoveSite(site.id)}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
