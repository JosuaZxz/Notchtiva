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
  glyph: React.ReactNode;
}

export const EmbedDesktopChrome: React.FC<Props> = ({
  activeTab,
  expanded,
  settingsOpen,
  onSelectTab,
  onOpenSettings,
}) => {
  const [clockLabel, setClockLabel] = useState(() => {
    const d = new Date();
    const day = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const tm = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `${day}  ${tm}`;
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      const d = new Date();
      const day = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const tm = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
      setClockLabel(`${day}  ${tm}`);
    }, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const dockItems: DockItem[] = [
    {
      id: 'files',
      label: 'File Shelf',
      tab: 'shelf',
      active: expanded && activeTab === 'shelf',
      bg: 'linear-gradient(160deg, #56b4ff 0%, #2468e8 100%)',
      glyph: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        </svg>
      ),
    },
    {
      id: 'music',
      label: 'Music',
      tab: 'music',
      active: true,
      bg: 'linear-gradient(160deg, #ff6b7d 0%, #e0294b 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="#fff">
          <path d="M9 17.8V6.2l11-2v11.6a3 3 0 1 1-2-2.83V7.3l-7 1.27v9.23a3 3 0 1 1-2 0Z" />
        </svg>
      ),
    },
    {
      id: 'web',
      label: 'Tools & Web',
      tab: 'web',
      active: expanded && activeTab === 'web',
      bg: 'linear-gradient(160deg, #4b94ff 0%, #2045b8 100%)',
      glyph: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5c2.6 2.7 2.6 14.3 0 17M12 3.5c-2.6 2.7-2.6 14.3 0 17" />
        </svg>
      ),
    },
    {
      id: 'widgets',
      label: 'Prayer & Focus',
      tab: 'widgets',
      active: expanded && activeTab === 'widgets',
      bg: 'linear-gradient(160deg, #32d59a 0%, #0d8267 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round">
          <path d="M4 17h16M7 17a5 5 0 0 1 10 0M12 5v2.5M6.3 7.8l1.7 1.7M17.7 7.8L16 9.5" />
        </svg>
      ),
    },
    {
      id: 'reminders',
      label: 'Reminders',
      tab: 'notifications',
      active: expanded && activeTab === 'notifications',
      bg: 'linear-gradient(160deg, #ffbe54 0%, #e67c19 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7M10 19a2 2 0 0 0 4 0" />
        </svg>
      ),
    },
    {
      id: 'clipboard',
      label: 'Clipboard Vault',
      tab: 'clipboard',
      active: expanded && activeTab === 'clipboard',
      bg: 'linear-gradient(160deg, #987eff 0%, #5a38d9 100%)',
      glyph: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4" width="12" height="16" rx="2.5" />
          <path d="M9 4h6v2.5H9zM9.5 11.5h5M9.5 15h3.5" />
        </svg>
      ),
    },
    {
      id: 'controls',
      label: 'Controls',
      tab: 'controls',
      active: expanded && activeTab === 'controls',
      bg: 'linear-gradient(160deg, #56637a 0%, #272f3d 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round">
          <path d="M4 8h16M4 16h16" />
          <circle cx="9" cy="8" r="2.2" fill="#272f3d" />
          <circle cx="15" cy="16" r="2.2" fill="#272f3d" />
        </svg>
      ),
    },
    {
      id: 'agents',
      label: 'AI Agents',
      tab: 'agents',
      active: expanded && activeTab === 'agents',
      bg: 'linear-gradient(160deg, #2d323d 0%, #101218 100%)',
      glyph: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 8 4.5 4L5 16M12 16h7" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: 'Settings',
      settings: true,
      active: settingsOpen,
      bg: 'linear-gradient(160deg, #9aa2b1 0%, #4f5766 100%)',
      glyph: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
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
          <span>Files</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
        </div>

        <div className="embed-mb-right">
          <span className="embed-mb-ico" title="Battery">
            <span className="embed-batt"><span>100</span></span>
          </span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 8.5a16 16 0 0 1 20 0M5.5 12.2a11 11 0 0 1 13 0M9 15.8a6 6 0 0 1 6 0" />
            <circle cx="12" cy="19" r="1.2" fill="currentColor" />
          </svg>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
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
              className="embed-dock-btn"
              title={item.label}
              aria-label={item.label}
              onClick={() => {
                if (item.settings) onOpenSettings();
                else if (item.tab) onSelectTab(item.tab);
              }}
            >
              <span className="embed-dock-icon" style={{ background: item.bg }}>
                {item.glyph}
              </span>
              {item.active && <span className="embed-dock-dot" aria-hidden="true" />}
            </button>
          ))}
          <span className="embed-dock-sep" aria-hidden="true" />
          <div className="embed-dock-trash" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 7h14M9 7V5h6v2M7 7l1 12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2l1-12" />
            </svg>
          </div>
        </div>
      </nav>
    </>
  );
};
