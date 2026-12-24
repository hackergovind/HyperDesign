import type { ModelObject } from '../../types';

export function DiagramObjectsSection({ objects }: { objects: ModelObject[] }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-rock-400 mb-2">
        Workflow Nodes ({objects.length})
      </div>
      {objects.length === 0 ? (
        <div className="text-xs text-rock-500 rounded-xl border border-dashed border-rock-750 p-4 text-center">
          No nodes placed yet — click Open to start building.
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {objects.map((o) => (
            <span
              key={o.id}
              className="px-2.5 py-1 rounded-lg border border-rock-750 bg-rock-900 text-xs text-rock-100 flex items-center gap-1.5"
            >
              <span className="font-medium truncate max-w-[180px]">{o.name}</span>
              <span className="text-[9px] uppercase text-rock-400">{o.kind}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
