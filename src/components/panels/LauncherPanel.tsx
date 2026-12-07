import React, { useState } from 'react';
import { AppShortcut } from '../../types';
import { bridge } from '../../lib/bridge';

interface Props {
  shortcuts: AppShortcut[];
  onAddShortcut: (name: string, target: string) => void;
  onRemoveShortcut: (id: string) => void;
}

export const LauncherPanel: React.FC<Props> = ({ shortcuts, onAddShortcut, onRemoveShortcut }) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [pickedHex, setPickedHex] = useState<string | null>(null);

  const runCapture = async (mode: 'screenshot' | 'snip' | 'record') => {
    try {
      const msg = await bridge.triggerCapture(mode);
      setFeedback(msg);
    } catch (e) {
      setFeedback(String(e));
    }
  };

  const runColorPicker = async () => {
    try {
      const hex = await bridge.pickColorAtCursor();
      if (hex.startsWith('#')) setPickedHex(hex);
      setFeedback(`Sampled ${hex}`);
    } catch (e) {
      setFeedback(String(e));
    }
  };

  return (
    <div className="panel-stack">
      <div className="capture-row">
        <button type="button" className="capture-btn" onClick={() => runCapture('screenshot')}>
          Screenshot
        </button>
        <button type="button" className="capture-btn" onClick={() => runCapture('snip')}>
          Snip
        </button>
        <button type="button" className="capture-btn" onClick={runColorPicker}>
          {pickedHex ? (
            <span className="hex-inline">
              <span className="swatch-dot" style={{ background: pickedHex }} />
              {pickedHex}
            </span>
          ) : (
            'Eyedropper'
          )}
        </button>
      </div>

      <div className="site-grid">
        {shortcuts.slice(0, 6).map((sc) => (
          <div key={sc.id} className="site-tile">
            <button
              type="button"
              className="site-open-btn"
              onClick={() => bridge.launchTarget(sc.target).catch((e) => setFeedback(String(e)))}
            >
              <span className="site-dot">{sc.name.slice(0, 1).toUpperCase()}</span>
              <span className="site-name">{sc.name}</span>
            </button>
            <button
              type="button"
              className="site-del-btn"
              aria-label={`Remove ${sc.name}`}
              onClick={() => onRemoveShortcut(sc.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {shortcuts.length < 6 && (
        <form
          className="inline-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !target.trim()) return;
            onAddShortcut(name.trim(), target.trim());
            setName('');
            setTarget('');
          }}
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="App name"
            className="compact-input short"
            aria-label="Shortcut app name"
          />
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="Command, exe, or URL"
            className="compact-input"
            aria-label="Shortcut command or URL"
          />
          <button type="submit" className="chip-btn primary">
            Add
          </button>
        </form>
      )}
      {feedback && <p className="panel-hint">{feedback}</p>}
    </div>
  );
};
