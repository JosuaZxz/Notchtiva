import React, { useState } from 'react';
import { ControlsState, SystemStats } from '../../types';

interface Props {
  controls: ControlsState;
  stats: SystemStats;
  gameStrip: boolean;
  onVolume: (v: number) => void;
  onToggleMute: () => void;
  onBrightness: (b: number) => void;
  onToggleRadio: (kind: 'wifi' | 'bluetooth' | 'night_light' | 'power') => void;
  onToggleGameStrip: () => void;
}

export const ControlsPanel: React.FC<Props> = ({
  controls,
  stats,
  gameStrip,
  onVolume,
  onToggleMute,
  onBrightness,
  onToggleRadio,
  onToggleGameStrip,
}) => {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="panel-stack">
      <div className="panel-header-row">
        <span className="panel-kicker">Quick Controls</span>
        <span className="panel-sub">{stats.displayServer}</span>
      </div>

      <div className="controls-sliders">
        <label className="control-slider-row">
          <span className="ctrl-label">Volume</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round((controls.muted ? 0 : controls.volume) * 100)}
            onChange={(e) => onVolume(Number(e.target.value) / 100)}
          />
          <span className="mono-time">{controls.muted ? 'Mute' : `${Math.round(controls.volume * 100)}%`}</span>
        </label>

        <label className="control-slider-row">
          <span className="ctrl-label">Bright</span>
          <input
            type="range"
            min={0}
            max={100}
            disabled={!controls.capabilities.brightness}
            value={controls.brightness ?? 75}
            onChange={(e) => onBrightness(Number(e.target.value))}
          />
          <span className="mono-time">
            {controls.brightness != null ? `${controls.brightness}%` : 'N/A'}
          </span>
        </label>
      </div>

      <div className="controls-grid">
        <button
          type="button"
          className={`ctrl-tile ${controls.muted ? 'active' : ''}`}
          onClick={onToggleMute}
        >
          {controls.muted ? 'Unmute Audio' : 'Mute Audio'}
        </button>
        <button
          type="button"
          className={`ctrl-tile ${controls.wifiEnabled ? 'active' : ''}`}
          onClick={() => {
            onToggleRadio('wifi');
            if (!controls.capabilities.wifi) setNotice('Opened system Wi-Fi settings.');
          }}
        >
          Wi-Fi
        </button>
        <button
          type="button"
          className={`ctrl-tile ${controls.bluetoothEnabled ? 'active' : ''}`}
          onClick={() => {
            onToggleRadio('bluetooth');
            if (!controls.capabilities.bluetooth) setNotice('Opened system Bluetooth settings.');
          }}
        >
          Bluetooth
        </button>
        <button
          type="button"
          className={`ctrl-tile ${gameStrip ? 'active' : ''}`}
          onClick={onToggleGameStrip}
        >
          Game Strip {gameStrip ? 'On' : 'Off'}
        </button>
      </div>

      {!controls.capabilities.brightness && (
        <p className="panel-hint">
          Direct display brightness requires a laptop panel, DDC/CI monitor, or brightnessctl on Linux.
        </p>
      )}
      {notice && <p className="panel-hint">{notice}</p>}
    </div>
  );
};
