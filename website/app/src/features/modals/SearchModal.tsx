import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Modal } from '../../sushi/atoms/Modal';
import type { LandscapeState, ModelObject } from '../../types';
import { searchLandscape } from './search';

interface SearchModalProps {
  open: boolean;
  landscape: LandscapeState;
  onClose: () => void;
  onSelectObject: (obj: ModelObject) => void;
  onOpenDiagram: (id: string) => void;
}

function SearchResultRow({
  label,
  meta,
  onClick,
}: {
  label: string;
  meta: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-3 py-2 rounded-lg hover:bg-rock-800 text-left flex items-center justify-between"
    >
      <span className="font-medium text-rock-100">{label}</span>
      <span className="text-[10px] text-rock-400 uppercase">{meta}</span>
    </button>
  );
}

function ResultSectionHeader({ label }: { label: string }) {
  return (
    <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-rock-500">
      {label}
    </div>
  );
}

export function SearchModal({ open, landscape, onClose, onSelectObject, onOpenDiagram }: SearchModalProps) {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const { diagrams, objects } = searchLandscape(landscape, query);

  return (
    <Modal
      onClose={onClose}
      align="top"
      widthClass="w-full max-w-lg"
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl overflow-hidden"
    >
      <div className="px-4 py-3 border-b border-rock-800 flex items-center gap-2.5">
        <Search className="w-4 h-4 text-rock-400" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search diagrams, systems, apps, tags, tech..."
          className="flex-1 bg-transparent text-sm text-rock-0 placeholder:text-rock-500 focus:outline-none"
        />
        <button type="button" onClick={onClose} className="text-rock-400 hover:text-rock-0">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="max-h-80 overflow-y-auto p-2 space-y-3 text-xs">
        <div>
          <ResultSectionHeader label={`Diagrams (${diagrams.length})`} />
          {diagrams.map((d) => (
            <SearchResultRow
              key={d.id}
              label={d.name}
              meta={`L${d.level}`}
              onClick={() => {
                onOpenDiagram(d.id);
                onClose();
              }}
            />
          ))}
        </div>

        <div>
          <ResultSectionHeader label={`Model objects (${objects.length})`} />
          {objects.length === 0 ? (
            <div className="px-3 py-2 text-rock-500">No matching objects</div>
          ) : (
            objects.map((o) => (
              <SearchResultRow
                key={o.id}
                label={o.name}
                meta={o.kind}
                onClick={() => {
                  onSelectObject(o);
                  onClose();
                }}
              />
            ))
          )}
        </div>
      </div>
    </Modal>
  );
}
