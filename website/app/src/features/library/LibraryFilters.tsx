import { Search } from 'lucide-react';
import type { LibraryGroup, LibraryModeFilter } from './libraryFilterLogic';

interface LibraryFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  group: LibraryGroup;
  onGroupChange: (value: LibraryGroup) => void;
  modeFilter: LibraryModeFilter;
  onModeFilterChange: (value: LibraryModeFilter) => void;
  counts: { all: number; sd: number; dsa: number; ai: number };
}

const GROUP_KEYS: LibraryGroup[] = ['all', 'system-design', 'dsa', 'ai-ml'];

const MODE_CHIPS: [LibraryModeFilter, string][] = [
  ['all', 'All Modes'],
  ['executable', 'Executable (Sim)'],
  ['design_only', 'Design Only'],
];

export function LibraryFilters({
  query,
  onQueryChange,
  group,
  onGroupChange,
  modeFilter,
  onModeFilterChange,
  counts,
}: LibraryFiltersProps) {
  const groupLabels: Record<LibraryGroup, string> = {
    all: `All (${counts.all || 284})`,
    'system-design': `Sys (${counts.sd || 96})`,
    dsa: `DSA (${counts.dsa || 20})`,
    'ai-ml': `AI/ML (${counts.ai || 168})`,
  };

  return (
    <div className="p-3.5 space-y-2.5 border-b border-rock-750">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-rock-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          autoFocus
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search nodes..."
          className="w-full h-9 pl-9 pr-3 rounded-lg bg-rock-950 border border-rock-700 text-xs text-rock-0 placeholder:text-rock-500 focus:outline-none focus:border-n8n-400"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {GROUP_KEYS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => onGroupChange(k)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition ${
              group === k
                ? 'bg-n8n-400/10 border-n8n-400 text-n8n-300'
                : 'bg-rock-900 border-rock-750 text-rock-300 hover:text-rock-0 hover:bg-rock-800'
            }`}
          >
            {groupLabels[k]}
          </button>
        ))}
      </div>

      <div className="flex gap-1.5">
        {MODE_CHIPS.map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => onModeFilterChange(k)}
            className={`flex-1 py-1 rounded-md text-[10px] font-semibold border transition ${
              modeFilter === k
                ? 'bg-rock-800 border-rock-600 text-rock-0'
                : 'bg-transparent border-rock-750 text-rock-400 hover:text-rock-200'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
