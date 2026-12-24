import { Keyboard } from 'lucide-react';
import { Kbd } from '../../sushi/atoms/Kbd';
import { Modal } from '../../sushi/atoms/Modal';
import { ModalHeader } from '../../sushi/molecules/ModalHeader';

const SHORTCUT_ROWS: [string, string][] = [
  ['Ctrl + K', 'Global search across diagrams & model'],
  ['Ctrl + Z', 'Undo last edit'],
  ['Ctrl + Shift + Z', 'Redo edit'],
  ['Delete / Backspace', 'Remove selected object or connection'],
  ['Double-click canvas', 'Add new System object'],
  ['Right-click', 'Open context menu'],
  ['Esc', 'Close dialogs / exit comment mode'],
];

export function ShortcutsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <Modal
      onClose={onClose}
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl p-5 space-y-3 text-xs"
    >
      <ModalHeader
        icon={<Keyboard className="w-4 h-4 text-cyan-300" />}
        title="Keyboard shortcuts"
        onClose={onClose}
      />
      <div className="divide-y divide-rock-800">
        {SHORTCUT_ROWS.map(([key, desc]) => (
          <div key={key} className="py-2 flex items-center justify-between gap-4">
            <span className="text-rock-300">{desc}</span>
            <Kbd>{key}</Kbd>
          </div>
        ))}
      </div>
    </Modal>
  );
}
