import React, { useEffect, useMemo, useState } from 'react';
import { PrayerMethod, SystemStats, TodoItem, WaterLog } from '../../types';
import { computePrayerSnapshot, PRAYER_CITIES } from '../../lib/prayer';
import {
  BellIcon,
  CheckIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  ResetIcon,
  TrashIcon,
  WaterDropIcon,
} from '../Icons';
import { RadialRing } from '../PanelPrimitives';

interface Props {
  stats: SystemStats;
  todos: TodoItem[];
  focusSecLeft: number;
  focusRunning: boolean;
  focusRound: number;
  use24hClock: boolean;
  enableWeather: boolean;
  weatherCity: string;
  prayerCity: string;
  prayerMethod: PrayerMethod;
  prayerPauseMedia: boolean;
  waterLog: WaterLog;
  waterGoalMl: number;
  waterGlassMl: number;
  waterReminderOn: boolean;
  onToggleFocus: () => void;
  onResetFocus: (mins: number, round?: number) => void;
  onSelectFocusRound: (round: number) => void;
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onRemoveTodo: (id: string) => void;
  onEnableWeather: (city: string) => void;
  onChangePrayerCity: (city: string) => void;
  onTogglePrayerPause: () => void;
  onDrinkWater: (ml: number) => void;
  onUndoWater: (ml: number) => void;
  onToggleWaterReminder: () => void;
}

interface WeatherSnapshot {
  tempC: number;
  label: string;
  city: string;
}

type WidgetSubTab = 'focus' | 'prayer' | 'water' | 'tasks' | 'today';

const FOCUS_ROUNDS = [
  { id: 1, label: '1', mins: 25 },
  { id: 2, label: '2', mins: 25 },
  { id: 3, label: '3', mins: 25 },
  { id: 4, label: '4', mins: 25 },
  { id: 5, label: 'Long', mins: 15 },
];

const WEEK_INITIALS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function getWeekDays(now: Date): Array<{ initial: string; dayNum: number; isToday: boolean }> {
  const day = now.getDay();
  const offsetToMon = (day + 6) % 7;
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() - offsetToMon);
  return WEEK_INITIALS.map((initial, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    return { initial, dayNum: d.getDate(), isToday: idx === offsetToMon };
  });
}

function quadBezierPoint(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
): { x: number; y: number } {
  const c = Math.max(0, Math.min(1, t));
  const inv = 1 - c;
  return {
    x: inv * inv * x0 + 2 * inv * c * cx + c * c * x1,
    y: inv * inv * y0 + 2 * inv * c * cy + c * c * y1,
  };
}

export const WidgetsPanel: React.FC<Props> = ({
  stats,
  todos,
  focusSecLeft,
  focusRunning,
  focusRound,
  use24hClock,
  enableWeather,
  weatherCity,
  prayerCity,
  prayerMethod,
  prayerPauseMedia,
  waterLog,
  waterGoalMl,
  waterGlassMl,
  waterReminderOn,
  onToggleFocus,
  onResetFocus,
  onSelectFocusRound,
  onAddTodo,
  onToggleTodo,
  onRemoveTodo,
  onEnableWeather,
  onChangePrayerCity,
  onTogglePrayerPause,
  onDrinkWater,
  onUndoWater,
  onToggleWaterReminder,
}) => {
  const [subTab, setSubTab] = useState<WidgetSubTab>('focus');
  const [todoText, setTodoText] = useState('');
  const [addingTask, setAddingTask] = useState(false);
  const [cityInput, setCityInput] = useState(weatherCity || 'Jakarta');
  const [editingWeather, setEditingWeather] = useState(false);
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [weatherState, setWeatherState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!enableWeather || !weatherCity.trim()) {
      setWeather(null);
      return;
    }
    let cancelled = false;
    setWeatherState('loading');
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(weatherCity)}&count=1`)
      .then((r) => r.json())
      .then((geo) => {
        const hit = geo?.results?.[0];
        if (!hit) throw new Error('City not found');
        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${hit.latitude}&longitude=${hit.longitude}&current=temperature_2m,weather_code`,
        )
          .then((r) => r.json())
          .then((w) => ({
            tempC: Math.round(w.current.temperature_2m),
            label: weatherCodeLabel(w.current.weather_code),
            city: hit.name,
          }));
      })
      .then((snap) => {
        if (!cancelled) {
          setWeather(snap);
          setWeatherState('idle');
        }
      })
      .catch(() => {
        if (!cancelled) setWeatherState('error');
      });
    return () => {
      cancelled = true;
    };
  }, [enableWeather, weatherCity]);

  const clockStr = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: !use24hClock,
  });
  const weekDays = useMemo(() => getWeekDays(now), [now]);

  const roundTotalSec = (focusRound === 5 ? 15 : 25) * 60;
  const roundProgress = Math.max(0, Math.min(1, 1 - focusSecLeft / roundTotalSec));
  const fm = Math.floor(focusSecLeft / 60);
  const fs = focusSecLeft % 60;
  const focusStr = `${fm < 10 ? '0' : ''}${fm}:${fs < 10 ? '0' : ''}${fs}`;
  const finishTimeStr = new Date(now.getTime() + focusSecLeft * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: !use24hClock,
  });
  const playheadPct = Math.min(
    100,
    Math.max(0, ((Math.min(focusRound, 5) - 1 + (focusRound < 5 ? roundProgress : 0)) / 4) * 100),
  );

  const doneCount = todos.filter((t) => t.done).length;
  const openCount = todos.length - doneCount;

  const prayer = computePrayerSnapshot(prayerCity, prayerMethod, now);
  const sunPos = quadBezierPoint(prayer.dayProgress, 10, 62, 95, -14, 180, 62);

  const waterHours = [9, 11, 13, 15, 17, 19, 21];

  const heroStat =
    stats.batteryPercent != null
      ? {
          value: stats.batteryPercent,
          label: stats.batteryCharging ? 'Charging' : 'Battery',
          big: `${stats.batteryPercent}%`,
          color: stats.batteryCharging ? '#6EE7B7' : '#F2A93B',
        }
      : stats.gpuPercent != null
        ? {
            value: Math.round(stats.gpuPercent),
            label: 'GPU',
            big: `${Math.round(stats.gpuPercent)}%`,
            color: '#B7A2FF',
          }
        : {
            value: Math.round(stats.cpuPercent),
            label: 'CPU',
            big: `${Math.round(stats.cpuPercent)}%`,
            color: '#7AC7FF',
          };

  return (
    <div className="zen-panel">
      <div className="zen-top-row">
        <div className="zen-tabs" role="tablist" aria-label="Widgets pages">
          {([
            { id: 'focus', label: 'Focus' },
            { id: 'prayer', label: 'Prayer' },
            { id: 'water', label: 'Water' },
            { id: 'tasks', label: 'Tasks' },
            { id: 'today', label: 'Today' },
          ] as Array<{ id: WidgetSubTab; label: string }>).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={subTab === tab.id}
              className={`zen-tab ${subTab === tab.id ? 'on' : ''}`}
              onClick={() => setSubTab(tab.id)}
            >
              {tab.label}
              {tab.id === 'focus' && focusRunning && <span className="zen-tab-dot violet" />}
            </button>
          ))}
        </div>
        <span className="zen-clock">{clockStr}</span>
      </div>

      <div key={subTab} className="zen-body sub-morph">
        {subTab === 'focus' && (
          <div className="zen-focus">
            <div className="zen-focus-left">
              <div className="zen-big-num">{focusStr}</div>
              <span className="zen-sub">{focusRunning ? finishTimeStr : `Round ${focusRound === 5 ? 'break' : focusRound}`}</span>
            </div>

            <div className="zen-focus-right">
              <div className="zen-rail-block">
                <div className="zen-rail">
                  <div className="zen-rail-fill" style={{ width: `${playheadPct}%` }} />
                  <div className="zen-rail-orb" style={{ left: `${playheadPct}%` }} aria-hidden="true" />
                </div>
                <div className="zen-rail-labels">
                  {FOCUS_ROUNDS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`zen-round-btn ${focusRound === r.id ? 'on' : ''}`}
                      onClick={() => onSelectFocusRound(r.id)}
                      title={r.id === 5 ? 'Long break (15m)' : `Focus round ${r.id}`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="zen-actions">
                <button
                  type="button"
                  className={`zen-cta ${focusRunning ? 'soft' : 'solid'}`}
                  onClick={onToggleFocus}
                >
                  {focusRunning ? <PauseIcon size={10} /> : <PlayIcon size={10} />}
                  <span>{focusRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  type="button"
                  className="zen-icon-ghost"
                  aria-label="Reset timer"
                  title="Reset"
                  onClick={() => onResetFocus(focusRound === 5 ? 15 : 25)}
                >
                  <ResetIcon size={13} />
                </button>
              </div>
            </div>
          </div>
        )}

        {subTab === 'prayer' && (
          <div className="zen-prayer">
            <div className="zen-prayer-left">
              <div className="zen-big-word">{prayer.next.label}</div>
              <div className="zen-inline-meta">
                <span className="zen-num-bright">{prayer.next.timeText}</span>
                <span className="zen-sub">{prayer.countdownText}</span>
              </div>
              <div className="zen-prayer-controls">
                <select
                  value={prayer.city}
                  aria-label="Prayer city"
                  className="zen-select"
                  onChange={(e) => onChangePrayerCity(e.target.value)}
                >
                  {PRAYER_CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={`zen-icon-ghost ${prayerPauseMedia ? 'lit-amber' : ''}`}
                  aria-pressed={prayerPauseMedia}
                  aria-label="Auto-pause media at prayer time"
                  title={prayerPauseMedia ? 'Auto-pause on' : 'Auto-pause off'}
                  onClick={onTogglePrayerPause}
                >
                  <BellIcon size={12} off={!prayerPauseMedia} />
                </button>
              </div>
            </div>

            <div className="zen-prayer-right">
              <svg viewBox="0 0 190 70" className="zen-arc" aria-hidden="true">
                <defs>
                  <linearGradient id="zSolar" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7AC7FF" />
                    <stop offset="100%" stopColor="#FFE399" />
                  </linearGradient>
                  <radialGradient id="zHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(255,227,153,0.68)" />
                    <stop offset="100%" stopColor="rgba(255,227,153,0)" />
                  </radialGradient>
                </defs>
                <line x1="6" y1="62" x2="184" y2="62" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
                <path d="M 10 62 Q 95 -14 180 62" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                <path
                  d="M 10 62 Q 95 -14 180 62"
                  fill="none"
                  stroke="url(#zSolar)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="215"
                  strokeDashoffset={Math.round(215 * (1 - prayer.dayProgress))}
                />
                {prayer.items.map((item, idx) => {
                  const pt = quadBezierPoint(idx / (prayer.items.length - 1), 10, 62, 95, -14, 180, 62);
                  const isNext = item.id === prayer.next.id;
                  return (
                    <circle
                      key={item.id}
                      cx={pt.x}
                      cy={pt.y}
                      r={isNext ? 2.8 : 1.8}
                      fill={isNext ? '#000' : 'rgba(255,255,255,0.38)'}
                      stroke={isNext ? '#FFE399' : 'none'}
                      strokeWidth={isNext ? 1.4 : 0}
                    />
                  );
                })}
                <circle cx={sunPos.x} cy={sunPos.y} r="8" fill="url(#zHalo)" />
                <circle cx={sunPos.x} cy={sunPos.y} r="3.4" fill="#FFF3C8" />
              </svg>
              <div className="zen-pt-row">
                {prayer.items.map((item) => (
                  <span
                    key={item.id}
                    className={`zen-pt ${item.id === prayer.next.id ? 'on' : ''}`}
                    title={`${item.label} ${item.timeText}`}
                  >
                    {item.timeText}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {subTab === 'water' && (
          <div className="zen-water">
            <div className="zen-water-left">
              <div className="zen-water-num">
                <strong>{(waterLog.totalMl / 1000).toFixed(2)}</strong>
                <span>/ {(waterGoalMl / 1000).toFixed(1)} L</span>
              </div>
              <div className="zen-actions">
                <button type="button" className="zen-cta aqua" onClick={() => onDrinkWater(waterGlassMl)}>
                  <WaterDropIcon size={11} filled />
                  <span>+{waterGlassMl}</span>
                </button>
                <button
                  type="button"
                  className="zen-icon-ghost"
                  disabled={waterLog.totalMl <= 0}
                  aria-label="Undo last drink"
                  title="Undo"
                  onClick={() => onUndoWater(waterGlassMl)}
                >
                  <ResetIcon size={12} />
                </button>
                <button
                  type="button"
                  className={`zen-icon-ghost ${waterReminderOn ? 'lit-aqua' : ''}`}
                  aria-pressed={waterReminderOn}
                  aria-label="Water reminders"
                  title={waterReminderOn ? 'Alerts on' : 'Alerts off'}
                  onClick={onToggleWaterReminder}
                >
                  <BellIcon size={12} off={!waterReminderOn} />
                </button>
              </div>
            </div>

            <div className="zen-water-bars" aria-label="Hourly water intake">
              {waterHours.map((hr) => {
                const ml = (waterLog.hourlyMl[hr] || 0) + (waterLog.hourlyMl[hr + 1] || 0);
                const hPct = Math.min(100, Math.round((ml / 400) * 100));
                return (
                  <div
                    key={hr}
                    className="zen-wcol"
                    title={`${String(hr).padStart(2, '0')}:00 · ${ml} ml`}
                  >
                    <div className="zen-wtrack">
                      <div className="zen-wfill" style={{ height: `${hPct}%` }} />
                    </div>
                    <span>{String(hr).padStart(2, '0')}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {subTab === 'tasks' && (
          <div className="zen-tasks">
            <div className="zen-tasks-left">
              <div className="zen-big-num ratio">
                {doneCount}
                <span>/{todos.length}</span>
              </div>
              {addingTask ? (
                <form
                  className="zen-task-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!todoText.trim()) return;
                    onAddTodo(todoText.trim());
                    setTodoText('');
                    setAddingTask(false);
                  }}
                >
                  <input
                    autoFocus
                    type="text"
                    value={todoText}
                    onChange={(e) => setTodoText(e.target.value)}
                    placeholder="Task..."
                    className="zen-input"
                    aria-label="New task"
                  />
                  <button type="submit" className="zen-cta solid sm">
                    Add
                  </button>
                </form>
              ) : (
                <button type="button" className="zen-cta soft" onClick={() => setAddingTask(true)}>
                  <PlusIcon size={11} />
                  <span>New</span>
                </button>
              )}
            </div>

            <div className="zen-tasks-list">
              {todos.length === 0 ? (
                <span className="zen-sub centered">Clear</span>
              ) : (
                todos.map((t) => (
                  <div key={t.id} className={`zen-task-item ${t.done ? 'done' : ''}`}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={t.done}
                      className="zen-task-check"
                      onClick={() => onToggleTodo(t.id)}
                    >
                      <span className={`zen-circle ${t.done ? 'on' : ''}`}>
                        {t.done && <CheckIcon size={9} />}
                      </span>
                      <span className={t.done ? 'done-text' : ''}>{t.text}</span>
                    </button>
                    <button
                      type="button"
                      className="zen-hover-x"
                      aria-label={`Delete ${t.text}`}
                      onClick={() => onRemoveTodo(t.id)}
                    >
                      <TrashIcon size={11} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {subTab === 'today' && (
          <div className="zen-today">
            <div className="zen-today-left">
              <div className="zen-week">
                {weekDays.map((d, idx) => (
                  <div key={`${d.initial}-${idx}`} className={`zen-day ${d.isToday ? 'on' : ''}`}>
                    <span>{d.initial}</span>
                    <strong>{d.dayNum}</strong>
                  </div>
                ))}
              </div>
              <div className="zen-today-foot">
                <button type="button" className="zen-text-btn" onClick={() => setSubTab('tasks')}>
                  {openCount > 0 ? `${openCount} open` : todos.length > 0 ? 'All done' : 'No tasks'}
                </button>
                {editingWeather ? (
                  <form
                    className="zen-wform"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!cityInput.trim()) return;
                      onEnableWeather(cityInput.trim());
                      setEditingWeather(false);
                    }}
                  >
                    <input
                      autoFocus
                      type="text"
                      value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      placeholder="City"
                      className="zen-input sm"
                      aria-label="Weather city"
                    />
                  </form>
                ) : (
                  <button type="button" className="zen-text-btn" onClick={() => setEditingWeather(true)}>
                    {enableWeather && weather && weatherState === 'idle'
                      ? `${weather.tempC}° ${weather.city}`
                      : 'Weather'}
                  </button>
                )}
              </div>
            </div>

            <div className="zen-today-right" title={`CPU ${Math.round(stats.cpuPercent)}%`}>
              <RadialRing
                value={heroStat.value}
                size={52}
                strokeWidth={4}
                color={heroStat.color}
                trackColor="rgba(255,255,255,0.1)"
              />
              <div className="zen-stat-txt">
                <strong>{heroStat.big}</strong>
                <span>{heroStat.label}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function weatherCodeLabel(code: number): string {
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Cloudy';
  if (code >= 51 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 95) return 'Storm';
  return 'Mild';
}
