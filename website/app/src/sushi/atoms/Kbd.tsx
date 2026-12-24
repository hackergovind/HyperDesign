import React from 'react';

export const Kbd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="px-2 py-0.5 rounded bg-rock-800 border border-rock-700 font-mono text-[10px] text-cyan-300 whitespace-nowrap">
    {children}
  </kbd>
);
