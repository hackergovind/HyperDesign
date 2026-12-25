import { ArrowLeftRight, Trash2, X } from 'lucide-react';
import type { ModelConnection, ModelObject, ObjectStatus } from '../../types';
import { SelectInput } from '../../sushi/atoms/SelectInput';
import { TextArea } from '../../sushi/atoms/TextArea';
import { TextInput } from '../../sushi/atoms/TextInput';
import { FormField } from '../../sushi/molecules/FormField';
import { TechnologyTagEditor } from './TechnologyTagEditor';

interface ConnectionInspectorProps {
  connection: ModelConnection;
  allObjects: ModelObject[];
  onClose: () => void;
  onUpdateConnection: (id: string, patch: Partial<ModelConnection>) => void;
  onFlipConnection: (id: string) => void;
  onDeleteConnection: (id: string) => void;
}

const STATUS_OPTIONS: [ObjectStatus, string][] = [
  ['live', 'Live'],
  ['future', 'Future'],
  ['deprecated', 'Deprecated'],
  ['removed', 'Removed'],
];

export function ConnectionInspector({
  connection,
  allObjects,
  onClose,
  onUpdateConnection,
  onFlipConnection,
  onDeleteConnection,
}: ConnectionInspectorProps) {
  const src = allObjects.find((n) => n.id === connection.sourceId);
  const tgt = allObjects.find((n) => n.id === connection.targetId);

  return (
    <aside className="fixed right-0 top-14 bottom-0 z-30 w-[calc(100vw-48px)] sm:w-[360px] sm:max-w-[calc(100vw-56px)] border-l border-rock-750 bg-rock-925 shadow-2xl p-4 space-y-3 text-xs overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
            Connection
          </div>
          <div className="text-rock-300 mt-0.5">
            {src?.name ?? 'Unknown'} {connection.direction === 'two-way' ? '↔' : '→'}{' '}
            {tgt?.name ?? 'Unknown'}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="h-7 w-7 rounded-md hover:bg-rock-800 flex items-center justify-center text-rock-400 hover:text-rock-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <FormField label="Label">
        <TextInput
          value={connection.label}
          onChange={(e) => onUpdateConnection(connection.id, { label: e.target.value })}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-2">
        <FormField label="Direction">
          <SelectInput
            value={connection.direction}
            onChange={(e) =>
              onUpdateConnection(connection.id, {
                direction: e.target.value as 'one-way' | 'two-way',
              })
            }
          >
            <option value="one-way">One-way (→)</option>
            <option value="two-way">Two-way (↔)</option>
          </SelectInput>
        </FormField>
        <FormField label="Status">
          <SelectInput
            value={connection.status}
            onChange={(e) =>
              onUpdateConnection(connection.id, {
                status: e.target.value as ObjectStatus,
              })
            }
          >
            {STATUS_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      <FormField label="Description">
        <TextArea
          rows={2}
          value={connection.description}
          onChange={(e) => onUpdateConnection(connection.id, { description: e.target.value })}
        />
      </FormField>

      <TechnologyTagEditor
        tags={connection.technology}
        placeholder="e.g. HTTPS, gRPC..."
        onRemove={(t) =>
          onUpdateConnection(connection.id, {
            technology: connection.technology.filter((x) => x !== t),
          })
        }
        onAdd={(t) =>
          onUpdateConnection(connection.id, {
            technology: Array.from(new Set([...connection.technology, t])),
          })
        }
      />

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={() => onFlipConnection(connection.id)}
          className="flex-1 rounded-md bg-rock-800 hover:bg-rock-700 border border-rock-700 py-1.5 text-rock-100 flex items-center justify-center gap-1.5 transition"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Flip</span>
        </button>
        <button
          type="button"
          onClick={() => onDeleteConnection(connection.id)}
          className="flex-1 rounded-md bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 py-1.5 text-[#b91c1c] dark:text-[#fca5a5] font-medium flex items-center justify-center gap-1.5 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </aside>
  );
}
