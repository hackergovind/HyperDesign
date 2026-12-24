import React from 'react';
import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  size?: 'sm' | 'md';
  autoFocus?: boolean;
  className?: string;
}

const SIZE = {
  sm: { input: 'h-8 pl-8 pr-2.5 rounded-lg', icon: 'left-2.5' },
  md: { input: 'h-9 pl-9 pr-3 rounded-lg', icon: 'left-3' },
};

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder,
  size = 'md',
  autoFocus,
  className = '',
}) => (
  <div className={`relative ${className}`}>
    <Search
      className={`w-3.5 h-3.5 text-rock-400 absolute ${SIZE[size].icon} top-1/2 -translate-y-1/2 pointer-events-none`}
    />
    <input
      autoFocus={autoFocus}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full ${SIZE[size].input} bg-rock-900 border border-rock-750 text-xs text-rock-0 placeholder:text-rock-500 focus:outline-none focus:border-n8n-400`}
    />
  </div>
);
