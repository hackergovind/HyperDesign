import { useMemo, useState } from 'react';
import { Modal } from '../../sushi/atoms/Modal';
import type { Diagram, ModelConnection, ModelObject } from '../../types';
import { DiagramDetail } from './DiagramDetail';
import { DiagramListPanel } from './DiagramListPanel';
import { DiagramsPopupHeader } from './DiagramsPopupHeader';
import { filterL1Diagrams, summarizeDiagram } from './diagramSummary';

interface DiagramsPopupProps {
  open: boolean;
  diagrams: Diagram[];
  activeDiagramId: string;
  objects: ModelObject[];
  connections: ModelConnection[];
  onClose: () => void;
  onOpenDiagram: (id: string, flowId?: string) => void;
  onCreateDiagram: (name: string) => void;
  onTogglePinDiagram: (id: string) => void;
  onDeleteDiagram: (id: string) => void;
}

export function DiagramsPopup({
  open,
  diagrams,
  activeDiagramId,
  objects,
  connections,
  onClose,
  onOpenDiagram,
  onCreateDiagram,
  onTogglePinDiagram,
  onDeleteDiagram,
}: DiagramsPopupProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { mainL1, activeSelection } = useMemo(
    () => filterL1Diagrams(diagrams, activeDiagramId, selectedId),
    [diagrams, activeDiagramId, selectedId]
  );

  const { diagramObjects, diagramConnections, nestedChildCount, openComments } = summarizeDiagram(
    diagrams,
    objects,
    connections,
    activeSelection
  );

  if (!open) return null;

  return (
    <Modal
      onClose={onClose}
      overlayTestId="diagrams-popup-overlay"
      panelTestId="diagrams-popup"
      overlayClass="bg-black/55"
      widthClass="w-full max-w-4xl"
      panelClass="max-h-[82vh] rounded-2xl border border-rock-750 bg-rock-925 shadow-2xl flex flex-col overflow-hidden"
    >
      <DiagramsPopupHeader l1Count={mainL1.length} onClose={onClose} />

      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[290px_1fr] overflow-hidden">
        <DiagramListPanel
          diagrams={mainL1}
          activeDiagramId={activeDiagramId}
          selectedId={activeSelection?.id ?? null}
          onSelect={setSelectedId}
          onOpenDiagram={(id) => {
            onOpenDiagram(id);
            onClose();
          }}
          onCreateDiagram={onCreateDiagram}
          onAfterCreate={onClose}
        />

        <DiagramDetail
          selection={activeSelection}
          diagramObjects={diagramObjects}
          diagramConnections={diagramConnections}
          nestedChildCount={nestedChildCount}
          openComments={openComments}
          canDelete={mainL1.length > 1}
          objects={objects}
          onTogglePin={onTogglePinDiagram}
          onDelete={onDeleteDiagram}
          onDeleteReset={() => setSelectedId(null)}
          onOpenDiagram={onOpenDiagram}
          onAfterOpen={onClose}
        />
      </div>
    </Modal>
  );
}
