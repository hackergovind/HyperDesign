import type { DiagramPlacement, ModelConnection } from '../../types';
import type { SimulationResult } from '../../simulation/engine';
import { n8nBezierPath } from './canvasGeometry';
import { particleDurationSec, resolveEdgeStroke } from './edgeStyle';

type EdgeSim = SimulationResult['edgeResults'][string];

interface ConnectionEdgeProps {
  conn: ModelConnection;
  srcP: DiagramPlacement;
  tgtP: DiagramPlacement;
  srcIsTile: boolean;
  tgtIsTile: boolean;
  isSelected: boolean;
  stepNum?: number;
  isCurrentStep: boolean;
  isInFlow: boolean;
  dimmed: boolean;
  isInvalid: boolean;
  edgeSim?: EdgeSim;
  onSelect: (id: string) => void;
  onMenu: (clientX: number, clientY: number) => void;
}

export function ConnectionEdge({
  conn,
  srcP,
  tgtP,
  srcIsTile,
  tgtIsTile,
  isSelected,
  stepNum,
  isCurrentStep,
  isInFlow,
  dimmed,
  isInvalid,
  edgeSim,
  onSelect,
  onMenu,
}: ConnectionEdgeProps) {
  const { start, end, pathD, labelX, labelY } = n8nBezierPath(srcP, tgtP, srcIsTile, tgtIsTile);
  const active = isSelected || isInFlow;
  const stroke = resolveEdgeStroke({ isInvalid, edgeSim, isSelectedOrInFlow: active, isFuture: conn.status === 'future' });
  const labelWidth = Math.min(220, Math.max(70, (conn.label?.length || 0) * 6.5 + (stepNum ? 44 : 22)));

  return (
    <g
      className="pointer-events-auto cursor-pointer"
      style={{ opacity: dimmed ? 0.22 : 1 }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(conn.id);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onMenu(e.clientX, e.clientY);
      }}
    >
      <path d={pathD} fill="none" stroke="transparent" strokeWidth={16} />
      <path
        d={pathD}
        fill="none"
        stroke={stroke}
        strokeWidth={isSelected || isCurrentStep ? 2.8 : isInFlow ? 2.4 : 2}
        strokeDasharray={isInvalid ? '5 4' : isInFlow || conn.status === 'future' ? '6 4' : undefined}
        markerEnd={active ? 'url(#arrow-active)' : 'url(#arrow-default)'}
        markerStart={
          conn.direction === 'two-way'
            ? active
              ? 'url(#arrow-active)'
              : 'url(#arrow-default)'
            : undefined
        }
      />
      {/* n8n Connection Endpoints */}
      <circle cx={start.x} cy={start.y} r={3.5} fill={stroke} />
      <circle cx={end.x} cy={end.y} r={3} fill={stroke} opacity={0.7} />
      {/* Live Simulated Traffic Flow Particle */}
      {edgeSim && edgeSim.rps > 0 && edgeSim.status !== 'offline' && (
        <circle r={4} fill={stroke}>
          <animateMotion dur={`${particleDurationSec(edgeSim.rps)}s`} repeatCount="indefinite" path={pathD} />
        </circle>
      )}
      {(conn.label || stepNum) && (
        <g transform={`translate(${labelX}, ${labelY})`}>
          <rect
            x={-labelWidth / 2}
            y={-12}
            width={labelWidth}
            height={24}
            rx={12}
            fill={isCurrentStep ? '#f9ffcf' : 'var(--pill-bg)'}
            stroke={active ? '#e1ff00' : '#9e6199'}
            strokeWidth={isCurrentStep ? 1.5 : 1}
          />
          {stepNum && (
            <g transform={`translate(${-labelWidth / 2 + 12}, 0)`}>
              <circle r={8} fill="#e1ff00" />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill="#171717"
                fontSize={10}
                fontWeight={700}
              >
                {stepNum}
              </text>
            </g>
          )}
          <text
            x={stepNum ? 9 : 0}
            textAnchor="middle"
            dominantBaseline="central"
            fill={isCurrentStep ? '#171717' : 'var(--pill-text)'}
            fontSize={11.5}
            fontWeight={600}
          >
            {conn.label}
          </text>
        </g>
      )}
    </g>
  );
}
