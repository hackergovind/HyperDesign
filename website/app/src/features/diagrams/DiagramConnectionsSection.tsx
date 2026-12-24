import type { ModelConnection, ModelObject } from '../../types';

interface DiagramConnectionsSectionProps {
  connections: ModelConnection[];
  objects: ModelObject[];
}

export function DiagramConnectionsSection({ connections, objects }: DiagramConnectionsSectionProps) {
  if (connections.length === 0) return null;
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-rock-400 mb-2">
        Connections ({connections.length})
      </div>
      <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
        {connections.map((c) => {
          const src = objects.find((o) => o.id === c.sourceId)?.name ?? c.sourceId;
          const tgt = objects.find((o) => o.id === c.targetId)?.name ?? c.targetId;
          return (
            <div
              key={c.id}
              className="px-3 py-1.5 rounded-lg bg-rock-900 border border-rock-800 text-xs flex items-center justify-between gap-2"
            >
              <span className="text-rock-100 truncate">
                {src} <span className="text-rock-500">→</span> {tgt}
              </span>
              {c.label && (
                <span className="text-[10px] text-rock-400 truncate max-w-[180px]">{c.label}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
