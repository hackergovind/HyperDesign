import type { Diagram, ModelConnection, ModelObject, TeamRecord } from '../../types';
import { ConnectionInspector } from './ConnectionInspector';
import { ObjectInspectorPanel } from './ObjectInspectorPanel';

interface ObjectInspectorProps {
  allObjects: ModelObject[];
  allConnections: ModelConnection[];
  allDiagrams: Diagram[];
  teams: TeamRecord[];
  selectedObject: ModelObject | null;
  selectedConnection: ModelConnection | null;
  onClose: () => void;
  onUpdateObject: (id: string, patch: Partial<ModelObject>) => void;
  onDeleteObject: (id: string) => void;
  onUpdateConnection: (id: string, patch: Partial<ModelConnection>) => void;
  onFlipConnection: (id: string) => void;
  onDeleteConnection: (id: string) => void;
  onOpenDiagram: (diagramId: string) => void;
  onZoomIntoObject: (objectId: string) => void;
  onOpenDocs?: (slug: string) => void;
}

export function ObjectInspector({
  allObjects,
  teams,
  selectedObject,
  selectedConnection,
  onClose,
  onUpdateObject,
  onDeleteObject,
  onUpdateConnection,
  onFlipConnection,
  onDeleteConnection,
  onZoomIntoObject,
  onOpenDocs,
}: ObjectInspectorProps) {
  if (!selectedObject && !selectedConnection) return null;

  if (selectedConnection) {
    return (
      <ConnectionInspector
        connection={selectedConnection}
        allObjects={allObjects}
        onClose={onClose}
        onUpdateConnection={onUpdateConnection}
        onFlipConnection={onFlipConnection}
        onDeleteConnection={onDeleteConnection}
      />
    );
  }

  if (!selectedObject) return null;

  return (
    <ObjectInspectorPanel
      obj={selectedObject}
      teams={teams}
      onClose={onClose}
      onUpdateObject={onUpdateObject}
      onDeleteObject={onDeleteObject}
      onZoomIntoObject={onZoomIntoObject}
      onOpenDocs={onOpenDocs}
    />
  );
}
