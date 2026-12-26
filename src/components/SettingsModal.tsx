import React, { useEffect, useRef, useState } from 'react';
import {
  NotchtivaConfig,
  BarStyle,
  DEFAULT_TAB_ORDER,
  GlassFinish,
  IdleMode,
  IslandAlignment,
  MotionMode,
  PanelId,
  PrayerMethod,
  ThemeId,
  VisualizerStyle,
} from '../types';
import { THEMES } from '../lib/themes';
import { PRAYER_CITIES } from '../lib/prayer';
import { bridge } from '../lib/bridge';
import { ALL_TABS } from './DynamicIsland';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  EyeIcon,
  GearIcon,
  LauncherIcon,
  MusicIcon,
  PaletteIcon,
  SlidersIcon,
  WidgetsIcon,
} from './Icons';

interface Props {
  open: boolean;
  standalone?: boolean;
  config: NotchtivaConfig;
  displayServer: string;
  onChange: (patch: Partial<NotchtivaConfig>) => void;
  onClose: () => void;
}

type SettingsSection = 'appearance' | 'notch' | 'music' | 'wellness' | 'pages' | 'about';

const SECTIONS: Array<{ id: SettingsSection; label: string; Icon: React.FC<{ size?: number }> }> = [
  { id: 'appearance', label: 'Appearance', Icon: PaletteIcon },
  { id: 'notch', label: 'Notch & Glass', Icon: SlidersIcon },
  { id: 'music', label: 'Music & Lyrics', Icon: MusicIcon },
  { id: 'wellness', label: 'Prayer & Water', Icon: WidgetsIcon },
  { id: 'pages', label: 'Pages & Order', Icon: LauncherIcon },
  { id: 'about', label: 'System & Keys', Icon: GearIcon },
];

const BARS: Array<{ id: BarStyle; label: string }> = [
  { id: 'wave', label: 'Wave' },
  { id: 'ribbon', label: 'Silk Ribbon' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'vinyl', label: 'Vinyl Pulse' },
  { id: 'laser', label: 'Prism' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'stairs', label: 'Signal' },
  { id: 'eq', label: 'Equalizer' },
  { id: 'beads', label: 'Beads' },
  { id: 'shape', label: 'Song Shape' },
  { id: 'pixels', label: 'Pixels' },
  { id: 'comet', label: 'Comet' },
  { id: 'simple', label: 'Simple' },
  { id: 'hearts', label: 'Hearts' },
];

const BEZEL_NOTCH_PRESET: Partial<NotchtivaConfig> = {
  shape: 'notch',
  theme: 'obsidian',
  idleMode: 'sensor',
  alignment: 'center',
  verticalOffsetPx: 0,
  scale: 1,
  gameStrip: false,
  pureNotch: true,
  motion: 'fluid',
  visualizer: 'bars',
  albumTint: true,
};

const NORMAL_NOTCH_PRESET: Partial<NotchtivaConfig> = {
  shape: 'notch',
  theme: 'obsidian',
  idleMode: 'sensor',
  alignment: 'center',
  verticalOffsetPx: 0,
  scale: 1,
  pureNotch: false,
};

const PrefsSwitch: React.FC<{
  checked: boolean;
  label: string;
  onToggle: () => void;
}> = ({ checked, label, onToggle }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    className={`prefs-switch ${checked ? 'on' : ''}`}
    onClick={onToggle}
  >
    <span className="prefs-switch-knob" />
  </button>
);

const BarMiniPreview: React.FC<{ kind: BarStyle; accent: string }> = ({ kind, accent }) => {
  const muted = 'rgba(255,255,255,0.22)';
  return (
    <svg className="prefs-bar-preview" viewBox="0 0 120 16" aria-hidden="true">
      {kind === 'wave' && (
        <>
          <path d="M4 8 Q10 3 16 8 T28 8 T40 8 T52 8 T64 8 T72 8" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="76" y1="8" x2="116" y2="8" stroke={muted} strokeWidth="2" strokeLinecap="round" />
          <rect x="70.5" y="3" width="3" height="10" rx="1.5" fill="#fff" />
        </>
      )}
      {kind === 'ribbon' && (
        <>
          <path d="M4 8 Q14 2 24 8 T44 8 T64 8 L72 8" fill="none" stroke={accent} strokeWidth="1.4" opacity="0.45" strokeLinecap="round" />
          <path d="M4 8 Q10 13 18 7 T38 8 T58 7 L72 8" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="76" y1="8" x2="116" y2="8" stroke={muted} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="72" cy="8" r="3.2" fill="#fff" />
        </>
      )}
      {kind === 'aurora' && (
        <>
          <rect x="4" y="6" width="112" height="4" rx="2" fill={muted} />
          <rect x="4" y="4.5" width="70" height="7" rx="3.5" fill={accent} opacity="0.28" />
          <rect x="4" y="6" width="70" height="4" rx="2" fill={accent} />
          <rect x="30" y="6" width="22" height="4" rx="2" fill="#fff" opacity="0.65" />
          <rect x="72" y="3" width="3.5" height="10" rx="1.75" fill="#fff" />
        </>
      )}
      {kind === 'eq' &&
        Array.from({ length: 18 }, (_, i) => {
          const x = 4 + i * 6.3;
          const played = i <= 11;
          const h = played ? 4 + ((i * 7 + 3) % 9) : 3;
          return <rect key={i} x={x} y={8 - h / 2} width="3" height={h} rx="1.5" fill={played ? accent : muted} />;
        })}
      {kind === 'beads' &&
        Array.from({ length: 14 }, (_, i) => {
          const cx = 6 + i * 8.3;
          const head = i === 8;
          const played = i < 8;
          return <circle key={i} cx={cx} cy={8} r={head ? 3.5 : played ? 2.3 : 1.5} fill={head ? '#fff' : played ? accent : muted} />;
        })}
      {kind === 'shape' &&
        [3, 7, 10, 6, 12, 8, 5, 11, 9, 7, 10, 6, 4, 8, 5, 7, 4, 6].map((h, i) => (
          <rect key={i} x={4 + i * 6.2} y={8 - h / 2} width="3.2" height={h} rx="1.6" fill={i <= 10 ? accent : muted} />
        ))}
      {kind === 'pixels' &&
        Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={4 + i * 5.6} y={6.5} width="3" height="3" fill={i <= 12 ? accent : muted} opacity={i <= 12 ? 0.8 + (i % 2) * 0.2 : 1} />
        ))}
      {kind === 'comet' && (
        <>
          <rect x="4" y="6.8" width="112" height="2.4" rx="1.2" fill={muted} />
          <rect x="4" y="6.8" width="68" height="2.4" rx="1.2" fill={accent} />
          <circle cx="60" cy="5.5" r="1.1" fill={accent} opacity="0.6" />
          <circle cx="64" cy="10.2" r="1" fill={accent} opacity="0.5" />
          <circle cx="72" cy="8" r="5" fill={accent} opacity="0.3" />
          <circle cx="72" cy="8" r="2.8" fill="#fff" />
        </>
      )}
      {kind === 'simple' && (
        <>
          <rect x="4" y="6" width="112" height="4" rx="2" fill={muted} />
          <rect x="4" y="6" width="68" height="4" rx="2" fill={accent} />
        </>
      )}
      {kind === 'vinyl' && (
        <>
          <rect x="4" y="6.8" width="112" height="2.4" rx="1.2" fill={muted} />
          <rect x="4" y="6.8" width="68" height="2.4" rx="1.2" fill={accent} />
          <circle cx="72" cy="8" r="6.4" fill="#101114" stroke="rgba(255,255,255,0.28)" strokeWidth="0.9" />
          <circle cx="72" cy="8" r="2.4" fill={accent} />
          <circle cx="72" cy="8" r="0.8" fill="#101114" />
        </>
      )}
      {kind === 'laser' && (
        <>
          <line x1="4" y1="8" x2="116" y2="8" stroke={muted} strokeWidth="1.4" />
          <line x1="4" y1="8" x2="72" y2="8" stroke={accent} strokeWidth="2.4" />
          <polygon points="72,2.5 77,8 72,13.5 67,8" fill="#fff" />
        </>
      )}
      {kind === 'stairs' &&
        Array.from({ length: 18 }, (_, i) => {
          const h = 2.5 + (i / 17) * 9.5;
          return <rect key={i} x={4 + i * 6.3} y={14 - h} width="3.5" height={h} rx="1.2" fill={i <= 11 ? accent : muted} />;
        })}
      {kind === 'orbit' && (
        <>
          <rect x="4" y="7" width="112" height="2" rx="1" fill={muted} />
          <rect x="4" y="7" width="68" height="2" rx="1" fill={accent} />
          <ellipse cx="72" cy="8" rx="8" ry="4" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="0.9" />
          <circle cx="64.5" cy="6.8" r="1.7" fill={accent} />
          <circle cx="79.5" cy="9.2" r="1.7" fill="#fff" />
          <circle cx="72" cy="8" r="2.5" fill="#fff" />
        </>
      )}
      {kind === 'hearts' &&
        [10, 26, 42, 58, 74, 90, 106].map((cx, i) => {
          const played = i <= 4;
          const color = i === 4 ? '#fff' : played ? accent : muted;
          return (
            <path
              key={i}
              d={`M ${cx} 12 L ${cx - 3.6} 8.4 A 2.1 2.1 0 0 1 ${cx} 5.8 A 2.1 2.1 0 0 1 ${cx + 3.6} 8.4 Z`}
              fill={played ? color : 'none'}
              stroke={color}
              strokeWidth="1.2"
            />
          );
        })}
    </svg>
  );
};

export const SettingsModal: React.FC<Props> = ({
  open,
  standalone = false,
  config,
  displayServer,
  onChange,
  onClose,
}) => {
  const [section, setSection] = useState<SettingsSection>('appearance');
  const [autostart, setAutostart] = useState(false);
  const [maxVerticalOffset, setMaxVerticalOffset] = useState(800);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragOrigin = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    setDragOffset({ x: 0, y: 0 });
    bridge.getAutostart().then(setAutostart);
    bridge.getScreenBounds().then((b) => setMaxVerticalOffset(Math.max(0, b.maxVerticalOffset)));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const origin = dragOrigin.current;
      if (!origin) return;
      const dx = e.clientX - origin.mx;
      const dy = e.clientY - origin.my;
      const maxX = Math.max(80, window.innerWidth * 0.36);
      const maxY = Math.max(60, window.innerHeight * 0.32);
      setDragOffset({
        x: Math.max(-maxX, Math.min(maxX, origin.ox + dx)),
        y: Math.max(-maxY, Math.min(maxY, origin.oy + dy)),
      });
    };
    const onUp = () => {
      dragOrigin.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!open) return null;

  const order = config.tabOrder?.length ? config.tabOrder : DEFAULT_TAB_ORDER;
  const hiddenSet = new Set(config.hiddenTabs || []);
  const activeAccent = THEMES[config.theme]?.accent || '#F2A93B';

  const isBezelNotchActive =
    config.shape === 'notch' &&
    Boolean(config.pureNotch) &&
    config.theme === 'obsidian' &&
    config.idleMode !== 'mascot' &&
    config.alignment === 'center' &&
    (config.verticalOffsetPx ?? 0) === 0 &&
    Math.abs(config.scale - 1) < 0.01 &&
    !config.gameStrip;

  const isNormalNotchActive = config.shape === 'notch' && !config.pureNotch;
  const isCapsuleActive = config.shape === 'island' && config.theme !== 'liquid-glass';
  const isGlassActive = config.shape === 'island' && config.theme === 'liquid-glass';

  const startDrag = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.prefs-traffic-lights, button, input, select, a, label')) return;
    if (standalone) {
      bridge.startWindowDrag();
      return;
    }
    dragOrigin.current = { mx: e.clientX, my: e.clientY, ox: dragOffset.x, oy: dragOffset.y };
  };

  const moveTab = (id: PanelId, dir: -1 | 1) => {
    const idx = order.indexOf(id);
    if (idx < 0) return;
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ tabOrder: next });
  };

  const toggleTabHidden = (id: PanelId) => {
    if (id === 'music') return;
    const next = hiddenSet.has(id)
      ? order.filter((t) => t !== id && hiddenSet.has(t))
      : [...(config.hiddenTabs || []), id];
    onChange({ hiddenTabs: next });
  };

  const dialogBody = (
    <div
      className={`settings-dialog prefs-settings ${standalone ? 'standalone' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Notchtiva Settings"
      style={
        standalone
          ? undefined
          : {
              transform: `translate(${dragOffset.x.toFixed(0)}px, ${dragOffset.y.toFixed(0)}px)`,
            }
      }
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <aside className="prefs-sidebar" aria-label="Settings categories">
        <div className="prefs-window-bar" onPointerDown={startDrag} title="Drag to move">
          <div
            className="prefs-traffic-lights"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="tl-dot red"
              aria-label="Close settings"
              title="Close"
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
            >
              <span className="tl-glyph" aria-hidden="true">x</span>
            </button>
            <span className="tl-dot yellow" aria-hidden="true" />
            <span className="tl-dot green" aria-hidden="true" />
          </div>
          <span className="prefs-ver">v0.5.4</span>
        </div>

        <div className="prefs-brand-row">
          <div className="prefs-app-badge" aria-hidden="true">
            <div className="prefs-app-badge-bars">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="prefs-brand-text">
            <strong>Notchtiva</strong>
            <span>Preferences</span>
          </div>
        </div>

        <nav className="prefs-nav">
          {SECTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`prefs-nav-btn ${section === id ? 'active' : ''}`}
              onClick={() => setSection(id)}
            >
              <span className="prefs-nav-icon">
                <Icon size={14} />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="prefs-env-chip">{displayServer}</div>
      </aside>

      <div className="prefs-main">
        <div className="prefs-header" onPointerDown={startDrag} title="Drag to move">
          <strong className="prefs-title">{SECTIONS.find((s) => s.id === section)?.label}</strong>
        </div>

        <div className="prefs-body">
          {section === 'appearance' && (
            <>
              <div className="prefs-group">
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Quick Style Preset</div>
                    <div className="prefs-row-desc">
                      Capsule Pill floats, Liquid Glass refracts, Notch peeks live activity, and Bezel Notch stays solid black.
                    </div>
                  </div>
                  <div className="prefs-seg">
                    <button
                      type="button"
                      aria-pressed={isCapsuleActive}
                      onClick={() => onChange({ shape: 'island', theme: 'obsidian', pureNotch: false })}
                    >
                      Capsule Pill
                    </button>
                    <button
                      type="button"
                      aria-pressed={isGlassActive}
                      onClick={() =>
                        onChange({
                          shape: 'island',
                          theme: 'liquid-glass',
                          glassFinish: 'crystal',
                          pureNotch: false,
                        })
                      }
                    >
                      Liquid Glass
                    </button>
                    <button
                      type="button"
                      aria-pressed={isNormalNotchActive}
                      onClick={() => onChange(NORMAL_NOTCH_PRESET)}
                    >
                      Notch
                    </button>
                    <button
                      type="button"
                      aria-pressed={isBezelNotchActive}
                      onClick={() => onChange(BEZEL_NOTCH_PRESET)}
                    >
                      Bezel Notch
                    </button>
                  </div>
                </div>

                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Surface Theme</div>
                    <div className="prefs-row-desc">
                      18 curated finishes. Picking a theme switches Bezel Notch to Normal Notch so the theme shows even while idle.
                    </div>
                  </div>
                  <div className="prefs-theme-grid">
                    {(Object.keys(THEMES) as ThemeId[]).map((tid) => {
                      const t = THEMES[tid];
                      const swatchBg = t.glass
                        ? 'linear-gradient(135deg, rgba(126,200,255,0.6), rgba(30,40,66,0.9))'
                        : t.surface;
                      return (
                        <button
                          key={tid}
                          type="button"
                          className="prefs-theme-card"
                          aria-pressed={!config.pureNotch && config.theme === tid}
                          onClick={() =>
                            onChange({
                              theme: tid,
                              ...(config.pureNotch ? { pureNotch: false } : {}),
                            })
                          }
                        >
                          <span className="prefs-swatch" style={{ background: swatchBg }}>
                            <span className="prefs-swatch-dot" style={{ background: t.accent }} />
                          </span>
                          <span className="prefs-theme-name">{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Liquid Glass Finish</div>
                    <div className="prefs-row-desc">Optical clarity and tint depth.</div>
                  </div>
                  <div className="prefs-seg">
                    {(['crystal', 'frosted', 'smoked'] as GlassFinish[]).map((fin) => (
                      <button
                        key={fin}
                        type="button"
                        aria-pressed={!config.pureNotch && config.theme === 'liquid-glass' && config.glassFinish === fin}
                        onClick={() =>
                          onChange({
                            glassFinish: fin,
                            theme: 'liquid-glass',
                            ...(config.pureNotch ? { pureNotch: false } : {}),
                          })
                        }
                      >
                        {fin[0].toUpperCase() + fin.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="prefs-group">
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Alignment</div>
                    <div className="prefs-row-desc">Horizontal edge placement.</div>
                  </div>
                  <div className="prefs-seg">
                    {(['left', 'center', 'right'] as IslandAlignment[]).map((al) => (
                      <button
                        key={al}
                        type="button"
                        aria-pressed={config.alignment === al}
                        onClick={() => onChange({ alignment: al })}
                      >
                        {al[0].toUpperCase() + al.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">
                      Vertical Position ({Math.min(maxVerticalOffset, Math.max(0, config.verticalOffsetPx ?? 0))} px
                      {(config.verticalOffsetPx ?? 0) <= 0
                        ? ' · Top edge'
                        : (config.verticalOffsetPx ?? 0) >= maxVerticalOffset
                          ? ' · Bottom edge'
                          : ''}
                      )
                    </div>
                  </div>
                  <div className="prefs-inline-flex">
                    <button
                      type="button"
                      className="prefs-mini-btn"
                      aria-label="Move island up"
                      disabled={(config.verticalOffsetPx ?? 0) <= 0}
                      onClick={() =>
                        onChange({
                          verticalOffsetPx: Math.max(0, (config.verticalOffsetPx ?? 0) - 24),
                        })
                      }
                    >
                      Up
                    </button>
                    <input
                      type="range"
                      className="prefs-slider"
                      min={0}
                      max={Math.max(1, maxVerticalOffset)}
                      value={Math.min(maxVerticalOffset, Math.max(0, config.verticalOffsetPx ?? 0))}
                      aria-label="Vertical screen position in pixels"
                      onChange={(e) =>
                        onChange({
                          verticalOffsetPx: Math.min(maxVerticalOffset, Math.max(0, Number(e.target.value))),
                        })
                      }
                    />
                    <button
                      type="button"
                      className="prefs-mini-btn"
                      aria-label="Move island down"
                      disabled={(config.verticalOffsetPx ?? 0) >= maxVerticalOffset}
                      onClick={() =>
                        onChange({
                          verticalOffsetPx: Math.min(maxVerticalOffset, (config.verticalOffsetPx ?? 0) + 24),
                        })
                      }
                    >
                      Down
                    </button>
                    <button
                      type="button"
                      className={`prefs-mini-btn ${(config.verticalOffsetPx ?? 0) === 0 && config.alignment === 'center' ? '' : 'accent'}`}
                      disabled={(config.verticalOffsetPx ?? 0) === 0 && config.alignment === 'center'}
                      onClick={() => onChange({ verticalOffsetPx: 0, alignment: 'center' })}
                    >
                      Default
                    </button>
                  </div>
                </div>

                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Motion & Scale ({Math.round(config.scale * 100)}%)</div>
                    <div className="prefs-row-desc">Spring physics and display size.</div>
                  </div>
                  <div className="prefs-inline-flex">
                    <div className="prefs-seg">
                      {(['fluid', 'balanced', 'battery'] as MotionMode[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          aria-pressed={config.motion === m}
                          onClick={() => onChange({ motion: m })}
                        >
                          {m[0].toUpperCase() + m.slice(1)}
                        </button>
                      ))}
                    </div>
                    <input
                      type="range"
                      className="prefs-slider"
                      style={{ maxWidth: 84 }}
                      min={85}
                      max={115}
                      value={Math.round(config.scale * 100)}
                      aria-label="Island scale percentage"
                      onChange={(e) => onChange({ scale: Number(e.target.value) / 100 })}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {section === 'notch' && (
            <>
              <div className="prefs-group">
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Notch Mode</div>
                    <div className="prefs-row-desc">
                      Normal shows music art, waveform, focus, and alerts while collapsed. Bezel Notch stays pure #000000 (185x32) with only a tiny dot when mic is active.
                    </div>
                  </div>
                  <div className="prefs-seg">
                    <button
                      type="button"
                      aria-pressed={config.shape === 'island'}
                      onClick={() => onChange({ shape: 'island', pureNotch: false })}
                    >
                      Capsule
                    </button>
                    <button
                      type="button"
                      aria-pressed={isNormalNotchActive}
                      onClick={() => onChange(NORMAL_NOTCH_PRESET)}
                    >
                      Normal Notch
                    </button>
                    <button
                      type="button"
                      aria-pressed={isBezelNotchActive}
                      onClick={() => onChange(BEZEL_NOTCH_PRESET)}
                    >
                      Bezel Notch
                    </button>
                  </div>
                </div>

                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Idle Pill Style</div>
                    <div className="prefs-row-desc">
                      Used on Capsule and Normal Notch when nothing is active.
                    </div>
                  </div>
                  <div className="prefs-seg">
                    {(['sensor', 'clock', 'mascot', 'minimal'] as IdleMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={config.idleMode === m}
                        onClick={() => onChange({ idleMode: m })}
                      >
                        {m[0].toUpperCase() + m.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="prefs-group">
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">24-hour Clock</div>
                    <div className="prefs-row-desc">Display time in 24-hour format.</div>
                  </div>
                  <PrefsSwitch
                    checked={config.use24hClock}
                    label="24-hour clock"
                    onToggle={() => onChange({ use24hClock: !config.use24hClock })}
                  />
                </div>
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Game Strip Telemetry</div>
                    <div className="prefs-row-desc">Show compact CPU, RAM, and GPU strip while collapsed.</div>
                  </div>
                  <PrefsSwitch
                    checked={config.gameStrip}
                    label="Game Strip"
                    onToggle={() => onChange({ gameStrip: !config.gameStrip })}
                  />
                </div>
              </div>

              <div className="prefs-group">
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Optical Glass Engine</div>
                    <div className="prefs-row-desc">
                      On Windows 10 (2004+) & 11, Liquid Glass samples the desktop behind the notch into a WebGL2 Fresnel rim shader. On Wayland it falls back to dark frosted glass.
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {section === 'music' && (
            <>
              <div className="prefs-group">
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Progress Bar Style</div>
                    <div className="prefs-row-desc">Pick from 14 live animated canvas timeline styles.</div>
                  </div>
                  <div className="prefs-bar-grid">
                    {BARS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        className="prefs-bar-card"
                        aria-pressed={config.barStyle === b.id}
                        onClick={() => onChange({ barStyle: b.id })}
                      >
                        <BarMiniPreview kind={b.id} accent={activeAccent} />
                        <span>{b.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="prefs-group">
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Collapsed Visualizer</div>
                    <div className="prefs-row-desc">Waveform next to album art.</div>
                  </div>
                  <div className="prefs-seg">
                    {(['pixels', 'bars'] as VisualizerStyle[]).map((v) => (
                      <button
                        key={v}
                        type="button"
                        aria-pressed={config.visualizer === v}
                        onClick={() => onChange({ visualizer: v })}
                      >
                        {v === 'pixels' ? 'Pixels' : 'Bars'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Album Tint</div>
                    <div className="prefs-row-desc">Blend ambient artwork colors behind Music controls.</div>
                  </div>
                  <PrefsSwitch
                    checked={config.albumTint}
                    label="Album tint"
                    onToggle={() => onChange({ albumTint: !config.albumTint })}
                  />
                </div>
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Synced Lyrics (LRCLIB)</div>
                    <div className="prefs-row-desc">Live inline lyric under the track title and split view.</div>
                  </div>
                  <PrefsSwitch
                    checked={config.enableLyrics}
                    label="Synced lyrics"
                    onToggle={() => onChange({ enableLyrics: !config.enableLyrics })}
                  />
                </div>
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">
                      Lyric Sync Offset ({(config.lyricOffsetSec ?? 1.5) > 0 ? `+${(config.lyricOffsetSec ?? 1.5).toFixed(2)}s` : `${(config.lyricOffsetSec ?? 1.5).toFixed(2)}s`})
                    </div>
                    <div className="prefs-row-desc">
                      Shift lyric timing ahead (+) or back (-) to match player or audio buffer delay.
                    </div>
                  </div>
                  <div className="prefs-inline-flex">
                    <button
                      type="button"
                      className="prefs-mini-btn"
                      aria-label="Delay lyrics 0.25s"
                      onClick={() =>
                        onChange({
                          lyricOffsetSec: Math.max(-3, Math.round(((config.lyricOffsetSec ?? 1.5) - 0.25) * 4) / 4),
                        })
                      }
                    >
                      -0.25s
                    </button>
                    <input
                      type="range"
                      className="prefs-slider"
                      min={-3}
                      max={3}
                      step={0.25}
                      value={config.lyricOffsetSec ?? 1.5}
                      aria-label="Lyric sync offset in seconds"
                      onChange={(e) => onChange({ lyricOffsetSec: Number(e.target.value) })}
                    />
                    <button
                      type="button"
                      className="prefs-mini-btn"
                      aria-label="Advance lyrics 0.25s"
                      onClick={() =>
                        onChange({
                          lyricOffsetSec: Math.min(3, Math.round(((config.lyricOffsetSec ?? 1.5) + 0.25) * 4) / 4),
                        })
                      }
                    >
                      +0.25s
                    </button>
                    <button
                      type="button"
                      className={`prefs-mini-btn ${(config.lyricOffsetSec ?? 1.5) === 1.5 ? '' : 'accent'}`}
                      disabled={(config.lyricOffsetSec ?? 1.5) === 1.5}
                      onClick={() => onChange({ lyricOffsetSec: 1.5 })}
                    >
                      Default
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {section === 'wellness' && (
            <>
              <div className="prefs-group">
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Prayer City</div>
                    <div className="prefs-row-desc">Offline solar elevation calculation.</div>
                  </div>
                  <select
                    className="compact-select"
                    aria-label="Prayer city setting"
                    value={config.prayerCity}
                    onChange={(e) => onChange({ prayerCity: e.target.value })}
                  >
                    {PRAYER_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Calculation Method</div>
                    <div className="prefs-row-desc">Regional Fajr & Isha angle preset.</div>
                  </div>
                  <div className="prefs-seg">
                    {(['Kemenag', 'MWL', 'ISNA'] as PrayerMethod[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={config.prayerMethod === m}
                        onClick={() => onChange({ prayerMethod: m })}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="prefs-group">
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Daily Water Goal</div>
                    <div className="prefs-row-desc">Hydration progress target.</div>
                  </div>
                  <div className="prefs-seg">
                    {[1500, 2000, 2500].map((ml) => (
                      <button
                        key={ml}
                        type="button"
                        aria-pressed={config.waterGoalMl === ml}
                        onClick={() => onChange({ waterGoalMl: ml })}
                      >
                        {(ml / 1000).toFixed(1)} L
                      </button>
                    ))}
                  </div>
                </div>
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Glass Size</div>
                    <div className="prefs-row-desc">Amount added per quick log tap.</div>
                  </div>
                  <div className="prefs-seg">
                    {[200, 250, 350].map((g) => (
                      <button
                        key={g}
                        type="button"
                        aria-pressed={config.waterGlassMl === g}
                        onClick={() => onChange({ waterGlassMl: g })}
                      >
                        +{g}ml
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {section === 'pages' && (
            <div className="prefs-group">
              {order.map((id, idx) => {
                const meta = ALL_TABS.find((t) => t.id === id);
                if (!meta) return null;
                const isHidden = hiddenSet.has(id);
                return (
                  <div key={id} className="prefs-page-row">
                    <span className={`prefs-page-name ${isHidden ? 'muted' : ''}`}>{meta.label}</span>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="mini-icon-btn"
                        disabled={idx === 0}
                        aria-label={`Move ${meta.label} up`}
                        onClick={() => moveTab(id, -1)}
                      >
                        <ChevronUpIcon size={13} />
                      </button>
                      <button
                        type="button"
                        className="mini-icon-btn"
                        disabled={idx === order.length - 1}
                        aria-label={`Move ${meta.label} down`}
                        onClick={() => moveTab(id, 1)}
                      >
                        <ChevronDownIcon size={13} />
                      </button>
                      <button
                        type="button"
                        className={`mini-icon-btn ${!isHidden ? 'active' : ''}`}
                        disabled={id === 'music'}
                        aria-label={isHidden ? `Show ${meta.label}` : `Hide ${meta.label}`}
                        title={id === 'music' ? 'Music stays visible' : isHidden ? 'Show tab' : 'Hide tab'}
                        onClick={() => toggleTabHidden(id)}
                      >
                        <EyeIcon size={13} off={isHidden} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {section === 'about' && (
            <>
              <div className="prefs-group">
                <div className="prefs-row inline">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Run on Windows Startup</div>
                    <div className="prefs-row-desc">
                      Launch automatically when you sign in (HKCU Run entry).
                    </div>
                  </div>
                  <PrefsSwitch
                    checked={autostart}
                    label="Run on Windows Startup"
                    onToggle={() => {
                      const next = !autostart;
                      bridge.setAutostart(next).then(setAutostart);
                    }}
                  />
                </div>
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Global Hotkeys</div>
                    <div className="prefs-row-desc">
                      Ctrl+Alt+N (Expand) · Ctrl+Alt+M (Mic Mute) · Ctrl+Alt+P (Play/Pause) · Ctrl+Alt+H (Hide)
                    </div>
                  </div>
                </div>
              </div>

              <div className="prefs-group">
                <div className="prefs-row">
                  <div className="prefs-row-copy">
                    <div className="prefs-row-title">Unsigned Binary Notice</div>
                    <div className="prefs-row-desc">
                      Local and community Windows installers are unsigned until code-signing is configured, so new PCs may show Defender SmartScreen on first launch. Verify SHA-256 checksums on GitHub Releases before running.
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  if (standalone) {
    return <div className="settings-standalone-root">{dialogBody}</div>;
  }

  return (
    <div className="settings-backdrop" onMouseDown={onClose}>
      {dialogBody}
    </div>
  );
};
