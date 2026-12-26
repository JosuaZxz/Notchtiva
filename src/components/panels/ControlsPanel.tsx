import React from 'react';
import { ControlsState, SystemStats } from '../../types';
import {
  AwakeIcon,
  BluetoothIcon,
  GamepadIcon,
  MoonIcon,
  SunIcon,
  VolumeIcon,
  WifiIcon,
} from '../Icons';

interface Props {
  controls: ControlsState;
  stats: SystemStats;
  gameStrip: boolean;
  onVolume: (v: number) => void;
  onToggleMute: () => void;
  onBrightness: (b: number) => void;
  onToggleRadio: (kind: 'wifi' | 'bluetooth' | 'night_light' | 'power') => void;
  onToggleKeepAwake: () => void;
  onToggleGameStrip: () => void;
}

export const ControlsPanel: React.FC<Props> = ({
  controls,
  gameStrip,
  onVolume,
  onToggleMute,
  onBrightness,
  onToggleRadio,
  onToggleKeepAwake,
  onToggleGameStrip,
}) => {
  const volPct = Math.round((controls.muted ? 0 : controls.volume) * 100);
  const brightPct = controls.brightness ?? 75;

  return (
    <div className="zen-panel zen-controls">
      <div className="zen-sliders">
        <div className="zen-capsule">
          <div className="zen-cap-fill" style={{ width: `${Math.max(volPct, controls.muted ? 0 : 8)}%` }} />
          <span className={`zen-cap-icon ${volPct > 18 ? 'dark' : ''}`} aria-hidden="true">
            <VolumeIcon size={13} muted={controls.muted} />
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={volPct}
            aria-label="Master volume"
            className="zen-cap-input"
            onChange={(e) => onVolume(Number(e.target.value) / 100)}
          />
          <span className={`zen-cap-val ${volPct > 86 ? 'dark' : ''}`}>
            {controls.muted ? '0%' : `${volPct}%`}
          </span>
        </div>

        <div className={`zen-capsule ${!controls.capabilities.brightness ? 'dim' : ''}`}>
          <div
            className="zen-cap-fill"
            style={{ width: `${controls.capabilities.brightness ? Math.max(brightPct, 8) : 0}%` }}
          />
          <span
            className={`zen-cap-icon ${controls.capabilities.brightness && brightPct > 18 ? 'dark' : ''}`}
            aria-hidden="true"
          >
            <SunIcon size={13} />
          </span>
          <input
            type="range"
            min={0}
            max={100}
            disabled={!controls.capabilities.brightness}
            value={brightPct}
            aria-label="Display brightness"
            className="zen-cap-input"
            onChange={(e) => onBrightness(Number(e.target.value))}
          />
          <span
            className={`zen-cap-val ${controls.capabilities.brightness && brightPct > 86 ? 'dark' : ''}`}
          >
            {controls.brightness != null ? `${controls.brightness}%` : 'N/A'}
          </span>
        </div>
      </div>

      <div className="zen-cc-grid">
        <button
          type="button"
          className={`zen-cc-btn ${controls.keepAwake ? 'on amber' : ''}`}
          aria-pressed={controls.keepAwake}
          title={controls.keepAwake ? 'Keep Awake is on' : 'Keep Awake'}
          onClick={onToggleKeepAwake}
        >
          <span className="zen-cc-ico">
            <AwakeIcon size={13} />
          </span>
          <span>Awake</span>
        </button>

        <button
          type="button"
          className={`zen-cc-btn ${controls.muted ? 'on coral' : ''}`}
          aria-pressed={controls.muted}
          title={controls.muted ? 'Unmute audio' : 'Mute audio'}
          onClick={onToggleMute}
        >
          <span className="zen-cc-ico">
            <VolumeIcon size={13} muted={controls.muted} />
          </span>
          <span>Audio</span>
        </button>

        <button
          type="button"
          className={`zen-cc-btn ${controls.wifiEnabled ? 'on sky' : ''}`}
          title="Wi-Fi"
          onClick={() => onToggleRadio('wifi')}
        >
          <span className="zen-cc-ico">
            <WifiIcon size={13} />
          </span>
          <span>Wi-Fi</span>
        </button>

        <button
          type="button"
          className={`zen-cc-btn ${controls.bluetoothEnabled ? 'on sky' : ''}`}
          title="Bluetooth"
          onClick={() => onToggleRadio('bluetooth')}
        >
          <span className="zen-cc-ico">
            <BluetoothIcon size={13} />
          </span>
          <span>BT</span>
        </button>

        <button
          type="button"
          className="zen-cc-btn"
          title="Night Light settings"
          onClick={() => onToggleRadio('night_light')}
        >
          <span className="zen-cc-ico">
            <MoonIcon size={13} />
          </span>
          <span>Night</span>
        </button>

        <button
          type="button"
          className={`zen-cc-btn ${gameStrip ? 'on emerald' : ''}`}
          aria-pressed={gameStrip}
          title={gameStrip ? 'Game HUD on' : 'Game HUD off'}
          onClick={onToggleGameStrip}
        >
          <span className="zen-cc-ico">
            <GamepadIcon size={13} />
          </span>
          <span>HUD</span>
        </button>
      </div>
    </div>
  );
};
