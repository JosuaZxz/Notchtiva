import React from 'react';

interface RadialRingProps {
  value: number; // 0..100
  size?: number;
  strokeWidth?: number;
  color: string;
  trackColor?: string;
  center?: React.ReactNode;
  label?: string;
}

export const RadialRing: React.FC<RadialRingProps> = ({
  value,
  size = 44,
  strokeWidth = 3.5,
  color,
  trackColor = 'rgba(255, 255, 255, 0.12)',
  center,
  label,
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);

  return (
    <div className="radial-ring-wrap" aria-label={label}>
      <div className="radial-ring-box" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="radial-ring-svg" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="radial-ring-arc"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        {center != null && <div className="radial-ring-center">{center}</div>}
      </div>
    </div>
  );
};

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  icon?: React.ReactNode;
  accent?: 'amber' | 'aqua' | 'emerald';
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  label,
  icon,
  accent = 'amber',
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    title={label}
    className={`ui-switch ${accent} ${checked ? 'on' : ''}`}
    onClick={onChange}
  >
    <span className="ui-switch-thumb">{icon}</span>
  </button>
);

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const EmptyStateCard: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  children,
}) => (
  <div className="empty-stage">
    <div className="empty-stage-icon" aria-hidden="true">
      {icon}
    </div>
    <div className="empty-stage-copy">
      <p className="empty-stage-title">{title}</p>
      <p className="empty-stage-desc">{description}</p>
      {children && <div className="empty-stage-actions">{children}</div>}
    </div>
  </div>
);
