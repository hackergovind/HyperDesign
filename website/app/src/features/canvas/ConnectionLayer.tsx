import type { RefObject } from 'react';
import type { DiagramPlacement, ModelConnection, ModelObject } from '../../types';
import type { SimulationResult } from '../../simulation/engine';
import type { ConnectingFrom } from './canvasTypes';
import { rectEdgePoint } from './canvasGeometry';
import { ConnectionDefs } from './ConnectionDefs';
import { ConnectionEdge } from './ConnectionEdge';

interface ConnectionLayerProps {
  svgRef?: RefObject<SVGSVGElement>;
  connections: ModelConnection[];
  placementMap: Map<string, DiagramPlacement>;
  allObjects: ModelObject[];
  selectedConnectionId: string | null;
  activeFlowStepIndex: number | null;
  flowStepByConnId: Map<string, number>;
  hasActiveFlow: boolean;
  invalidEdgeIds?: Set<string>;
  simResult?: SimulationResult | null;
  connectingFrom: ConnectingFrom | null;
  onSelectConnection: (id: string | null) => void;
  onOpenConnectionMenu: (connId: string, screenX: number, screenY: number) => void;
}

export function ConnectionLayer({
  svgRef,
  connections,
  placementMap,
  allObjects,
  selectedConnectionId,
  activeFlowStepIndex,
  flowStepByConnId,
  hasActiveFlow,
  invalidEdgeIds,
  simResult,
  connectingFrom,
  onSelectConnection,
  onOpenConnectionMenu,
}: ConnectionLayerProps) {
  const visibleConnections = connections.filter(
    (c) => placementMap.has(c.sourceId) && placementMap.has(c.targetId)
  );

  return (
    <svg
      ref={svgRef}
      className="overflow-visible absolute inset-0 w-full h-full pointer-events-none"
    >
      <ConnectionDefs />

      {visibleConnections.map((conn) => {
        const srcP = placementMap.get(conn.sourceId);
        const tgtP = placementMap.get(conn.targetId);
        if (!srcP || !tgtP) return null;

        const srcObj = allObjects.find((o) => o.id === conn.sourceId);
        const tgtObj = allObjects.find((o) => o.id === conn.targetId);
        const stepNum = flowStepByConnId.get(conn.id);
        const isCurrentStep = activeFlowStepIndex !== null && stepNum === activeFlowStepIndex + 1;
        const isInFlow = stepNum !== undefined;

        return (
          <ConnectionEdge
            key={conn.id}
            conn={conn}
            srcP={srcP}
            tgtP={tgtP}
            srcIsTile={Boolean(srcObj?.svgSlug)}
            tgtIsTile={Boolean(tgtObj?.svgSlug)}
            isSelected={selectedConnectionId === conn.id}
            stepNum={stepNum}
            isCurrentStep={isCurrentStep}
            isInFlow={isInFlow}
            dimmed={Boolean(hasActiveFlow && !isInFlow)}
            isInvalid={invalidEdgeIds?.has(conn.id) ?? false}
            edgeSim={simResult?.edgeResults[conn.id]}
            onSelect={(id) => onSelectConnection(id)}
            onMenu={(x, y) => onOpenConnectionMenu(conn.id, x, y)}
          />
        );
      })}

      {connectingFrom &&
        (() => {
          const srcP = placementMap.get(connectingFrom.sourceId);
          if (!srcP) return null;
          const s = rectEdgePoint(srcP, connectingFrom.mouseX, connectingFrom.mouseY);
          return (
            <line
              x1={s.x}
              y1={s.y}
              x2={connectingFrom.mouseX}
              y2={connectingFrom.mouseY}
              stroke="#e1ff00"
              strokeWidth={2.2}
              strokeDasharray="6 4"
              markerEnd="url(#arrow-active)"
            />
          );
        })()}
    </svg>
  );
}
