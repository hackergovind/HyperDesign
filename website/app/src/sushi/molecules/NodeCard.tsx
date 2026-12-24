import React from 'react';
import { AlertOctagon, CheckCircle2, PauseCircle } from 'lucide-react';
import type { SvgRuntimeState } from '../../types';
import { getNodeVisual, type NodeVisualMeta } from '../icons/nodeVisual';
import { NodeIcon } from '../atoms/NodeIcon';

export interface NodeCardProps {
  meta: NodeVisualMeta;
  state: SvgRuntimeState;
  selected?: boolean;
  compact?: boolean;
}

const TileStatusIcon: React.FC<{ state: SvgRuntimeState }> = ({ state }) => {
  if (state === 'active') return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />;
  if (state === 'off') return <PauseCircle className="w-3.5 h-3.5 text-neutral-400" />;
  return <AlertOctagon className="w-3.5 h-3.5 text-red-500" />;
};

export const NodeCard: React.FC<NodeCardProps> = ({
  meta,
  state,
  selected = false,
  compact = false,
}) => {
  const { color } = getNodeVisual(meta);
  const isError = state === 'error';
  const isOff = state === 'off';

  const borderColor = isError ? '#ef4444' : selected ? '#e1ff00' : '#d4d4d8';

  const tileShadow = selected
    ? 'shadow-[0_0_0_4px_rgba(225,255,0,0.35),0_8px_20px_rgba(0,0,0,0.08)]'
    : isError
    ? 'shadow-[0_0_0_3px_rgba(239,68,68,0.18),0_4px_12px_rgba(0,0,0,0.06)]'
    : 'shadow-[0_2px_8px_rgba(0,0,0,0.06)] group-hover:shadow-[0_6px_16px_rgba(0,0,0,0.1)]';

  return (
    <div className={`w-full flex flex-col items-center select-none ${isOff ? 'opacity-65' : ''}`}>
      {/* Iconic n8n White Rounded-Square Tile */}
      <div
        className={`relative bg-rock-925 rounded-2xl border-[1.5px] flex items-center justify-center transition-all ${
          compact ? 'w-[76px] h-[76px]' : 'w-[88px] h-[88px]'
        } ${tileShadow}`}
        style={{ borderColor }}
      >
        {/* Subtle left n8n input connector nub */}
        <span
          className="absolute -left-[5px] top-1/2 -translate-y-1/2 w-2.5 h-3.5 rounded-sm bg-neutral-400 dark:bg-neutral-500 border border-white dark:border-neutral-800"
          aria-hidden
        />

        {/* Centered bold animated system design SVG */}
        <NodeIcon meta={meta} size={compact ? 'md' : 'lg'} state={state} />

        {/* Subtle colored top accent bar for instant category scanning */}
        <span
          className="absolute top-0 left-4 right-4 h-[2.5px] rounded-b-full opacity-75"
          style={{ backgroundColor: isError ? '#ef4444' : isOff ? '#9ca3af' : color }}
        />

        {/* n8n Corner Execution Status Badge */}
        <span className="absolute bottom-1.5 right-1.5 flex items-center justify-center bg-rock-925 rounded-full">
          <TileStatusIcon state={state} />
        </span>
      </div>

      {/* n8n Signature External Label Below Tile */}
      <div className="mt-2 px-1 text-center w-full max-w-[144px]">
        <div className="text-[12px] font-semibold text-rock-50 leading-tight line-clamp-2">
          {meta.name}
        </div>
        {!compact && (
          <div className="mt-0.5 text-[10px] text-rock-400 truncate font-medium">
            {meta.mode === 'executable' ? 'SIM' : 'DESIGN'}
            {meta.inPort && meta.outPort ? ` · ${meta.inPort} → ${meta.outPort}` : ''}
          </div>
        )}
      </div>
    </div>
  );
};
