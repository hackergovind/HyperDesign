import { useState, type MouseEvent, type RefObject } from 'react';
import type { SvgRegistryEntry } from '../../data/svgRegistry';
import type { SimulationResult } from '../../simulation/engine';
import type {
  ActiveFilters,
  Diagram,
  DiagramPlacement,
  ModelConnection,
  ModelObject,
  ObjectKind,
  TeamRecord,
} from '../../types';
import { objectMatchesFilters } from '../../lib/filters';
import { useCanvasInteractions } from './useCanvasInteractions';
import { ConnectionLayer } from './ConnectionLayer';
import { DiagramNode } from './DiagramNode';
import { CanvasEmptyState } from './CanvasEmptyState';
import { CommentComposer, CommentLayer } from './CommentLayer';
import { CanvasContextMenu } from './CanvasContextMenu';

interface DiagramCanvasProps {
  svgRef?: RefObject<SVGSVGElement>;
  diagram: Diagram;
  allObjects: ModelObject[];
  allConnections: ModelConnection[];
  allDiagrams: Diagram[];
  teams: TeamRecord[];
  zoom: number;
  pan: { x: number; y: number };
  selectedObjectId: string | null;
  selectedConnectionId: string | null;
  filters: ActiveFilters;
  activeFlowId: string | null;
  activeFlowStepIndex: number | null;
  commentMode: boolean;
  onPanChange: (pan: { x: number; y: number }) => void;
  onWheelZoom: (deltaY: number) => void;
  onSelectObject: (id: string | null) => void;
  onSelectConnection: (id: string | null) => void;
  onMovePlacement: (objectId: string, x: number, y: number) => void;
  onResizePlacement: (objectId: string, width: number, height: number) => void;
  onDoubleClickCanvas: (x: number, y: number, kind?: ObjectKind) => void;
  onCreateConnection: (sourceId: string, targetId: string) => void;
  onFlipConnection: (connId: string) => void;
  onDeleteConnection: (connId: string) => void;
  onDuplicateObject: (objectId: string) => void;
  onRemoveFromDiagram: (objectId: string) => void;
  onZoomIntoObject: (objectId: string) => void;
  onAddComment: (x: number, y: number, text: string) => void;
  onReplyComment: (commentId: string, text: string) => void;
  onToggleResolveComment: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
  onLoadSample: () => void;
  onDropSvgNode?: (entry: SvgRegistryEntry, x: number, y: number) => void;
  invalidEdgeIds?: Set<string>;
  simResult?: SimulationResult | null;
}

export function DiagramCanvas({
  svgRef,
  diagram,
  allObjects,
  allConnections,
  allDiagrams,
  teams,
  zoom,
  pan,
  selectedObjectId,
  selectedConnectionId,
  filters,
  activeFlowId,
  activeFlowStepIndex,
  commentMode,
  onPanChange,
  onWheelZoom,
  onSelectObject,
  onSelectConnection,
  onMovePlacement,
  onResizePlacement,
  onDoubleClickCanvas,
  onCreateConnection,
  onFlipConnection,
  onDeleteConnection,
  onDuplicateObject,
  onRemoveFromDiagram,
  onZoomIntoObject,
  onAddComment,
  onReplyComment,
  onToggleResolveComment,
  onDeleteComment,
  onLoadSample,
  onDropSvgNode,
  invalidEdgeIds,
  simResult,
}: DiagramCanvasProps) {
  const {
    containerRef,
    draggingPan,
    setDraggingPan,
    draggingNode,
    setDraggingNode,
    setResizingNode,
    connectingFrom,
    setConnectingFrom,
    contextMenu,
    setContextMenu,
    toCanvasCoords,
  } = useCanvasInteractions({
    pan,
    zoom,
    onPanChange,
    onMovePlacement,
    onResizePlacement,
    onCreateConnection,
  });

  const [isDragOver, setIsDragOver] = useState(false);
  const [openCommentId, setOpenCommentId] = useState<string | null>(null);
  const [pendingCommentPos, setPendingCommentPos] = useState<{ x: number; y: number } | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  const placedNodes = diagram.placements
    .map((p) => {
      const obj = allObjects.find((o) => o.id === p.objectId);
      return obj ? { placement: p, obj } : null;
    })
    .filter((item): item is { placement: DiagramPlacement; obj: ModelObject } => item !== null)
    .sort((a, b) => {
      if (a.obj.kind === 'group' && b.obj.kind !== 'group') return -1;
      if (a.obj.kind !== 'group' && b.obj.kind === 'group') return 1;
      return 0;
    });

  const placementMap = new Map(placedNodes.map((item) => [item.obj.id, item.placement]));

  const activeFlow = activeFlowId ? diagram.flows.find((f) => f.id === activeFlowId) : null;
  const flowStepByConnId = new Map<string, number>();
  activeFlow?.steps.forEach((s, idx) => flowStepByConnId.set(s.connectionId, idx + 1));

  const handlePostComment = (trimmed: string) => {
    if (!pendingCommentPos) return;
    onAddComment(pendingCommentPos.x, pendingCommentPos.y, trimmed);
    setPendingCommentPos(null);
    setNewCommentText('');
  };

  const handleNodeMouseDown = (e: MouseEvent, obj: ModelObject, placement: DiagramPlacement) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    setContextMenu(null);
    onSelectObject(obj.id);
    setDraggingNode({
      id: obj.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: placement.x,
      origY: placement.y,
    });
  };

  const handleNodeContextMenu = (e: MouseEvent, objId: string) => {
    e.preventDefault();
    e.stopPropagation();
    onSelectObject(objId);
    setContextMenu({ type: 'node', screenX: e.clientX, screenY: e.clientY, objectId: objId });
  };

  const handleStartConnect = (e: MouseEvent, objId: string) => {
    e.stopPropagation();
    const pt = toCanvasCoords(e.clientX, e.clientY);
    setConnectingFrom({ sourceId: objId, mouseX: pt.x, mouseY: pt.y });
  };

  const handleStartResize = (e: MouseEvent, obj: ModelObject, placement: DiagramPlacement) => {
    e.stopPropagation();
    setResizingNode({
      id: obj.id,
      startX: e.clientX,
      startY: e.clientY,
      origW: placement.width,
      origH: placement.height,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={(e) => {
        if (e.button !== 0) return;
        setContextMenu(null);
        if (commentMode) {
          const pt = toCanvasCoords(e.clientX, e.clientY);
          setPendingCommentPos(pt);
          setNewCommentText('');
          return;
        }
        setOpenCommentId(null);
        onSelectObject(null);
        onSelectConnection(null);
        setDraggingPan({ startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y });
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        if ((e.target as HTMLElement).closest('[data-node-id]')) return;
        const pt = toCanvasCoords(e.clientX, e.clientY);
        setContextMenu({
          type: 'canvas',
          screenX: e.clientX,
          screenY: e.clientY,
          canvasX: Math.round(pt.x - 100),
          canvasY: Math.round(pt.y - 54),
        });
      }}
      onDragOver={(e) => {
        if (!onDropSvgNode) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        if (!isDragOver) setIsDragOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsDragOver(false);
        }
      }}
      onDrop={(e) => {
        setIsDragOver(false);
        if (!onDropSvgNode) return;
        const raw = e.dataTransfer.getData('application/x-sds-svg-node');
        if (!raw) return;
        e.preventDefault();
        try {
          const entry = JSON.parse(raw) as SvgRegistryEntry;
          const pt = toCanvasCoords(e.clientX, e.clientY);
          onDropSvgNode(entry, Math.round(pt.x - 72), Math.round(pt.y - 44));
        } catch {
          // ignore invalid drop payload
        }
      }}
      onDoubleClick={(e) => {
        if ((e.target as HTMLElement).closest('[data-node-id]')) return;
        const pt = toCanvasCoords(e.clientX, e.clientY);
        onDoubleClickCanvas(Math.round(pt.x - 100), Math.round(pt.y - 54), 'system');
      }}
      onWheel={(e) => onWheelZoom(e.deltaY)}
      className={`relative w-full h-full overflow-hidden background-dots ${
        commentMode
          ? 'cursor-crosshair'
          : draggingPan || draggingNode
          ? 'cursor-grabbing'
          : 'cursor-default'
      } ${isDragOver ? 'ring-2 ring-inset ring-n8n-400 bg-n8n-400/5' : ''}`}
      style={{ backgroundPosition: `${pan.x}px ${pan.y + 10}px` }}
    >
      {isDragOver && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-full bg-n8n-400 text-neutral-900 text-xs font-semibold shadow-lg">
          Drop node here
        </div>
      )}

      {/* Empty State — n8n "Add first step..." */}
      {placedNodes.length === 0 && (
        <CanvasEmptyState
          onAddFirst={() => onDoubleClickCanvas(520, 310, 'system')}
          onLoadSample={onLoadSample}
        />
      )}

      {/* Transformed Canvas Layer */}
      <div
        className="absolute inset-0 origin-top-left pointer-events-none"
        style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
      >
        {/* SVG Connections */}
        <ConnectionLayer
          svgRef={svgRef}
          connections={allConnections}
          placementMap={placementMap}
          allObjects={allObjects}
          selectedConnectionId={selectedConnectionId}
          activeFlowStepIndex={activeFlowStepIndex}
          flowStepByConnId={flowStepByConnId}
          hasActiveFlow={Boolean(activeFlow)}
          invalidEdgeIds={invalidEdgeIds}
          simResult={simResult}
          connectingFrom={connectingFrom}
          onSelectConnection={onSelectConnection}
          onOpenConnectionMenu={(connId, screenX, screenY) =>
            setContextMenu({ type: 'connection', screenX, screenY, connId })
          }
        />

        {/* Nodes */}
        {placedNodes.map(({ placement, obj }) => (
          <DiagramNode
            key={obj.id}
            placement={placement}
            obj={obj}
            isSelected={selectedObjectId === obj.id}
            matches={objectMatchesFilters(obj, filters)}
            team={teams.find((t) => t.id === obj.teamId)}
            childDiagram={allDiagrams.find((d) => d.parentObjectId === obj.id)}
            simNode={simResult?.nodeResults[obj.id]}
            onNodeMouseDown={handleNodeMouseDown}
            onNodeContextMenu={handleNodeContextMenu}
            onZoomInto={onZoomIntoObject}
            onStartConnect={handleStartConnect}
            onStartResize={handleStartResize}
          />
        ))}

        {/* Pending New Comment Pin Composer */}
        {pendingCommentPos && (
          <CommentComposer
            x={pendingCommentPos.x}
            y={pendingCommentPos.y}
            text={newCommentText}
            onTextChange={setNewCommentText}
            onCancel={() => setPendingCommentPos(null)}
            onPost={handlePostComment}
          />
        )}

        {/* Existing Comment Pins & Interactive Threads */}
        <CommentLayer
          comments={diagram.comments}
          openCommentId={openCommentId}
          onOpenCommentChange={setOpenCommentId}
          onReplyComment={onReplyComment}
          onToggleResolveComment={onToggleResolveComment}
          onDeleteComment={onDeleteComment}
        />
      </div>

      {/* Right-Click Context Menu */}
      {contextMenu && (
        <CanvasContextMenu
          menu={contextMenu}
          onClose={() => setContextMenu(null)}
          onAddAt={(canvasX, canvasY, kind) => onDoubleClickCanvas(canvasX, canvasY, kind)}
          onCommentAt={(x, y) => setPendingCommentPos({ x, y })}
          onZoomIntoObject={onZoomIntoObject}
          onDuplicateObject={onDuplicateObject}
          onRemoveFromDiagram={onRemoveFromDiagram}
          onFlipConnection={onFlipConnection}
          onDeleteConnection={onDeleteConnection}
        />
      )}
    </div>
  );
}
