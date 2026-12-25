import { ChevronDown } from 'lucide-react';
import type { Diagram } from '../../types';
import { FormField } from '../../sushi/molecules/FormField';

const LEVEL_LABEL: Record<number, string> = {
  1: 'Context Workflow',
  2: 'Service Workflow',
  3: 'Component Workflow',
};

interface CurrentDiagramMenuProps {
  diagram: Diagram;
  open: boolean;
  onToggle: () => void;
  onUpdateMeta: (patch: Partial<Pick<Diagram, 'name' | 'description'>>) => void;
}

export function CurrentDiagramMenu({ diagram, open, onToggle, onUpdateMeta }: CurrentDiagramMenuProps) {
  return (
    <div className="relative min-w-0 max-w-[220px] shrink">
      <button
        type="button"
        data-testid="editor-navbar-current-diagram"
        onClick={onToggle}
        className="h-8 px-1.5 sm:px-2 rounded-md text-xs sm:text-sm font-semibold text-rock-0 hover:bg-rock-800 transition flex items-center gap-1 max-w-full min-w-0"
        title="Rename or edit workflow metadata"
      >
        <span className="truncate">{diagram.name}</span>
        <ChevronDown className="w-3.5 h-3.5 text-rock-400 shrink-0" />
      </button>
      {open && (
        <div className="absolute left-0 top-10 w-72 rounded-lg border border-rock-700 bg-rock-925 shadow-2xl p-3 z-50 space-y-2.5">
          <div className="text-[11px] font-semibold text-n8n-400">
            Level {diagram.level} · {LEVEL_LABEL[diagram.level] ?? LEVEL_LABEL[3]}
          </div>
          <FormField label="Workflow name">
            <input
              value={diagram.name}
              onChange={(e) => onUpdateMeta({ name: e.target.value })}
              className="w-full rounded-md bg-rock-950 border border-rock-700 px-2.5 py-1.5 text-xs text-rock-0 focus:outline-none focus:border-n8n-400"
            />
          </FormField>
          <FormField label="Description">
            <textarea
              rows={2}
              value={diagram.description}
              onChange={(e) => onUpdateMeta({ description: e.target.value })}
              placeholder="Describe this workflow..."
              className="w-full rounded-md bg-rock-950 border border-rock-700 px-2.5 py-1.5 text-xs text-rock-100 placeholder:text-rock-500 focus:outline-none focus:border-n8n-400"
            />
          </FormField>
          <div className="pt-1.5 border-t border-rock-750 flex items-center justify-between text-[11px] text-rock-400">
            <span>{diagram.domain}</span>
            <span>{diagram.lastEdited}</span>
          </div>
        </div>
      )}
    </div>
  );
}
