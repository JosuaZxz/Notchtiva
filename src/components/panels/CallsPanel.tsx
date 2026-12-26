import React, { useState } from 'react';
import { AudioState } from '../../types';
import { MicIcon, PulseBarsIcon, VolumeIcon } from '../Icons';

interface Props {
  audio: AudioState;
  callSec: number;
  onToggleMic: () => void;
  onToggleSpeaker: () => void;
}

function fmtCall(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export const CallsPanel: React.FC<Props> = ({ audio, callSec, onToggleMic, onToggleSpeaker }) => {
  const [toneStatus, setToneStatus] = useState<string | null>(null);

  const playTestTone = () => {
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 587.33;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.34);
      setToneStatus('OK');
      window.setTimeout(() => setToneStatus(null), 1600);
    } catch {
      setToneStatus('Blocked');
    }
  };

  const stateClass = !audio.micSupported ? 'off' : audio.micMuted ? 'muted' : 'live';
  const stateWord = !audio.micSupported
    ? 'No mic'
    : audio.micMuted
      ? 'Muted'
      : audio.micActive
        ? `${audio.micAppName || 'Call'} · ${fmtCall(callSec)}`
        : 'Live';

  return (
    <div className="zen-panel zen-calls">
      <button
        type="button"
        className={`zen-mic-row ${stateClass}`}
        disabled={!audio.micSupported}
        title="Ctrl+Alt+M to toggle anywhere"
        onClick={onToggleMic}
      >
        <span className={`zen-mic-dot ${stateClass}`}>
          <MicIcon size={16} muted={audio.micMuted || !audio.micSupported} />
        </span>
        <span className="zen-mic-word">{stateWord}</span>
        {audio.micSupported && <span className="zen-key">Ctrl+Alt+M</span>}
      </button>

      <div className="zen-calls-pair">
        <button
          type="button"
          className={`zen-quiet-pill ${audio.masterMuted ? 'coral' : ''}`}
          onClick={onToggleSpeaker}
        >
          <VolumeIcon size={13} muted={audio.masterMuted} />
          <span>{audio.masterMuted ? 'Muted' : `${Math.round(audio.masterVolume * 100)}%`}</span>
        </button>

        <button type="button" className="zen-quiet-pill" onClick={playTestTone}>
          <PulseBarsIcon size={13} />
          <span>{toneStatus || 'Chime'}</span>
        </button>
      </div>
    </div>
  );
};
