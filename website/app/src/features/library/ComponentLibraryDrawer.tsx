import { useMemo, useState } from 'react';
import type { SvgRegistryEntry } from '../../data/svgRegistry';
import type { SvgRuntimeState } from '../../types';
import { LibraryFilters } from './LibraryFilters';
import { LibraryHeader } from './LibraryHeader';
import { LibraryNodeRow } from './LibraryNodeRow';
import { LibraryStateStrip } from './LibraryStateStrip';
import {
  countLibraryGroups,
  filterLibraryNodes,
  type LibraryGroup,
  type LibraryModeFilter,
} from './libraryFilterLogic';
import { useSvgManifest } from './useSvgManifest';

interface ComponentLibraryDrawerProps {
  open: boolean;
  onClose: () => void;
  onAddNode: (entry: SvgRegistryEntry) => void;
  onSetAllStates: (state: SvgRuntimeState) => void;
  validationErrors: { id: string; message: string }[];
  svgNodeCount: number;
}

export function ComponentLibraryDrawer({
  open,
  onClose,
  onAddNode,
  onSetAllStates,
  validationErrors,
  svgNodeCount,
}: ComponentLibraryDrawerProps) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<LibraryGroup>('all');
  const [modeFilter, setModeFilter] = useState<LibraryModeFilter>('all');
  const { nodes, error } = useSvgManifest(open);

  const counts = useMemo(() => countLibraryGroups(nodes), [nodes]);
  const filtered = useMemo(
    () => filterLibraryNodes(nodes, query, group, modeFilter),
    [nodes, query, group, modeFilter]
  );

  if (!open) return null;

  return (
    <aside
      data-testid="component-library-drawer"
      className="fixed right-0 top-14 bottom-0 z-30 w-[calc(100vw-48px)] sm:w-[380px] sm:max-w-[calc(100vw-56px)] border-l border-rock-750 bg-rock-925 shadow-2xl flex flex-col overflow-hidden"
    >
      <LibraryHeader nodeCount={nodes.length} placedCount={svgNodeCount} onClose={onClose} />

      <LibraryFilters
        query={query}
        onQueryChange={setQuery}
        group={group}
        onGroupChange={setGroup}
        modeFilter={modeFilter}
        onModeFilterChange={setModeFilter}
        counts={counts}
      />

      <LibraryStateStrip onSetAllStates={onSetAllStates} validationErrors={validationErrors} />

      <div className="flex-1 overflow-y-auto divide-y divide-rock-750/70">
        {error && <div className="text-xs text-red-500 p-4">{error}</div>}
        {!error && nodes.length === 0 && (
          <div className="text-xs text-rock-400 p-6 text-center">Loading nodes…</div>
        )}

        {filtered.map((n) => (
          <LibraryNodeRow key={n.slug} node={n} onAddNode={onAddNode} />
        ))}

        {nodes.length > 0 && filtered.length === 0 && (
          <div className="text-xs text-rock-500 text-center py-8">No matching nodes found.</div>
        )}
      </div>
    </aside>
  );
}
