import { ArrowRight, GitBranch, Pin, Trash2 } from 'lucide-react';
import type { Diagram, ModelConnection, ModelObject } from '../../types';
import { DiagramConnectionsSection } from './DiagramConnectionsSection';
import { DiagramFlowsSection } from './DiagramFlowsSection';
import { DiagramObjectsSection } from './DiagramObjectsSection';
import { DiagramStats } from './DiagramStats';

interface DiagramDetailProps {
  selection: Diagram | null;
  diagramObjects: ModelObject[];
  diagramConnections: ModelConnection[];
  nestedChildCount: number;
  openComments: number;
  canDelete: boolean;
  objects: ModelObject[];
  onTogglePin: (id: string) => void;
  onDelete: (id: string) => void;
  onDeleteReset: () => void;
  onOpenDiagram: (id: string, flowId?: string) => void;
  onAfterOpen: () => void;
}

export function DiagramDetail({
  selection,
  diagramObjects,
  diagramConnections,
  nestedChildCount,
  openComments,
  canDelete,
  objects,
  onTogglePin,
  onDelete,
  onDeleteReset,
  onOpenDiagram,
  onAfterOpen,
}: DiagramDetailProps) {
  if (!selection) {
    return (
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <div className="h-full flex items-center justify-center text-xs text-rock-500">
          Create or select an L1 diagram to inspect its details.
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 rounded-md bg-n8n-400/25 border border-n8n-600/40 dark:border-n8n-400/35 text-[10px] font-bold text-n8n-300">
              L1 CONTEXT
            </span>
            <span className="text-[11px] text-rock-400">{selection.domain}</span>
            <span className="text-[11px] text-rock-500">· Updated {selection.lastEdited}</span>
          </div>
          <h2 className="mt-1.5 text-lg font-bold text-rock-0 truncate">{selection.name}</h2>
          <p className="mt-1 text-xs text-rock-400 leading-relaxed">
            {selection.description || 'No description added yet.'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onTogglePin(selection.id)}
            className={`h-8 w-8 rounded-lg border flex items-center justify-center transition ${
              selection.pinned
                ? 'bg-n8n-400/25 border-n8n-600/50 dark:border-n8n-400/40 text-n8n-300'
                : 'border-rock-750 text-rock-400 hover:bg-rock-800 hover:text-rock-0'
            }`}
            title={selection.pinned ? 'Unpin diagram' : 'Pin diagram'}
          >
            <Pin className="w-3.5 h-3.5" />
          </button>
          {canDelete && (
            <button
              type="button"
              onClick={() => {
                onDelete(selection.id);
                onDeleteReset();
              }}
              className="h-8 w-8 rounded-lg border border-rock-750 text-rock-400 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400 flex items-center justify-center transition"
              title="Delete diagram"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onOpenDiagram(selection.id);
              onAfterOpen();
            }}
            className="h-8 px-3.5 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-xs font-bold text-neutral-900 flex items-center gap-1.5 transition shadow-sm"
          >
            <span>Open</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <DiagramStats
        nodeCount={diagramObjects.length}
        connectionCount={diagramConnections.length}
        flowCount={selection.flows.length}
        openComments={openComments}
      />

      {nestedChildCount > 0 && (
        <div className="rounded-xl border border-rock-750 bg-rock-900/60 px-3.5 py-2.5 flex items-center gap-2 text-xs text-rock-300">
          <GitBranch className="w-3.5 h-3.5 text-n8n-300 shrink-0" />
          <span>
            Contains <strong className="text-rock-0">{nestedChildCount}</strong> nested L2/L3 child{' '}
            {nestedChildCount === 1 ? 'workflow' : 'workflows'} — open them from nodes inside this
            workflow.
          </span>
        </div>
      )}

      <DiagramObjectsSection objects={diagramObjects} />

      <DiagramConnectionsSection connections={diagramConnections} objects={objects} />

      <DiagramFlowsSection
        flows={selection.flows}
        onOpenFlow={(flowId) => {
          onOpenDiagram(selection.id, flowId);
          onAfterOpen();
        }}
      />
    </div>
  );
}
