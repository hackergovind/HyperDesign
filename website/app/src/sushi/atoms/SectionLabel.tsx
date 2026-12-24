import React from 'react';

interface SectionLabelProps {
  className?: string;
  children: React.ReactNode;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ className = '', children }) => (
  <div className={`text-[10px] font-semibold uppercase tracking-wider text-rock-400 ${className}`}>
    {children}
  </div>
);
