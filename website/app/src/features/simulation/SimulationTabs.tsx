export type LabTab = 'easy' | 'overview' | 'trace' | 'audit';

interface SimulationTabsProps {
  tab: LabTab;
  nodeCount: number;
  traceCount: number;
  auditCount: number;
  ranAt?: string;
  onTabChange: (tab: LabTab) => void;
}

export function SimulationTabs({
  tab,
  nodeCount,
  traceCount,
  auditCount,
  ranAt,
  onTabChange,
}: SimulationTabsProps) {
  const tabs: { id: LabTab; label: string }[] = [
    { id: 'easy', label: 'Easy Report' },
    { id: 'overview', label: `Scorecard & Bottlenecks (${nodeCount})` },
    { id: 'trace', label: `Live Flow Trace (${traceCount})` },
    { id: 'audit', label: `SPOF & Audit (${auditCount})` },
  ];

  return (
    <div className="px-4 border-b border-rock-750 flex items-center justify-between bg-rock-925">
      <div className="flex items-center gap-1 text-[11px]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onTabChange(t.id)}
            className={`px-3 py-1.5 font-semibold border-b-2 transition ${
              tab === t.id
                ? 'border-n8n-400 text-rock-0'
                : 'border-transparent text-rock-400 hover:text-rock-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {ranAt && <span className="text-[10px] text-rock-400 font-mono">Last run {ranAt}</span>}
    </div>
  );
}
