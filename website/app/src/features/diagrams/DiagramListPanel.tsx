import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Diagram } from '../../types';
import { CreateNameForm } from '../../sushi/molecules/CreateNameForm';
import { SearchInput } from '../../sushi/molecules/SearchInput';
import { DiagramListItem } from './DiagramListItem';
import { filterDiagramsByQuery } from './diagramSummary';

interface DiagramListPanelProps {
  diagrams: Diagram[];
  activeDiagramId: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpenDiagram: (id: string) => void;
  onCreateDiagram: (name: string) => void;
  onAfterCreate: () => void;
}

export function DiagramListPanel({
  diagrams,
  activeDiagramId,
  selectedId,
  onSelect,
  onOpenDiagram,
  onCreateDiagram,
  onAfterCreate,
}: DiagramListPanelProps) {
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');
  const filtered = filterDiagramsByQuery(diagrams, query);

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    onCreateDiagram(trimmed);
    setNewName('');
    onAfterCreate();
  };

  return (
    <div className="border-b md:border-b-0 md:border-r border-rock-750 flex flex-col min-h-0">
      <div className="p-3 border-b border-rock-800">
        <SearchInput
          size="sm"
          autoFocus
          value={query}
          onChange={setQuery}
          placeholder="Filter L1 projects..."
        />
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filtered.length === 0 ? (
          <div className="text-xs text-rock-500 text-center py-8 px-3">No L1 diagrams found.</div>
        ) : (
          filtered.map((d) => (
            <DiagramListItem
              key={d.id}
              diagram={d}
              selected={selectedId === d.id}
              active={d.id === activeDiagramId}
              onSelect={() => onSelect(d.id)}
              onOpen={() => onOpenDiagram(d.id)}
            />
          ))
        )}
      </div>

      <CreateNameForm
        value={newName}
        onChange={setNewName}
        onSubmit={handleCreate}
        placeholder="New L1 project..."
        submitLabel={
          <>
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </>
        }
        className="p-3 border-t border-rock-750 flex gap-1.5"
        inputClassName="flex-1 min-w-0 h-8 rounded-lg bg-rock-900 border border-rock-750 px-2.5 text-xs text-rock-0 placeholder:text-rock-500 focus:outline-none focus:border-n8n-400"
        buttonClassName="h-8 px-2.5 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-xs font-bold text-neutral-900 flex items-center gap-1 transition shrink-0 shadow-sm"
      />
    </div>
  );
}
