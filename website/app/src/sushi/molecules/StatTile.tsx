import React from 'react';

interface StatTileProps {
  label: string;
  children: React.ReactNode;
}

export const StatTile: React.FC<StatTileProps> = ({ label, children }) => (
  <div className="rounded-xl border border-rock-750 bg-rock-900 p-3">
    <div className="text-[10px] font-semibold uppercase tracking-wider text-rock-400">{label}</div>
    <div className="mt-1 text-xl font-bold text-rock-0 flex items-center gap-1.5">{children}</div>
  </div>
);
