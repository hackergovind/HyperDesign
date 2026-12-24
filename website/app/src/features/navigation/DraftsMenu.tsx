import { useState } from 'react';
import { ChevronDown, GitBranch } from 'lucide-react';
import type { DraftRecord } from '../../types';

interface DraftsMenuProps {
  drafts: DraftRecord[];
  activeDraftId: string | null;
  activeDraft: DraftRecord | null;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelectDraft: (id: string | null) => void;
  onCreateDraft: (name: string) => void;
}

export function DraftsMenu({
  drafts,
  activeDraftId,
  activeDraft,
  open,
  onToggle,
  onClose,
  onSelectDraft,
  onCreateDraft,
}: DraftsMenuProps) {
  const [newDraftName, setNewDraftName] = useState('');

  return (
    <div className="relative hidden sm:block">
      <button
        type="button"
        data-testid="drafts-menu"
        onClick={onToggle}
        className={`h-7 px-2.5 rounded-md border text-[11px] font-medium flex items-center gap-1.5 transition ${
          activeDraft
            ? 'bg-n8n-400/15 border-n8n-400/50 text-n8n-300'
            : 'bg-rock-800 border-rock-700 hover:bg-rock-750 text-rock-200'
        }`}
      >
        <GitBranch className="w-3 h-3 shrink-0" />
        <span className="truncate max-w-[100px]">{activeDraft ? activeDraft.name : 'Drafts'}</span>
        <ChevronDown className="w-3 h-3 text-rock-400 shrink-0" />
      </button>
      {open && (
        <div className="absolute left-0 top-9 w-64 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl p-2.5 z-50 space-y-2 text-xs">
          <button
            type="button"
            onClick={() => {
              onSelectDraft(null);
              onClose();
            }}
            className={`w-full px-2.5 py-1.5 rounded text-left ${
              !activeDraftId ? 'bg-rock-800 text-rock-0 font-medium' : 'text-rock-300 hover:bg-rock-800/60'
            }`}
          >
            Live version (latest)
          </button>
          {drafts.map((dr) => (
            <button
              key={dr.id}
              type="button"
              onClick={() => {
                onSelectDraft(dr.id);
                onClose();
              }}
              className={`w-full px-2.5 py-1.5 rounded text-left flex items-center justify-between ${
                activeDraftId === dr.id
                  ? 'bg-n8n-400/15 text-n8n-300'
                  : 'text-rock-200 hover:bg-rock-800/60'
              }`}
            >
              <span className="truncate">{dr.name}</span>
              <span className="text-[10px] uppercase text-rock-400">{dr.status}</span>
            </button>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newDraftName.trim()) return;
              onCreateDraft(newDraftName.trim());
              setNewDraftName('');
              onClose();
            }}
            className="pt-2 border-t border-rock-750 flex gap-1.5"
          >
            <input
              value={newDraftName}
              onChange={(e) => setNewDraftName(e.target.value)}
              placeholder="New draft..."
              className="flex-1 rounded bg-rock-950 border border-rock-700 px-2 py-1 text-xs text-rock-100 focus:outline-none focus:border-n8n-400"
            />
            <button type="submit" className="px-2 py-1 rounded bg-rock-800 hover:bg-rock-700 text-xs">
              +
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
