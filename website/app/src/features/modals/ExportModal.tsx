import { Download } from 'lucide-react';
import { Modal } from '../../sushi/atoms/Modal';
import { ModalHeader } from '../../sushi/molecules/ModalHeader';
import type { Diagram } from '../../types';

interface ExportModalProps {
  open: boolean;
  diagram: Diagram;
  onClose: () => void;
  onExportJson: () => void;
  onExportSvg: () => void;
}

function ExportOption({
  title,
  description,
  onClick,
}: {
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full p-3 rounded-lg bg-rock-900 hover:bg-rock-800 border border-rock-750 text-left transition"
    >
      <div className="font-semibold text-rock-0">{title}</div>
      <div className="text-[11px] text-rock-400 mt-0.5">{description}</div>
    </button>
  );
}

export function ExportModal({ open, diagram, onClose, onExportJson, onExportSvg }: ExportModalProps) {
  if (!open) return null;

  return (
    <Modal
      onClose={onClose}
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl p-5 space-y-4 text-xs"
    >
      <ModalHeader
        icon={<Download className="w-4 h-4 text-cyan-300" />}
        title={`Export "${diagram.name}"`}
        onClose={onClose}
      />

      <div className="space-y-2">
        <ExportOption
          title="Landscape & Diagram JSON"
          description="Full model objects, connections, flows, ADRs, and placements."
          onClick={() => {
            onExportJson();
            onClose();
          }}
        />
        <ExportOption
          title="Vector Diagram (SVG)"
          description="Crisp scalable export of the current C4 diagram view."
          onClick={() => {
            onExportSvg();
            onClose();
          }}
        />
      </div>
    </Modal>
  );
}
