import { useState } from 'react';
import { Link2 } from 'lucide-react';
import { Modal } from '../../sushi/atoms/Modal';
import { CopyButton } from '../../sushi/molecules/CopyButton';
import { ModalHeader } from '../../sushi/molecules/ModalHeader';
import type { Diagram } from '../../types';

interface ShareModalProps {
  open: boolean;
  diagram: Diagram;
  onClose: () => void;
}

export function ShareModal({ open, diagram, onClose }: ShareModalProps) {
  const [publicLink, setPublicLink] = useState(false);
  if (!open) return null;

  const url = `${window.location.origin}/landscapes/blogwoman/diagrams/${diagram.id}`;

  return (
    <Modal
      onClose={onClose}
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl p-5 space-y-4 text-xs"
    >
      <ModalHeader
        icon={<Link2 className="w-4 h-4 text-cyan-300" />}
        title={`Share "${diagram.name}"`}
        onClose={onClose}
      />

      <label className="flex items-center justify-between p-3 rounded-lg bg-rock-900 border border-rock-800 cursor-pointer">
        <div>
          <div className="font-medium text-rock-100">Public read-only link</div>
          <div className="text-[11px] text-rock-400">Anyone with the link can view this diagram</div>
        </div>
        <input
          type="checkbox"
          checked={publicLink}
          onChange={(e) => setPublicLink(e.target.checked)}
          className="accent-cyan-400 h-4 w-4"
        />
      </label>

      <div className="flex gap-2">
        <input
          readOnly
          value={url}
          className="flex-1 rounded-lg bg-rock-900 border border-rock-750 px-2.5 py-2 text-rock-300 font-mono text-[11px]"
        />
        <CopyButton text={url} />
      </div>
    </Modal>
  );
}
