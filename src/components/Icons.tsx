import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const baseProps = (size: number): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

export const MusicIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

export const GlobeIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19" />
    <path d="M12 2.5a14 14 0 0 1 0 19 14 14 0 0 1 0-19" />
  </svg>
);

export const BellIcon: React.FC<IconProps & { off?: boolean }> = ({ size = 15, off, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M6.5 9a5.5 5.5 0 0 1 11 0c0 6 2.5 8 2.5 8H4s2.5-2 2.5-8" />
    <path d="M10.2 20.5a2 2 0 0 0 3.6 0" />
    {off && <path d="M3.5 3.5l17 17" />}
  </svg>
);

export const WidgetsIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
  </svg>
);

export const FolderIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M3 6.5a2 2 0 0 1 2-2h4.2l2 2.3H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5Z" />
  </svg>
);

export const ClipboardIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="8.5" y="2.5" width="7" height="3.5" rx="1" />
    <path d="M8.5 4.5H6.5A2 2 0 0 0 4.5 6.5V19A2 2 0 0 0 6.5 21H17.5A2 2 0 0 0 19.5 19V6.5A2 2 0 0 0 17.5 4.5H15.5" />
  </svg>
);

export const SlidersIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M4 6h16M4 12h16M4 18h16" />
    <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
    <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
    <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none" />
  </svg>
);

export const LauncherIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="6" cy="6" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="6" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="18" cy="6" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="6" cy="18" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="18" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="18" cy="18" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

export const MicIcon: React.FC<IconProps & { muted?: boolean }> = ({ size = 15, muted, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="9" y="2.5" width="6" height="10" rx="3" />
    <path d="M5.5 10.5a6.5 6.5 0 0 0 13 0" />
    <path d="M12 17v4" />
    {muted && <path d="M3.5 3.5l17 17" />}
  </svg>
);

export const TerminalIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M5 7l5 5-5 5" />
    <path d="M12 17h7" />
  </svg>
);

export const GearIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ size = 12, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M14 4h6v6" />
    <path d="M10 14 20 4" />
    <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
  </svg>
);

export const PinIcon: React.FC<IconProps & { filled?: boolean }> = ({ size = 13, filled, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M9 4h6l-1 5 2.5 2.5v1.5H7.5v-1.5L10 9 9 4Z" fill={filled ? 'currentColor' : 'none'} />
    <path d="M12 13v7" />
  </svg>
);

export const PaletteIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.6-.3-1.1-.3-1.7a1.7 1.7 0 0 1 1.7-1.7h1.9a4.7 4.7 0 0 0 4.7-4.7C22 6.8 17.5 3 12 3Z" />
    <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
    <circle cx="11.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const VolumeIcon: React.FC<IconProps & { muted?: boolean }> = ({ size = 14, muted, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M11 5L6.5 8.8H3.5v6.4h3L11 19V5Z" />
    {muted ? (
      <path d="M15.5 9.5l5 5M20.5 9.5l-5 5" />
    ) : (
      <path d="M15.5 9.2a4.5 4.5 0 0 1 0 5.6M18.5 6.8a8 8 0 0 1 0 10.4" />
    )}
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const LyricsIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M5 4.5h14a2.5 2.5 0 0 1 2.5 2.5v7.5A2.5 2.5 0 0 1 19 17h-7.2L7 20.5v-3.5H5A2.5 2.5 0 0 1 2.5 14.5V7A2.5 2.5 0 0 1 5 4.5Z" />
    <circle cx="8.5" cy="10.8" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="10.8" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="10.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const WaterDropIcon: React.FC<IconProps & { filled?: boolean }> = ({ size = 13, filled, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M12 3.2C9.2 7.2 6 10.6 6 14.2a6 6 0 0 0 12 0c0-3.6-3.2-7-6-11Z" fill={filled ? 'currentColor' : 'none'} />
  </svg>
);

export const ChevronUpIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="m6 14 6-6 6 6" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="m6 10 6 6 6-6" />
  </svg>
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="m14.5 6.5-5.5 5.5 5.5 5.5" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />
  </svg>
);

export const EyeIcon: React.FC<IconProps & { off?: boolean }> = ({ size = 13, off, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
    <circle cx="12" cy="12" r="2.5" />
    {off && <path d="M4 4l16 16" />}
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M20.2 14.3A8.2 8.2 0 1 1 9.7 3.8a6.6 6.6 0 0 0 10.5 10.5Z" />
  </svg>
);

export const WifiIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M2.8 8.8a13.2 13.2 0 0 1 18.4 0" />
    <path d="M6.2 12.4a8.4 8.4 0 0 1 11.6 0" />
    <path d="M9.6 16a3.6 3.6 0 0 1 4.8 0" />
    <circle cx="12" cy="19.1" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const BluetoothIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="m7 7.5 10 9-5 4.5V3l5 4.5-10 9" />
  </svg>
);

export const AwakeIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M4 11h13v3a5.5 5.5 0 0 1-11 0v-3Z" />
    <path d="M17 11h1.5a2 2 0 0 1 0 4H16.8" />
    <path d="M8.5 5.5v2M12 4.5v3M6 20h10" />
  </svg>
);

export const GamepadIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="2.5" y="7" width="19" height="10.5" rx="4.5" />
    <path d="M7.5 10.5v3.5M5.75 12.25h3.5" />
    <circle cx="15.3" cy="11.4" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="17.6" cy="13.2" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

export const ScissorsIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="6.5" cy="7" r="2.5" />
    <circle cx="6.5" cy="17" r="2.5" />
    <path d="M8.5 8.5 19 18M8.5 15.5 19 6" />
  </svg>
);

export const RecordIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="2.8" y="6" width="12.6" height="12" rx="2.5" />
    <path d="m15.4 10.2 5.4-3v9.6l-5.4-3" />
  </svg>
);

export const EyedropperIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="m14.2 5.8 4 4" />
    <path d="m16.2 3.8 4 4-2.1 2.1-4-4Z" />
    <path d="m14.5 9.5-7.6 7.6-2.5 3.1 3.1-2.5 7.6-7.6" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="11" cy="11" r="6.8" />
    <path d="m16.2 16.2 4.3 4.3" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 12, className }) => (
  <svg {...baseProps(size)} strokeWidth={2.2} className={className}>
    <path d="m5 12.5 4.3 4.3L19 7" />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M4.5 6.8h15" />
    <path d="M9 6.8V4.8a1.3 1.3 0 0 1 1.3-1.3h3.4A1.3 1.3 0 0 1 15 4.8v2" />
    <path d="M6.8 6.8 7.6 19a1.8 1.8 0 0 0 1.8 1.6h5.2a1.8 1.8 0 0 0 1.8-1.6l.8-12.2" />
  </svg>
);

export const UploadIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M12 15.5V5" />
    <path d="m7.8 9.2 4.2-4.2 4.2 4.2" />
    <path d="M4.5 16.5v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2" />
  </svg>
);

export const CopyIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
  </svg>
);

export const LinkIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M10.2 13.8a4 4 0 0 0 5.6 0l2.8-2.8a4 4 0 0 0-5.6-5.6L11.4 7" />
    <path d="M13.8 10.2a4 4 0 0 0-5.6 0l-2.8 2.8a4 4 0 0 0 5.6 5.6L12.6 17" />
  </svg>
);

export const ImageIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <circle cx="8.8" cy="9.5" r="1.4" />
    <path d="m20.5 15.8-4.8-4.6L8 19" />
  </svg>
);

export const FileIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M6.5 3.5H14l4.5 4.5V19a1.8 1.8 0 0 1-1.8 1.8H6.5A1.8 1.8 0 0 1 4.7 19V5.3A1.8 1.8 0 0 1 6.5 3.5Z" />
    <path d="M14 3.5V8h4.5" />
  </svg>
);

export const ResetIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M4.5 10.5a7.5 7.5 0 1 1 1.6 6.8" />
    <path d="M4.5 5.5v5h5" />
  </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ size = 12, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M6.5 4.5 19.5 12l-13 7.5V4.5Z" />
  </svg>
);

export const PauseIcon: React.FC<IconProps> = ({ size = 12, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <rect x="6" y="4.5" width="4.4" height="15" rx="1.2" />
    <rect x="13.6" y="4.5" width="4.4" height="15" rx="1.2" />
  </svg>
);

export const SmartphoneIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" />
    <path d="M10.5 17.8h3" />
  </svg>
);

export const NoteIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="4" y="3.5" width="16" height="17" rx="2.4" />
    <path d="M8 8.5h8M8 12.2h8M8 16h5" />
  </svg>
);

export const CalcIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="4.5" y="3" width="15" height="18" rx="2.4" />
    <rect x="7.8" y="6.2" width="8.4" height="3.2" rx="0.8" />
    <circle cx="8.6" cy="13.2" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="12" cy="13.2" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="15.4" cy="13.2" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="8.6" cy="16.8" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="12" cy="16.8" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="15.4" cy="16.8" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <circle cx="12" cy="12" r="8.8" />
    <path d="M12 7.2V12l3.2 2" />
  </svg>
);

export const PulseBarsIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M4.5 14v-4M9 17.5v-11M13.5 15.5v-7M18 13.5v-3" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9" />
    <path d="M19.5 4.2V9h-4.8" />
  </svg>
);

export const BatteryIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg {...baseProps(size)} className={className}>
    <rect x="2.8" y="7" width="16.2" height="10" rx="2" />
    <path d="M21.2 10.5v3" />
  </svg>
);
