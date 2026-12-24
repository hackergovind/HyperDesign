import { KIND_MAP, OBJECT_KINDS } from '../../data/catalog';
import { SelectInput } from '../../sushi/atoms/SelectInput';
import { TextArea } from '../../sushi/atoms/TextArea';
import { TextInput } from '../../sushi/atoms/TextInput';
import { FormField } from '../../sushi/molecules/FormField';
import type { ModelObject, ObjectKind, ObjectStatus, TeamRecord } from '../../types';

interface ObjectFieldsProps {
  obj: ModelObject;
  teams: TeamRecord[];
  onUpdateObject: (id: string, patch: Partial<ModelObject>) => void;
}

const STATUS_OPTIONS: [ObjectStatus, string][] = [
  ['live', 'Live'],
  ['future', 'Future'],
  ['deprecated', 'Deprecated'],
  ['removed', 'Removed'],
];

export function ObjectFields({ obj, teams, onUpdateObject }: ObjectFieldsProps) {
  return (
    <>
      <FormField label="Name">
        <TextInput
          value={obj.name}
          onChange={(e) => onUpdateObject(obj.id, { name: e.target.value })}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-2">
        <FormField label="Type">
          <SelectInput
            value={obj.kind}
            onChange={(e) => {
              const kind = e.target.value as ObjectKind;
              onUpdateObject(obj.id, { kind, level: KIND_MAP[kind].level });
            }}
          >
            {OBJECT_KINDS.map((k) => (
              <option key={k.kind} value={k.kind}>
                {k.label} (L{k.level})
              </option>
            ))}
          </SelectInput>
        </FormField>
        <FormField label="Status">
          <SelectInput
            value={obj.status}
            onChange={(e) => onUpdateObject(obj.id, { status: e.target.value as ObjectStatus })}
          >
            {STATUS_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </div>

      <FormField label="Ownership team">
        <SelectInput
          value={obj.teamId ?? ''}
          onChange={(e) => onUpdateObject(obj.id, { teamId: e.target.value || undefined })}
        >
          <option value="">No team assigned</option>
          {teams.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </SelectInput>
      </FormField>

      <FormField label="Description">
        <TextArea
          rows={3}
          value={obj.description}
          onChange={(e) => onUpdateObject(obj.id, { description: e.target.value })}
          placeholder="Describe responsibilities..."
        />
      </FormField>
    </>
  );
}
