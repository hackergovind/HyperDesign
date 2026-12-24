import { OBJECT_KINDS, type ObjectKindMeta } from '../../data/catalog';
import type { ObjectKind } from '../../types';
import { SectionLabel } from '../../sushi/atoms/SectionLabel';

interface AddObjectMenuProps {
  onAddObject: (kind: ObjectKind) => void;
  onClose: () => void;
}

function kindSections(): { label: string; items: ObjectKindMeta[] }[] {
  return [
    { label: 'Level 1 — Context', items: OBJECT_KINDS.filter((k) => k.level === 1) },
    { label: 'Level 2 — Services', items: OBJECT_KINDS.filter((k) => k.level === 2) },
    { label: 'Level 3 — Components', items: OBJECT_KINDS.filter((k) => k.level === 3) },
  ];
}

export function AddObjectMenu({ onAddObject, onClose }: AddObjectMenuProps) {
  return (
    <div className="absolute left-0 bottom-12 w-72 rounded-xl border border-rock-700 bg-rock-925 shadow-2xl p-3 z-40 space-y-3">
      {kindSections().map((sec) => (
        <div key={sec.label}>
          <SectionLabel className="mb-1.5">{sec.label}</SectionLabel>
          <div className="grid grid-cols-2 gap-1.5">
            {sec.items.map((item) => (
              <button
                key={item.kind}
                type="button"
                onClick={() => {
                  onAddObject(item.kind);
                  onClose();
                }}
                className="px-2.5 py-1.5 rounded-md bg-rock-900 hover:bg-rock-800 border border-rock-750 text-left text-xs text-rock-100 flex items-center gap-2 transition"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                />
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
