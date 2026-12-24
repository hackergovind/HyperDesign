import React from 'react';

interface FilterChipProps {
  active: boolean;
  onClick: () => void;
  title?: string;
  className?: string;
  children: React.ReactNode;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  active,
  onClick,
  title,
  className = '',
  children,
}) => (
  <button
    type="button"
    title={title}
    onClick={onClick}
    className={`px-2 py-0.5 rounded border text-[11px] transition ${
      active
        ? 'bg-n8n-400/20 border-n8n-400 text-n8n-300'
        : 'bg-rock-950 border-rock-700 text-rock-300 hover:text-rock-0'
    } ${className}`}
  >
    {children}
  </button>
);
