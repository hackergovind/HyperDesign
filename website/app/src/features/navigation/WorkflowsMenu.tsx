import { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import type { Diagram } from '../../types';

interface WorkflowsMenuProps {
  diagrams: Diagram[];
  activeDiagramId: string;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelectDiagram: (id: string) => void;
  onCreateDiagram: (name: string, level: 1 | 2 | 3) => void;
  onOpenDiagramsPopup: () => void;
}

export function WorkflowsMenu({
  diagrams,
  activeDiagramId,
  open,
  onToggle,
  onClose,
  onSelectDiagram,
  onCreateDiagram,
  onOpenDiagramsPopup,
}: WorkflowsMenuProps) {
  const [newDiagName, setNewDiagName] = useState('');
  const l1Group = diagrams.filter((d) => d.level === 1 && !d.parentObjectId);

  return (
    <div className="relative flex items-center">
      <button
        type="button"
        data-testid="editor-navbar-diagrams"
        onClick={onToggle}
        className="h-7 px-2.5 rounded-md text-xs font-medium text-rock-300 hover:bg-white/70 hover:text-rock-0 flex items-center gap-1 transition"
      >
        <span>Workflows</span>
        <ChevronDown className="w-3 h-3 text-rock-400" />
      </button>
      {open && (
        <div className="absolute left-0 top-12 w-72 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl p-2.5 z-50 space-y-2">
          <div>
            <div className="px-2 py-0.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-rock-400">
              <span>Main Projects (L1)</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDiagramsPopup();
                }}
                className="text-n8n-300 hover:underline normal-case font-semibold"
              >
                View all details →
              </button>
            </div>
            {l1Group.length === 0 ? (
              <div className="px-2 py-1 text-[11px] text-rock-600">No L1 projects</div>
            ) : (
              l1Group.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onSelectDiagram(d.id);
                    onClose();
                  }}
                  className={`w-full px-2.5 py-1.5 rounded-md text-left text-xs flex items-center justify-between transition ${
                    d.id === activeDiagramId
                      ? 'bg-n8n-400/15 text-n8n-300 font-medium'
                      : 'text-rock-200 hover:bg-rock-800'
                  }`}
                >
                  <span className="truncate">{d.name}</span>
                  <span className="text-[10px] text-rock-400">{d.placements.length}</span>
                </button>
              ))
            )}
            <div className="px-2 pt-1 text-[10px] text-rock-500">
              Access nested L2/L3 workflows via nodes on canvas.
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newDiagName.trim()) return;
              onCreateDiagram(newDiagName.trim(), 1);
              setNewDiagName('');
              onClose();
            }}
            className="pt-2 border-t border-rock-750 flex gap-1.5"
          >
            <input
              value={newDiagName}
              onChange={(e) => setNewDiagName(e.target.value)}
              placeholder="New L1 project..."
              className="flex-1 rounded-md bg-rock-950 border border-rock-700 px-2 py-1 text-xs text-rock-100 placeholder:text-rock-500 focus:outline-none focus:border-n8n-400"
            />
            <button
              type="submit"
              className="px-2 py-1 rounded-md bg-n8n-400 hover:bg-n8n-500 text-xs text-neutral-900 font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
