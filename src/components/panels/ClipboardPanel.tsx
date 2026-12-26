import React, { useMemo, useState } from 'react';
import { ClipboardEntry } from '../../types';
import { isTauriRuntime } from '../../lib/bridge';
import { CopyIcon, FileIcon, ImageIcon, LinkIcon, PinIcon, SearchIcon, TrashIcon } from '../Icons';

interface Props {
  entries: ClipboardEntry[];
  onCopy: (id: string, fallbackText?: string) => void;
  onTogglePin: (id: string) => void;
  onRemove: (id: string) => void;
  onClearUnpinned: () => void;
  onAddPreviewItem?: (text: string) => void;
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'text', label: 'Text' },
  { id: 'link', label: 'Links' },
  { id: 'image', label: 'Images' },
  { id: 'file', label: 'Files' },
];

function KindIcon({ kind }: { kind: string }) {
  if (kind === 'link') return <LinkIcon size={12} />;
  if (kind === 'image') return <ImageIcon size={12} />;
  if (kind === 'file') return <FileIcon size={12} />;
  return <CopyIcon size={12} />;
}

export const ClipboardPanel: React.FC<Props> = ({
  entries,
  onCopy,
  onTogglePin,
  onRemove,
  onClearUnpinned,
  onAddPreviewItem,
}) => {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewInput, setPreviewInput] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (filter !== 'all' && e.kind !== filter) return false;
      if (q && !e.preview.toLowerCase().includes(q) && !e.content.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [entries, filter, query]);

  return (
    <div className="zen-panel">
      <div className="zen-top-row">
        <div className="zen-tabs" role="tablist" aria-label="Clipboard filter">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`zen-tab ${filter === f.id ? 'on' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        {entries.some((e) => !e.pinned) && (
          <button type="button" className="zen-text-btn" onClick={onClearUnpinned}>
            Clear
          </button>
        )}
      </div>

      <div className="zen-search-bar">
        <div className="zen-field flex-1">
          <SearchIcon size={12} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            aria-label="Search clipboard history"
          />
        </div>
        {!isTauriRuntime() && onAddPreviewItem && (
          <>
            <input
              type="text"
              value={previewInput}
              onChange={(e) => setPreviewInput(e.target.value)}
              placeholder="Sample..."
              className="zen-input sm"
              aria-label="Add sample clipboard item"
            />
            <button
              type="button"
              className="zen-text-btn bright"
              onClick={() => {
                if (!previewInput.trim()) return;
                onAddPreviewItem(previewInput.trim());
                setPreviewInput('');
              }}
            >
              Add
            </button>
          </>
        )}
      </div>

      <div className="zen-list">
        {visible.length === 0 ? (
          <span className="zen-sub centered">
            {entries.length === 0 ? 'Nothing copied yet' : 'No match'}
          </span>
        ) : (
          visible.map((item) => (
            <div key={item.id} className={`zen-clip-row ${item.pinned ? 'pinned' : ''}`}>
              <button
                type="button"
                className="zen-clip-btn"
                onClick={() => {
                  onCopy(item.id, item.content);
                  setCopiedId(item.id);
                  setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1100);
                }}
              >
                {item.imageDataUrl ? (
                  <img src={item.imageDataUrl} alt="Copied preview" className="zen-clip-thumb" />
                ) : (
                  <span className={`zen-clip-ico ${item.kind}`} aria-hidden="true">
                    <KindIcon kind={item.kind} />
                  </span>
                )}
                <span className="zen-clip-txt">
                  {copiedId === item.id ? 'Copied' : item.preview}
                </span>
              </button>
              <button
                type="button"
                className={`zen-hover-x pin ${item.pinned ? 'always lit-amber' : ''}`}
                aria-label={item.pinned ? 'Unpin item' : 'Pin item'}
                onClick={() => onTogglePin(item.id)}
              >
                <PinIcon size={11} filled={item.pinned} />
              </button>
              <button
                type="button"
                className="zen-hover-x"
                aria-label="Delete clipboard entry"
                onClick={() => onRemove(item.id)}
              >
                <TrashIcon size={11} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
