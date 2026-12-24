import React from 'react';

type SelectTone = 'inspector';

const TONE: Record<SelectTone, string> = {
  inspector:
    'rounded-md bg-rock-900 border border-rock-750 px-2 py-1.5 text-rock-100 focus:border-cyan-400',
};

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  tone?: SelectTone;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  tone = 'inspector',
  className = '',
  children,
  ...rest
}) => (
  <select {...rest} className={`w-full text-xs focus:outline-none ${TONE[tone]} ${className}`}>
    {children}
  </select>
);
