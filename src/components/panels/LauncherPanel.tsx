import React, { useEffect, useRef, useState } from 'react';
import { AppShortcut } from '../../types';
import { bridge } from '../../lib/bridge';
import { EyedropperIcon, PlusIcon, RecordIcon, ScissorsIcon, TrashIcon } from '../Icons';

interface Props {
  shortcuts: AppShortcut[];
  onAddShortcut: (name: string, target: string) => void;
  onRemoveShortcut: (id: string) => void;
}

const APP_TINTS = ['#7AC7FF', '#6EE7B7', '#B7A2FF', '#F2A93B', '#FF8FB1', '#FF9F68'];

export const LauncherPanel: React.FC<Props> = ({ shortcuts, onAddShortcut, onRemoveShortcut }) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [pickedHex, setPickedHex] = useState<string | null>(null);
  const [pickerCountdown, setPickerCountdown] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearInterval(timerRef.current);
    };
  }, []);

  const runCapture = async (mode: 'snip' | 'record') => {
    try {
      setFeedback(await bridge.triggerCapture(mode));
    } catch (e) {
      setFeedback(String(e));
    }
  };

  const startDelayedColorPicker = () => {
    if (pickerCountdown != null) {
      if (timerRef.current != null) window.clearInterval(timerRef.current);
      timerRef.current = null;
      setPickerCountdown(null);
      return;
    }
    setPickerCountdown(2);
    let left = 2;
    timerRef.current = window.setInterval(async () => {
      left -= 1;
      if (left > 0) {
        setPickerCountdown(left);
        return;
      }
      if (timerRef.current != null) window.clearInterval(timerRef.current);
      timerRef.current = null;
      setPickerCountdown(null);
      try {
        const hex = await bridge.pickColorAtCursor();
        if (hex.startsWith('#')) {
          setPickedHex(hex);
          setFeedback(hex);
        } else {
          setFeedback(hex);
        }
      } catch (e) {
        setFeedback(String(e));
      }
    }, 950);
  };

  return (
    <div className="zen-panel zen-launcher">
      <div className="zen-tools-row">
        <button type="button" className="zen-quiet-pill lg" onClick={() => runCapture('snip')}>
          <ScissorsIcon size={13} />
          <span>Snip</span>
        </button>
        <button type="button" className="zen-quiet-pill lg" onClick={() => runCapture('record')}>
          <RecordIcon size={13} />
          <span>Record</span>
        </button>
        <button
          type="button"
          className={`zen-quiet-pill lg ${pickerCountdown != null ? 'amber' : ''}`}
          onClick={startDelayedColorPicker}
        >
          {pickedHex && pickerCountdown == null ? (
            <span className="swatch-dot" style={{ background: pickedHex }} />
          ) : (
            <EyedropperIcon size={13} />
          )}
          <span>{pickerCountdown != null ? `${pickerCountdown}s` : pickedHex || 'Color'}</span>
        </button>
      </div>

      {showAddForm ? (
        <form
          className="zen-task-form row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !target.trim()) return;
            onAddShortcut(name.trim(), target.trim());
            setName('');
            setTarget('');
            setShowAddForm(false);
          }}
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="zen-input sm"
            aria-label="Shortcut app name"
          />
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="exe or URL"
            className="zen-input"
            aria-label="Shortcut command or URL"
          />
          <button type="submit" className="zen-cta solid sm">
            Add
          </button>
          <button type="button" className="zen-hover-x always" onClick={() => setShowAddForm(false)}>
            ×
          </button>
        </form>
      ) : (
        <div className="zen-tile-grid">
          {shortcuts.slice(0, 5).map((sc, i) => {
            const tint = APP_TINTS[i % APP_TINTS.length];
            return (
              <div key={sc.id} className="zen-site-tile">
                <button
                  type="button"
                  className="zen-site-open"
                  onClick={() => bridge.launchTarget(sc.target).catch((e) => setFeedback(String(e)))}
                >
                  <span className="zen-site-monogram" style={{ color: tint, background: `${tint}20` }}>
                    {sc.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="zen-site-name">{sc.name}</span>
                </button>
                <button
                  type="button"
                  className="zen-tile-hover"
                  aria-label={`Remove ${sc.name}`}
                  onClick={() => onRemoveShortcut(sc.id)}
                >
                  <TrashIcon size={10} />
                </button>
              </div>
            );
          })}
          {shortcuts.length < 6 && (
            <button
              type="button"
              className={`zen-site-add ${shortcuts.length % 3 === 0 ? 'full' : ''}`}
              onClick={() => setShowAddForm(true)}
            >
              <PlusIcon size={11} />
              <span>Add</span>
            </button>
          )}
        </div>
      )}

      {feedback && <span className="zen-sub centered-line">{feedback}</span>}
    </div>
  );
};
