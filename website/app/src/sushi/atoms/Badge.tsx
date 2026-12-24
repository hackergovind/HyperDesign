import React from 'react';

type BadgeTone = 'accent' | 'neutral' | 'success' | 'muted';

const TONE: Record<BadgeTone, string> = {
  accent: 'bg-n8n-400/25 border border-n8n-600/35 dark:border-n8n-400/35 text-n8n-300',
  neutral: 'bg-rock-800 text-rock-400',
  success: 'bg-emerald-500/15 text-emerald-500',
  muted: 'bg-rock-900 border border-rock-750 text-rock-200',
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  title?: string;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ tone = 'accent', className = '', title, children }) => (
  <span
    title={title}
    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${TONE[tone]} ${className}`}
  >
    {children}
  </span>
);
