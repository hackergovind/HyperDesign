import React from 'react';

interface DropdownPanelProps {
  className?: string;
  children: React.ReactNode;
}

export const DropdownPanel: React.FC<DropdownPanelProps> = ({ className = '', children }) => (
  <div
    className={`absolute rounded-lg border border-rock-700 bg-rock-925 shadow-2xl z-50 ${className}`}
  >
    {children}
  </div>
);
