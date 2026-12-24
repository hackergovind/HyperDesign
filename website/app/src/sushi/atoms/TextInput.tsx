import React from 'react';

type InputTone = 'inspector' | 'menu';

const TONE: Record<InputTone, string> = {
  inspector:
    'rounded-md bg-rock-900 border border-rock-750 px-2.5 py-1.5 text-rock-0 focus:border-cyan-400',
  menu: 'rounded-md bg-rock-950 border border-rock-700 px-2.5 py-1.5 text-rock-100 focus:border-n8n-400',
};

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  tone?: InputTone;
}

export const TextInput: React.FC<TextInputProps> = ({ tone = 'inspector', className = '', ...rest }) => (
  <input
    {...rest}
    className={`w-full text-xs placeholder:text-rock-500 focus:outline-none ${TONE[tone]} ${className}`}
  />
);
