import { Play } from 'lucide-react';
import type { DeterministicSimOutput } from '../../data/svgRegistry';
import { objectToNodeMeta } from '../../lib/nodeMeta';
import { NodeCard } from '../../sushi/molecules/NodeCard';
import type { ModelObject, SvgRuntimeState } from '../../types';

interface ObjectSimPanelProps {
  obj: ModelObject;
  simResult: DeterministicSimOutput | null;
  onUpdateObject: (id: string, patch: Partial<ModelObject>) => void;
  onRunMicroSim: () => void;
}

const RUNTIME_STATES: SvgRuntimeState[] = ['active', 'off', 'error'];

function runtimeStateClass(st: SvgRuntimeState, active: boolean) {
  if (!active) return 'bg-rock-900 border-rock-800 text-rock-400 hover:text-rock-100';
  if (st === 'active') return 'bg-emerald-500/20 border-emerald-600 text-[#15803d] dark:text-[#4ade80]';
  if (st === 'off') return 'bg-rock-750 border-rock-500 text-rock-100';
  return 'bg-red-500/15 border-red-500 text-[#b91c1c] dark:text-[#fca5a5]';
}

function MicroSimMetrics({ result }: { result: DeterministicSimOutput }) {
  return (
    <div className="rounded-lg border border-rock-750 bg-rock-900 p-2 space-y-1.5 text-[10px]">
      <div className="font-bold text-rock-100">{result.title}</div>
      <div className="grid grid-cols-3 gap-1">
        {result.metrics.map((m) => (
          <div key={m.label} className="rounded bg-rock-950 p-1 text-center">
            <div className="text-[8.5px] text-rock-400">{m.label}</div>
            <div
              className={`font-mono font-bold ${
                m.status === 'err'
                  ? 'text-[#b91c1c] dark:text-[#f87171]'
                  : m.status === 'warn'
                  ? 'text-[#b45309] dark:text-[#fcd34d]'
                  : 'text-[#15803d] dark:text-[#4ade80]'
              }`}
            >
              {m.value}
            </div>
          </div>
        ))}
      </div>
      <div className="font-mono text-[9px] text-rock-300 bg-rock-950 rounded p-1.5 space-y-0.5">
        {result.trace.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
}

export function ObjectSimPanel({ obj, simResult, onUpdateObject, onRunMicroSim }: ObjectSimPanelProps) {
  const current = obj.runtimeState ?? 'active';

  return (
    <div className="px-4 py-3 border-b border-rock-800 bg-rock-950/60 space-y-2.5 text-xs">
      <div className="w-full py-4 rounded-xl bg-rock-950 border border-rock-750 flex items-center justify-center">
        <NodeCard state={current} meta={objectToNodeMeta(obj)} />
      </div>
      <div className="flex items-center justify-end text-[10px]">
        <span className="font-mono text-rock-400">
          {obj.inPortType ?? 'any'} → {obj.outPortType ?? 'any'}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {RUNTIME_STATES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => onUpdateObject(obj.id, { runtimeState: st })}
            className={`py-1 rounded-md text-[10px] font-bold uppercase border transition ${runtimeStateClass(
              st,
              current === st
            )}`}
          >
            {st}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onRunMicroSim}
        className="w-full py-2 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-neutral-900 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition shadow-sm"
      >
        <Play className="w-3 h-3" />
        <span>
          {obj.nodeMode === 'executable' ? 'Execute step (Sim)' : 'Preview Port Contract Trace'}
        </span>
      </button>
      {simResult && <MicroSimMetrics result={simResult} />}
    </div>
  );
}
