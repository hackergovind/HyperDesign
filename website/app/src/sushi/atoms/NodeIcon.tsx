import React from 'react';
import type { SvgRuntimeState } from '../../types';
import { AnimatedSystemIcon } from '../icons/AnimatedSystemIcons';
import { getNodeVisual, type NodeVisualMeta } from '../icons/nodeVisual';

interface NodeIconProps {
  meta: NodeVisualMeta;
  size?: 'sm' | 'md' | 'lg';
  state?: SvgRuntimeState;
}

const BOX: Record<NonNullable<NodeIconProps['size']>, string> = {
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-12 w-12 rounded-xl',
  lg: 'h-14 w-14 rounded-xl',
};

const GLYPH: Record<NonNullable<NodeIconProps['size']>, string> = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-10 h-10',
};

export const NodeIcon: React.FC<NodeIconProps> = ({ meta, size = 'md', state = 'active' }) => {
  const { iconKey, color, bg, border } = getNodeVisual(meta);
  return (
    <div
      className={`${BOX[size]} border flex items-center justify-center shrink-0 transition-transform`}
      style={{ backgroundColor: bg, borderColor: border }}
    >
      <AnimatedSystemIcon iconKey={iconKey} color={color} state={state} className={GLYPH[size]} />
    </div>
  );
};
