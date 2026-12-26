import React, { useState } from 'react';
import { ReminderItem } from '../../types';
import { BellIcon, CheckIcon } from '../Icons';

interface Props {
  reminders: ReminderItem[];
  notifications: Array<{ id: string; title: string; body: string; timeLabel: string }>;
  onAddReminder: (title: string, minutes: number) => void;
  onSnoozeReminder: (id: string) => void;
  onDoneReminder: (id: string) => void;
  onClearNotifications: () => void;
}

const PRESETS = [
  { label: 'Stretch', mins: 15 },
  { label: 'Eyes', mins: 20 },
  { label: 'Water', mins: 30 },
];

export const NotificationsPanel: React.FC<Props> = ({
  reminders,
  notifications,
  onAddReminder,
  onSnoozeReminder,
  onDoneReminder,
  onClearNotifications,
}) => {
  const [title, setTitle] = useState('');
  const [mins, setMins] = useState(15);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddReminder(title.trim(), Math.max(1, mins));
    setTitle('');
  };

  const now = Date.now();
  const activeReminders = reminders.filter((r) => !r.done);

  return (
    <div className="zen-panel">
      <form className="zen-field" onSubmit={submit}>
        <BellIcon size={12} />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Remind me..."
          aria-label="Reminder text"
        />
        <select
          value={mins}
          onChange={(e) => setMins(Number(e.target.value))}
          className="zen-select bare"
          aria-label="Minutes until reminder"
        >
          <option value={5}>5m</option>
          <option value={15}>15m</option>
          <option value={30}>30m</option>
          <option value={60}>1h</option>
        </select>
        <button type="submit" className="zen-cta solid sm">
          Set
        </button>
      </form>

      <div className="zen-list">
        {activeReminders.map((r) => {
          const leftMin = Math.ceil((r.dueAtMs - now) / 60000);
          const due = leftMin <= 0;
          return (
            <div key={r.id} className={`zen-row ${due ? 'due' : ''}`}>
              <span className="zen-row-main">
                <strong>{r.title}</strong>
                <span className="zen-row-meta">{due ? 'now' : `${leftMin}m`}</span>
              </span>
              <div className="zen-mini-acts">
                <button type="button" className="zen-text-btn" onClick={() => onSnoozeReminder(r.id)}>
                  +10m
                </button>
                <button
                  type="button"
                  className="zen-icon-ghost sm lit-emerald"
                  aria-label={`Mark ${r.title} done`}
                  onClick={() => onDoneReminder(r.id)}
                >
                  <CheckIcon size={11} />
                </button>
              </div>
            </div>
          );
        })}

        {notifications.map((n) => (
          <div key={n.id} className="zen-row muted">
            <span className="zen-row-main">
              <strong>{n.title}</strong>
              <span className="zen-row-meta">{n.timeLabel}</span>
            </span>
          </div>
        ))}

        {activeReminders.length === 0 && notifications.length === 0 ? (
          <div className="zen-empty-chips">
            {PRESETS.map((q) => (
              <button
                key={q.label}
                type="button"
                className="zen-ghost-chip"
                onClick={() => onAddReminder(q.label, q.mins)}
              >
                {q.label} {q.mins}m
              </button>
            ))}
          </div>
        ) : (
          notifications.length > 0 && (
            <button type="button" className="zen-text-btn end" onClick={onClearNotifications}>
              Clear
            </button>
          )
        )}
      </div>
    </div>
  );
};
