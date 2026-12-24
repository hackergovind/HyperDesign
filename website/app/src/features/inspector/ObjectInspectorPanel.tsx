import { ArrowUpRight, BookOpen, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { KIND_MAP } from '../../data/catalog';
import { runMicroSim, type DeterministicSimOutput } from '../../data/svgRegistry';
import { getToolDocBySlug } from '../../data/toolDocs';
import type { ModelObject, TeamRecord } from '../../types';
import { ObjectFields } from './ObjectFields';
import { ObjectSimPanel } from './ObjectSimPanel';
import { ProductionSpecsPanel } from './ProductionSpecsPanel';

interface ObjectInspectorPanelProps {
  obj: ModelObject;
  teams: TeamRecord[];
  onClose: () => void;
  onUpdateObject: (id: string, patch: Partial<ModelObject>) => void;
  onDeleteObject: (id: string) => void;
  onZoomIntoObject: (objectId: string) => void;
  onOpenDocs?: (slug: string) => void;
}

function InspectorHeader({ obj, onClose }: { obj: ModelObject; onClose: () => void }) {
  const meta = KIND_MAP[obj.kind];
  return (
    <div className="px-4 pt-3.5 pb-2.5 border-b border-rock-800 flex items-start justify-between gap-2">
      <div className="min-w-0">
        <span
          className="inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: meta.badgeBg, color: meta.accent }}
        >
          {meta.label} · L{obj.level}
        </span>
        <h3 className="mt-1 text-sm font-semibold text-rock-0 truncate">{obj.name}</h3>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="h-7 w-7 rounded-md hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function ObjectInspectorPanel({
  obj,
  teams,
  onClose,
  onUpdateObject,
  onDeleteObject,
  onZoomIntoObject,
  onOpenDocs,
}: ObjectInspectorPanelProps) {
  const [simResult, setSimResult] = useState<DeterministicSimOutput | null>(null);
  const toolDoc = getToolDocBySlug(obj.svgSlug);
  const canDrill = obj.level < 3 && obj.kind !== 'person' && obj.kind !== 'bot';

  const handleRunMicroSim = () => {
    const res = runMicroSim(obj);
    setSimResult(res);
    onUpdateObject(obj.id, { runtimeState: res.suggestedState });
  };

  return (
    <aside className="fixed right-0 top-14 bottom-0 z-30 w-[360px] max-w-[calc(100vw-56px)] border-l border-rock-750 bg-rock-925 shadow-2xl overflow-hidden flex flex-col">
      <InspectorHeader obj={obj} onClose={onClose} />

      {obj.svgSlug && (
        <ObjectSimPanel
          obj={obj}
          simResult={simResult}
          onUpdateObject={onUpdateObject}
          onRunMicroSim={handleRunMicroSim}
        />
      )}

      <div className="p-4 overflow-y-auto space-y-3 text-xs">
        {toolDoc && onOpenDocs && (
          <button
            type="button"
            onClick={() => onOpenDocs(toolDoc.slug)}
            className="w-full py-2 rounded-lg bg-rock-900 hover:bg-rock-800 border border-rock-700 text-rock-0 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <BookOpen className="w-3.5 h-3.5 text-n8n-300" />
            <span>Open Tool Documentation</span>
          </button>
        )}

        <ObjectFields obj={obj} teams={teams} onUpdateObject={onUpdateObject} />

        <ProductionSpecsPanel obj={obj} onUpdateObject={onUpdateObject} />

        {canDrill && (
          <button
            type="button"
            onClick={() => onZoomIntoObject(obj.id)}
            className="w-full rounded-md bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 py-1.5 text-cyan-300 font-medium flex items-center justify-center gap-1.5 transition"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Zoom into L{obj.level + 1} diagram</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onDeleteObject(obj.id)}
          className="w-full rounded-md bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 py-1.5 text-[#b91c1c] dark:text-[#fca5a5] font-medium flex items-center justify-center gap-1.5 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete model object</span>
        </button>
      </div>
    </aside>
  );
}
