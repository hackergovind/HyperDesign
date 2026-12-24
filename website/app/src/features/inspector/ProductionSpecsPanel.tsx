import { getDefaultSimConfig } from '../../simulation/engine';
import type { ModelObject, NodeSimConfig } from '../../types';

interface ProductionSpecsPanelProps {
  obj: ModelObject;
  onUpdateObject: (id: string, patch: Partial<ModelObject>) => void;
}

const INPUT_CLASS = 'w-full rounded bg-rock-900 border border-rock-700 px-2 py-1 text-[11px] font-mono text-rock-0';

export function ProductionSpecsPanel({ obj, onUpdateObject }: ProductionSpecsPanelProps) {
  const cfg = { ...getDefaultSimConfig(obj), ...(obj.simConfig ?? {}) };
  const updateCfg = (patch: Partial<NodeSimConfig>) =>
    onUpdateObject(obj.id, { simConfig: { ...cfg, ...patch } });

  return (
    <div className="rounded-lg border border-rock-750 bg-rock-950 p-3 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] font-bold uppercase tracking-wider text-rock-200">
          Production Specs
        </span>
        <label className="flex items-center gap-1.5 text-[10.5px] text-rock-300 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(cfg.autoScale)}
            onChange={(e) => updateCfg({ autoScale: e.target.checked })}
            className="accent-[#cce600]"
          />
          Auto-Scale (3.2×)
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="text-[10px] text-rock-400 block mb-0.5">RPS / pod</label>
          <input
            type="number"
            min={10}
            value={cfg.capacityRps}
            onChange={(e) => updateCfg({ capacityRps: Math.max(10, Number(e.target.value) || 10) })}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="text-[10px] text-rock-400 block mb-0.5">Replicas</label>
          <input
            type="number"
            min={1}
            max={64}
            value={cfg.replicas}
            onChange={(e) =>
              updateCfg({ replicas: Math.min(64, Math.max(1, Number(e.target.value) || 1)) })
            }
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="text-[10px] text-rock-400 block mb-0.5">Base ms</label>
          <input
            type="number"
            min={1}
            value={cfg.baseLatencyMs}
            onChange={(e) => updateCfg({ baseLatencyMs: Math.max(1, Number(e.target.value) || 1) })}
            className={INPUT_CLASS}
          />
        </div>
      </div>
    </div>
  );
}
