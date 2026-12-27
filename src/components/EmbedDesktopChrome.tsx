import React, { useEffect, useState } from 'react';
import { PanelId } from '../types';

interface Props {
  activeTab: PanelId;
  expanded: boolean;
  settingsOpen: boolean;
  onSelectTab: (tab: PanelId) => void;
  onOpenSettings: () => void;
}

interface DockItem {
  id: string;
  label: string;
  tab?: PanelId;
  settings?: boolean;
  bg: string;
  active?: boolean;
  mobileOptional?: boolean;
  glyph: React.ReactNode;
}

function formatMenuClock(d: Date): string {
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
  const month = d.toLocaleDateString('en-US', { month: 'short' });
  const day = d.getDate();
  const tm = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${weekday} ${month} ${day}  ${tm}`;
}

export const EmbedDesktopChrome: React.FC<Props> = ({
  activeTab,
  expanded,
  settingsOpen,
  onSelectTab,
  onOpenSettings,
}) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  const clockLabel = formatMenuClock(now);
  const shortDay = now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const dayNum = String(now.getDate());

  const dockItems: DockItem[] = [
    {
      id: 'files',
      label: 'File Shelf',
      tab: 'shelf',
      active: expanded && activeTab === 'shelf',
      bg: 'linear-gradient(175deg, #62c2ff 0%, #2b83f6 58%, #1c62d6 100%)',
      glyph: (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <path d="M3 7.4C3 6.07 4.07 5 5.4 5h3.9l1.9 2.1h7.4C19.93 7.1 21 8.17 21 9.5v8.1c0 1.33-1.07 2.4-2.4 2.4H5.4A2.4 2.4 0 0 1 3 17.6V7.4Z" fill="#e8f4ff" fillOpacity="0.94" />
          <path d="M3 9.7h18v7.9c0 1.33-1.07 2.4-2.4 2.4H5.4A2.4 2.4 0 0 1 3 17.6V9.7Z" fill="#ffffff" fillOpacity="0.98" />
          <rect x="7" y="13.2" width="10" height="1.5" rx="0.75" fill="#2b83f6" fillOpacity="0.45" />
        </svg>
      ),
    },
    {
      id: 'launcher',
      label: 'Quick Launch',
      tab: 'launcher',
      active: expanded && activeTab === 'launcher',
      bg: 'linear-gradient(180deg, #fafbfc 0%, #e4e8ee 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24">
          <rect x="2.5" y="2.5" width="5.2" height="5.2" rx="1.6" fill="#ff5f57" />
          <rect x="9.4" y="2.5" width="5.2" height="5.2" rx="1.6" fill="#f5a524" />
          <rect x="16.3" y="2.5" width="5.2" height="5.2" rx="1.6" fill="#34c759" />
          <rect x="2.5" y="9.4" width="5.2" height="5.2" rx="1.6" fill="#32ade6" />
          <rect x="9.4" y="9.4" width="5.2" height="5.2" rx="1.6" fill="#007aff" />
          <rect x="16.3" y="9.4" width="5.2" height="5.2" rx="1.6" fill="#5856d6" />
          <rect x="2.5" y="16.3" width="5.2" height="5.2" rx="1.6" fill="#af52de" />
          <rect x="9.4" y="16.3" width="5.2" height="5.2" rx="1.6" fill="#ff375f" />
          <rect x="16.3" y="16.3" width="5.2" height="5.2" rx="1.6" fill="#64d2ff" />
        </svg>
      ),
    },
    {
      id: 'music',
      label: 'Music',
      tab: 'music',
      active: true,
      bg: 'linear-gradient(175deg, #ff6278 0%, #fa2b51 62%, #d91c40 100%)',
      glyph: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
          <path d="M9.2 17.6V6.3l10.6-2v11.1a2.85 2.85 0 1 1-1.9-2.69V7.5l-6.8 1.28v8.82a2.85 2.85 0 1 1-1.9 0Z" />
        </svg>
      ),
    },
    {
      id: 'web',
      label: 'Tools & Web',
      tab: 'web',
      active: expanded && activeTab === 'web',
      bg: 'linear-gradient(175deg, #54b2ff 0%, #1d76f2 60%, #1352c4 100%)',
      glyph: (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.2" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
          <path d="M12 4.4v1.8M12 17.8v1.8M4.4 12h1.8M17.8 12h1.8" stroke="rgba(255,255,255,0.75)" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M15.8 8.2 13.3 13.3 8.2 15.8l2.5-5.1 5.1-2.5Z" fill="#fff" />
          <path d="M15.8 8.2 13.3 13.3l-2.6-2.6 5.1-2.5Z" fill="#ff453a" />
        </svg>
      ),
    },
    {
      id: 'widgets',
      label: 'Prayer & Focus',
      tab: 'widgets',
      active: expanded && activeTab === 'widgets',
      bg: 'linear-gradient(175deg, #3bd993 0%, #13a46c 58%, #0c7c54 100%)',
      glyph: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round">
          <path d="M4.5 16.8h15M7.5 16.8a4.5 4.5 0 0 1 9 0" fill="rgba(255,255,255,0.22)" />
          <path d="M12 5.4v2.3M6.8 8.2l1.6 1.6M17.2 8.2l-1.6 1.6" />
        </svg>
      ),
    },
    {
      id: 'reminders',
      label: 'Reminders',
      tab: 'notifications',
      active: expanded && activeTab === 'notifications',
      bg: 'linear-gradient(175deg, #ffbe4f 0%, #f5881b 60%, #d9640c 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="#fff">
          <path d="M12 3.2a6 6 0 0 0-6 6v3.7l-1.6 2.1a.9.9 0 0 0 .72 1.44h13.76a.9.9 0 0 0 .72-1.44L18 12.9V9.2a6 6 0 0 0-6-6Z" fillOpacity="0.96" />
          <path d="M10 18.2a2 2 0 0 0 4 0h-4Z" fillOpacity="0.88" />
        </svg>
      ),
    },
    {
      id: 'calendar',
      label: 'Today Focus',
      tab: 'widgets',
      active: false,
      mobileOptional: true,
      bg: 'linear-gradient(180deg, #ffffff 0%, #eef1f5 100%)',
      glyph: (
        <span className="embed-cal-tile" aria-hidden="true">
          <span className="embed-cal-head">{shortDay}</span>
          <span className="embed-cal-num">{dayNum}</span>
        </span>
      ),
    },
    {
      id: 'notes',
      label: 'Notes & Clip',
      tab: 'clipboard',
      active: false,
      mobileOptional: true,
      bg: 'linear-gradient(180deg, #fdfdfd 0%, #eceef1 100%)',
      glyph: (
        <span className="embed-note-tile" aria-hidden="true">
          <span className="embed-note-top" />
          <span className="embed-note-line" />
          <span className="embed-note-line short" />
          <span className="embed-note-line" />
        </span>
      ),
    },
    {
      id: 'clipboard',
      label: 'Clipboard Vault',
      tab: 'clipboard',
      active: expanded && activeTab === 'clipboard',
      bg: 'linear-gradient(175deg, #8e7dff 0%, #5b43e6 60%, #442fc2 100%)',
      glyph: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4.2" width="12" height="15.8" rx="2.4" fill="rgba(255,255,255,0.16)" />
          <path d="M9 3.6h6v2.6H9zM9.4 11.4h5.2M9.4 14.9h3.6" />
        </svg>
      ),
    },
    {
      id: 'controls',
      label: 'Controls',
      tab: 'controls',
      active: expanded && activeTab === 'controls',
      bg: 'linear-gradient(175deg, #616d82 0%, #374050 62%, #242b36 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
          <rect x="3.5" y="5.5" width="17" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
          <circle cx="8.2" cy="8" r="1.9" fill="#fff" stroke="none" />
          <rect x="3.5" y="13.5" width="17" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
          <circle cx="15.8" cy="16" r="1.9" fill="#fff" stroke="none" />
        </svg>
      ),
    },
    {
      id: 'agents',
      label: 'AI Agents',
      tab: 'agents',
      active: expanded && activeTab === 'agents',
      bg: 'linear-gradient(175deg, #3c414d 0%, #171a21 62%, #0c0e12 100%)',
      glyph: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f3f5f8" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5.5 8 4.4 4-4.4 4M12 16h6.5" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: 'Settings',
      settings: true,
      active: settingsOpen,
      bg: 'linear-gradient(175deg, #c6ccd4 0%, #868e99 58%, #5e6570 100%)',
      glyph: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3.1" fill="rgba(40,46,56,0.45)" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 .99 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <div className="embed-menubar" aria-hidden="true">
        <div className="embed-mb-left">
          <span className="embed-mb-brand">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="5" width="20" height="14" rx="6" fill="none" stroke="currentColor" strokeWidth="2.1" />
              <rect x="6.5" y="10" width="2" height="4" rx="1" />
              <rect x="10" y="8" width="2" height="8" rx="1" />
              <circle cx="16.2" cy="12" r="2.2" />
            </svg>
          </span>
          <strong className="embed-mb-app">Notchtiva</strong>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Window</span>
          <span>Help</span>
        </div>

        <div className="embed-mb-right">
          <svg className="embed-mb-opt" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.2 14.4A8.5 8.5 0 1 1 9.6 3.8a6.8 6.8 0 0 0 10.6 10.6Z" />
          </svg>
          <span className="embed-mb-ico embed-mb-opt" title="Battery">
            <span className="embed-batt">100</span>
          </span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2.2 8.8a15.6 15.6 0 0 1 19.6 0M5.7 12.4a10.8 10.8 0 0 1 12.6 0M9.2 15.9a5.8 5.8 0 0 1 5.6 0" />
            <circle cx="12" cy="19.1" r="1.2" fill="currentColor" />
          </svg>
          <svg className="embed-mb-opt" width="11.5" height="11.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <svg className="embed-mb-opt" width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <rect x="3" y="4.5" width="18" height="6" rx="3" />
            <circle cx="8" cy="7.5" r="1.8" fill="currentColor" />
            <rect x="3" y="13.5" width="18" height="6" rx="3" />
            <circle cx="16" cy="16.5" r="1.8" fill="currentColor" />
          </svg>
          <span className="embed-mb-clock">{clockLabel}</span>
        </div>
      </div>

      <nav className="embed-dock" aria-label="Preview desktop dock">
        <div className="embed-dock-pill">
          {dockItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`embed-dock-btn${item.mobileOptional ? ' is-mobile-optional' : ''}`}
              title={item.label}
              aria-label={item.label}
              onClick={() => {
                if (item.settings) onOpenSettings();
                else if (item.tab) onSelectTab(item.tab);
              }}
            >
              <span className="embed-dock-tip" aria-hidden="true">{item.label}</span>
              <span className="embed-dock-icon" style={{ background: item.bg }}>
                {item.glyph}
              </span>
              {item.active && <span className="embed-dock-dot" aria-hidden="true" />}
            </button>
          ))}
          <span className="embed-dock-sep" aria-hidden="true" />
          <button
            type="button"
            className="embed-dock-btn is-mobile-optional"
            title="Downloads"
            aria-label="Downloads"
            onClick={() => onSelectTab('shelf')}
          >
            <span className="embed-dock-tip" aria-hidden="true">Downloads</span>
            <span className="embed-dock-icon embed-dock-downloads">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M3 7.5C3 6.12 4.12 5 5.5 5h3.7l1.8 2h7.5C19.88 7 21 8.12 21 9.5v8c0 1.38-1.12 2.5-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-10Z" fill="#7dc9ff" />
                <circle cx="12" cy="13.5" r="4.2" fill="rgba(255,255,255,0.9)" />
                <path d="M12 11.2v3.9m0 0-1.6-1.6m1.6 1.6 1.6-1.6" stroke="#1871e8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
          <div className="embed-dock-trash" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6.5 7.5h11l-1 11.2a2.2 2.2 0 0 1-2.2 2H9.7a2.2 2.2 0 0 1-2.2-2l-1-11.2Z" fill="rgba(235,240,248,0.42)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" />
              <path d="M5 7.2c0-.9.8-1.6 1.8-1.6h10.4c1 0 1.8.7 1.8 1.6v.3H5v-.3Z" fill="rgba(255,255,255,0.7)" />
              <path d="M10 10.6v7M14 10.6v7" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </nav>
    </>
  );
};
