import { Cpu } from 'lucide-react';
import {
  statusBadgeClass,
  utilizationBarColor,
  type NodeResult,
} from './simTone';

interface BottleneckTableProps {
  nodes: NodeResult[];
  onSelectNode: (objectId: string) => void;
}

export function BottleneckTable({ nodes, onSelectNode }: BottleneckTableProps) {
  return (
    <div className="rounded-lg border border-rock-750 bg-rock-925 overflow-hidden">
      <table className="w-full text-left text-[11px]">
        <thead className="bg-rock-950 border-b border-rock-750 text-[10px] uppercase tracking-wider text-rock-400">
          <tr>
            <th className="px-3 py-1.5">Component</th>
            <th className="px-3 py-1.5">In RPS</th>
            <th className="px-3 py-1.5">Capacity</th>
            <th className="px-3 py-1.5 w-40">Utilization</th>
            <th className="px-3 py-1.5">p95 Latency</th>
            <th className="px-3 py-1.5">Dropped</th>
            <th className="px-3 py-1.5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rock-750/60">
          {nodes.map((n) => (
            <tr
              key={n.objectId}
              onClick={() => onSelectNode(n.objectId)}
              className="hover:bg-rock-950 cursor-pointer transition"
            >
              <td className="px-3 py-1.5 font-semibold text-rock-0 flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-rock-400 shrink-0" />
                <span className="truncate max-w-[180px]">{n.name}</span>
              </td>
              <td className="px-3 py-1.5 font-mono tabular-nums text-rock-200">
                {n.incomingRps.toLocaleString()}
              </td>
              <td className="px-3 py-1.5 font-mono tabular-nums text-rock-400">
                {n.effectiveCapacityRps.toLocaleString()}
              </td>
              <td className="px-3 py-1.5">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-rock-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${utilizationBarColor(n.status)}`}
                      style={{ width: `${Math.min(100, n.utilizationPct)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] w-10 text-right tabular-nums text-rock-200">
                    {n.utilizationPct}%
                  </span>
                </div>
              </td>
              <td className="px-3 py-1.5 font-mono tabular-nums text-rock-200">
                {n.p95LatencyMs}ms
              </td>
              <td className="px-3 py-1.5 font-mono tabular-nums text-rock-200">
                {n.droppedRps > 0 ? (
                  <span className="text-[#b91c1c] dark:text-[#fca5a5] font-bold">
                    {n.droppedRps.toLocaleString()}
                  </span>
                ) : (
                  '0'
                )}
              </td>
              <td className="px-3 py-1.5">
                <span
                  className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase ${statusBadgeClass(
                    n.status
                  )}`}
                >
                  {n.status.replace('_', ' ')}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
