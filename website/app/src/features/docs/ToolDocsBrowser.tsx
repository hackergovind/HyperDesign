import { useMemo, useState } from 'react';
import type { ToolDoc } from '../../data/toolDocs';
import { SearchInput } from '../../sushi/molecules/SearchInput';
import { ToolDocCard } from './ToolDocCard';
import { countDocGroups, filterToolDocs, type DocsGroupFilter } from './docsFilters';

interface ToolDocsBrowserProps {
  onSelectDoc: (slug: string) => void;
}

function DocsGroupChips({
  group,
  counts,
  onChange,
}: {
  group: DocsGroupFilter;
  counts: { all: number; sd: number; ai: number; dsa: number };
  onChange: (g: DocsGroupFilter) => void;
}) {
  const chips: [DocsGroupFilter, string][] = [
    ['all', `All (${counts.all})`],
    ['system-design', `Sys (${counts.sd})`],
    ['ai-ml', `AI/ML (${counts.ai})`],
    ['dsa', `DSA (${counts.dsa})`],
  ];
  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
            group === key
              ? 'bg-n8n-400/20 border-n8n-600/60 dark:border-n8n-400 text-n8n-300'
              : 'bg-rock-900 border-rock-800 text-rock-400 hover:text-rock-100'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function ToolDocsBrowser({ onSelectDoc }: ToolDocsBrowserProps) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<DocsGroupFilter>('all');
  const counts = useMemo(() => countDocGroups(), []);
  const filtered = useMemo(() => filterToolDocs(query, group), [query, group]);

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      <div className="px-5 py-3 border-b border-rock-800 flex flex-col sm:flex-row sm:items-center gap-2.5">
        <SearchInput
          className="flex-1"
          autoFocus
          value={query}
          onChange={setQuery}
          placeholder="Search any tool (e.g. Redis, API Gateway, RAG, Dijkstra)..."
        />
        <DocsGroupChips group={group} counts={counts} onChange={setGroup} />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <div className="text-xs text-rock-500 text-center py-12">No matching tools found</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filtered.map((doc) => (
              <ToolDocCard key={doc.slug} doc={doc} onSelect={() => onSelectDoc(doc.slug)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
