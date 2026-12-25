import type { MouseEvent } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { KIND_MAP } from '../../data/catalog';
import type { Diagram, DiagramPlacement, ModelObject, TeamRecord } from '../../types';
import type { SimulationResult } from '../../simulation/engine';
import { objectToNodeMeta } from '../../lib/nodeMeta';
import { NodeCard } from '../../sushi/molecules/NodeCard';
import { KindIcon } from './KindIcon';
import { NodeTelemetryPill } from './NodeTelemetryPill';

interface DiagramNodeProps {
  placement: DiagramPlacement;
  obj: ModelObject;
  isSelected: boolean;
  matches: boolean;
  team?: TeamRecord;
  childDiagram?: Diagram;
  simNode?: SimulationResult['nodeResults'][string];
  onNodeMouseDown: (e: MouseEvent, obj: ModelObject, placement: DiagramPlacement) => void;
  onNodeContextMenu: (e: MouseEvent, objId: string) => void;
  onZoomInto: (objId: string) => void;
  onStartConnect: (e: MouseEvent, objId: string) => void;
  onStartResize: (e: MouseEvent, obj: ModelObject, placement: DiagramPlacement) => void;
}

export function DiagramNode({
  placement,
  obj,
  isSelected,
  matches,
  team,
  childDiagram,
  simNode,
  onNodeMouseDown,
  onNodeContextMenu,
  onZoomInto,
  onStartConnect,
  onStartResize,
}: DiagramNodeProps) {
  const meta = KIND_MAP[obj.kind];

  return (
    <div
      data-node-id={obj.id}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      onMouseDown={(e) => onNodeMouseDown(e, obj, placement)}
      onContextMenu={(e) => onNodeContextMenu(e, obj.id)}
      style={{
        left: placement.x,
        top: placement.y,
        width: placement.width,
        height: obj.svgSlug ? placement.height : undefined,
        minHeight: placement.height,
        borderColor: obj.svgSlug ? 'transparent' : isSelected ? '#e1ff00' : meta.border,
        opacity: matches ? 1 : 0.22,
      }}
      className={`pointer-events-auto absolute rounded-xl group transition-shadow select-none cursor-grab active:cursor-grabbing ${
        obj.svgSlug
          ? 'border-0 p-0 bg-transparent flex items-start justify-center'
          : `border p-3.5 ${
              obj.kind === 'group'
                ? 'bg-rock-925/60 border-dashed'
                : obj.status === 'future'
                ? 'bg-rock-925 border-dashed shadow-sm'
                : 'bg-rock-925 shadow-sm hover:shadow-md'
            }`
      } ${
        !obj.svgSlug && isSelected
          ? 'ring-2 ring-n8n-400/70 shadow-[0_0_24px_rgba(225,255,0,0.35)]'
          : ''
      }`}
    >
      {obj.svgSlug ? (
        <>
          <NodeCard
            selected={isSelected}
            state={simNode?.suggestedState ?? obj.runtimeState ?? 'active'}
            meta={objectToNodeMeta(obj)}
          />
          {childDiagram && (
            <button
              type="button"
              data-testid={`drill-badge-${obj.id}`}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onZoomInto(obj.id);
              }}
              title={`Open internal L${childDiagram.level} diagram: ${childDiagram.name}`}
              className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-n8n-400 hover:bg-n8n-500 border border-neutral-900/20 text-neutral-900 text-[9.5px] font-extrabold shadow-md whitespace-nowrap transition"
            >
              <span>L{childDiagram.level} Internals</span>
              <ArrowUpRight className="w-2.5 h-2.5" />
            </button>
          )}
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
              style={{ backgroundColor: meta.badgeBg, color: meta.accent }}
            >
              <KindIcon kind={obj.kind} color={meta.accent} />
              <span>{meta.label}</span>
            </span>
            <div className="flex items-center gap-1">
              {obj.status !== 'live' && (
                <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-[#6d28d9] dark:text-[#c4b5fd] text-[9px] font-semibold uppercase">
                  {obj.status}
                </span>
              )}
              <span className="text-[10px] text-rock-500 font-mono">L{obj.level}</span>
            </div>
          </div>

          <div className="mt-2 text-sm font-semibold text-rock-0 leading-snug truncate">
            {obj.name}
          </div>

          {obj.description && (
            <p className="mt-1 text-[11px] text-rock-400 line-clamp-2 leading-relaxed">
              {obj.description}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-1">
            {obj.technology.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 rounded bg-rock-800 text-[10px] text-rock-200 border border-rock-750"
              >
                {tech}
              </span>
            ))}
            {team && (
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-medium border border-rock-750"
                style={{ color: team.color, backgroundColor: 'var(--canvas-bg)' }}
              >
                {team.name}
              </span>
            )}
          </div>

          {/* Drill-down Button for L1/L2 Objects */}
          {obj.level < 3 && obj.kind !== 'person' && obj.kind !== 'bot' && obj.kind !== 'group' && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onZoomInto(obj.id);
              }}
              title={childDiagram ? `Open ${childDiagram.name}` : `Zoom into ${obj.name} (create L${obj.level + 1} diagram)`}
              className={`${
                childDiagram ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              } mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rock-800 hover:bg-rock-700 border border-rock-700 text-[10px] text-cyan-300 transition`}
            >
              <ArrowUpRight className="w-3 h-3" />
              <span>{childDiagram ? 'Open child diagram' : `Drill into L${obj.level + 1}`}</span>
            </button>
          )}
        </>
      )}

      {/* Connection Port */}
      <button
        type="button"
        title="Drag to another object to connect"
        onMouseDown={(e) => onStartConnect(e, obj.id)}
        className={`opacity-0 group-hover:opacity-100 absolute h-6 w-6 rounded-md bg-rock-925 border border-n8n-400 text-n8n-400 flex items-center justify-center shadow-sm hover:bg-n8n-400 hover:text-neutral-900 transition ${
          obj.svgSlug
            ? 'right-[calc(50%-56px)] top-[32px]'
            : '-right-3 top-1/2 -translate-y-1/2'
        }`}
      >
        <Plus className="w-3 h-3" />
      </button>

      {/* Group / Node Resize Handle */}
      <div
        onMouseDown={(e) => onStartResize(e, obj, placement)}
        title="Drag to resize"
        className="opacity-0 group-hover:opacity-100 absolute right-1 bottom-1 h-3 w-3 rounded-sm border-r-2 border-b-2 border-rock-400 cursor-se-resize"
      />

      {/* Live Production Simulation Telemetry Pill */}
      {simNode && <NodeTelemetryPill nr={simNode} />}
    </div>
  );
}
