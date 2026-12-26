import React, { useState } from 'react';
import { LanShareState, ShelfFile } from '../../types';
import { CopyIcon, FileIcon, SmartphoneIcon, TrashIcon, UploadIcon } from '../Icons';

interface Props {
  files: ShelfFile[];
  lan: LanShareState;
  onAddPaths: (paths: string[]) => void;
  onRemoveFile: (id: string) => void;
  onClearFiles: () => void;
  onStartShare: () => void;
  onStopShare: () => void;
}

function fmtBytes(n: number): string {
  if (n >= 1_048_576) return `${(n / 1_048_576).toFixed(1)} MB`;
  if (n >= 1024) return `${Math.round(n / 1024)} KB`;
  return n > 0 ? `${n} B` : 'staged';
}

export const ShelfPanel: React.FC<Props> = ({
  files,
  lan,
  onAddPaths,
  onRemoveFile,
  onClearFiles,
  onStartShare,
  onStopShare,
}) => {
  const [pathInput, setPathInput] = useState('');
  const [showPath, setShowPath] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [dragHover, setDragHover] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (showQr) {
    return (
      <div className="zen-panel">
        <div className="zen-top-row">
          <span className="zen-tab on">Phone</span>
          <button type="button" className="zen-text-btn" onClick={() => setShowQr(false)}>
            Back
          </button>
        </div>
        {lan.error ? (
          <span className="panel-error">{lan.error}</span>
        ) : lan.running && lan.shelfQrSvg ? (
          <div className="zen-qr">
            <div className="qr-box mini" dangerouslySetInnerHTML={{ __html: lan.shelfQrSvg }} />
            <div className="zen-qr-copy">
              <code className="qr-url">{lan.shelfUrl}</code>
              <div className="zen-mini-acts">
                {lan.shelfUrl && (
                  <button
                    type="button"
                    className="zen-text-btn bright"
                    onClick={() => {
                      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(lan.shelfUrl || '').catch(() => {});
                      setCopiedUrl(true);
                      setTimeout(() => setCopiedUrl(false), 1200);
                    }}
                  >
                    <CopyIcon size={10} /> {copiedUrl ? 'Copied' : 'Copy'}
                  </button>
                )}
                <button type="button" className="zen-text-btn" onClick={onStopShare}>
                  Stop
                </button>
              </div>
            </div>
          </div>
        ) : (
          <span className="zen-sub centered">Starting...</span>
        )}
      </div>
    );
  }

  return (
    <div
      className="zen-panel"
      onDragEnter={() => setDragHover(true)}
      onDragLeave={() => setDragHover(false)}
      onDrop={() => setDragHover(false)}
    >
      <div className="zen-top-row">
        <span className="zen-tab on">{files.length > 0 ? `Shelf ${files.length}` : 'Shelf'}</span>
        <div className="zen-mini-acts">
          {files.length > 0 && (
            <button type="button" className="zen-text-btn" onClick={onClearFiles}>
              Clear
            </button>
          )}
          <button type="button" className="zen-text-btn" onClick={() => setShowPath((v) => !v)}>
            {showPath ? 'Done' : 'Path'}
          </button>
          <button
            type="button"
            className="zen-text-btn bright"
            onClick={() => {
              onStartShare();
              setShowQr(true);
            }}
          >
            <SmartphoneIcon size={11} /> Phone
          </button>
        </div>
      </div>

      {showPath && (
        <form
          className="zen-task-form row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!pathInput.trim()) return;
            onAddPaths([pathInput.trim()]);
            setPathInput('');
            setShowPath(false);
          }}
        >
          <input
            autoFocus
            type="text"
            value={pathInput}
            onChange={(e) => setPathInput(e.target.value)}
            placeholder="Paste file path..."
            className="zen-input"
            aria-label="File path to add to shelf"
          />
          <button type="submit" className="zen-cta solid sm">
            Add
          </button>
        </form>
      )}

      {files.length === 0 ? (
        <div className={`zen-drop ${dragHover ? 'on' : ''}`}>
          <UploadIcon size={15} />
          <span>Drop files</span>
        </div>
      ) : (
        <div className="zen-list">
          {files.map((f) => (
            <div key={f.id} className="zen-clip-row">
              <span className="zen-clip-ico file" aria-hidden="true">
                <FileIcon size={12} />
              </span>
              <span className="zen-row-main">
                <strong>{f.name}</strong>
                <span className="zen-row-meta">{fmtBytes(f.sizeBytes)}</span>
              </span>
              <button
                type="button"
                className="zen-hover-x"
                aria-label={`Remove ${f.name}`}
                onClick={() => onRemoveFile(f.id)}
              >
                <TrashIcon size={11} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
