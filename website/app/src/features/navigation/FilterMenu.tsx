import type { ReactNode } from 'react';
import { Filter, X } from 'lucide-react';
import type { ActiveFilters, ObjectStatus, TeamRecord } from '../../types';
import { EMPTY_FILTERS } from '../../lib/filters';
import { toggleInArray } from '../../lib/arrays';
import { FilterChip } from '../../sushi/atoms/FilterChip';

const STATUS_OPTIONS: ObjectStatus[] = ['live', 'future', 'deprecated', 'removed'];

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-rock-400 mb-1.5">{title}</div>
      <div className="flex flex-wrap gap-1">{children}</div>
    </div>
  );
}

interface FilterMenuProps {
  filters: ActiveFilters;
  activeFilterCount: number;
  allTags: string[];
  allTechs: string[];
  teams: TeamRecord[];
  open: boolean;
  onToggle: () => void;
  onFiltersChange: (f: ActiveFilters) => void;
}

export function FilterMenu({
  filters,
  activeFilterCount,
  allTags,
  allTechs,
  teams,
  open,
  onToggle,
  onFiltersChange,
}: FilterMenuProps) {
  return (
    <div className="relative flex items-center">
      <button
        type="button"
        data-testid="diagram-overlay-filter"
        onClick={onToggle}
        className={`h-7 px-2.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition ${
          activeFilterCount > 0
            ? 'bg-white shadow-sm text-n8n-300'
            : 'text-rock-300 hover:bg-white/70 hover:text-rock-0'
        }`}
      >
        <Filter className="w-3.5 h-3.5" />
        <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
        {activeFilterCount > 0 && (
          <X
            className="w-3 h-3 ml-0.5 hover:text-rock-0"
            onClick={(e) => {
              e.stopPropagation();
              onFiltersChange(EMPTY_FILTERS);
            }}
          />
        )}
      </button>
      {open && (
        <div className="absolute left-0 top-12 w-72 rounded-xl border border-rock-700 bg-rock-925 shadow-2xl p-3 z-50 space-y-3 text-xs">
          <input
            autoFocus
            value={filters.query}
            onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
            placeholder="Filter nodes..."
            className="w-full rounded-md bg-rock-950 border border-rock-700 px-2.5 py-1.5 text-rock-100 focus:outline-none focus:border-n8n-400"
          />

          <FilterSection title="Status">
            {STATUS_OPTIONS.map((st) => (
              <FilterChip
                key={st}
                active={filters.statuses.includes(st)}
                onClick={() => onFiltersChange({ ...filters, statuses: toggleInArray(filters.statuses, st) })}
                className="capitalize"
              >
                {st}
              </FilterChip>
            ))}
          </FilterSection>

          {allTags.length > 0 && (
            <FilterSection title="Tags">
              {allTags.map((t) => (
                <FilterChip
                  key={t}
                  active={filters.tags.includes(t)}
                  onClick={() => onFiltersChange({ ...filters, tags: toggleInArray(filters.tags, t) })}
                >
                  {t}
                </FilterChip>
              ))}
            </FilterSection>
          )}

          {allTechs.length > 0 && (
            <FilterSection title="Technology">
              {allTechs.map((t) => (
                <FilterChip
                  key={t}
                  active={filters.technologies.includes(t)}
                  onClick={() =>
                    onFiltersChange({ ...filters, technologies: toggleInArray(filters.technologies, t) })
                  }
                >
                  {t}
                </FilterChip>
              ))}
            </FilterSection>
          )}

          {teams.length > 0 && (
            <FilterSection title="Teams">
              {teams.map((tm) => (
                <FilterChip
                  key={tm.id}
                  active={filters.teamIds.includes(tm.id)}
                  onClick={() => onFiltersChange({ ...filters, teamIds: toggleInArray(filters.teamIds, tm.id) })}
                >
                  {tm.name}
                </FilterChip>
              ))}
            </FilterSection>
          )}
        </div>
      )}
    </div>
  );
}
