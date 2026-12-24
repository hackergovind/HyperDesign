import React from 'react';

type TextAreaTone = 'inspector' | 'menu';

const TONE: Record<TextAreaTone, string> = {
  inspector:
    'rounded-md bg-rock-900 border border-rock-750 px-2.5 py-1.5 text-rock-100 focus:border-cyan-400',
  menu: 'rounded-md bg-rock-950 border border-rock-700 px-2.5 py-1.5 text-rock-100 focus:border-n8n-400',
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  tone?: TextAreaTone;
}

export const TextArea: React.FC<TextAreaProps> = ({ tone = 'inspector', className = '', ...rest }) => (
  <textarea
    {...rest}
    className={`w-full text-xs placeholder:text-rock-500 focus:outline-none ${TONE[tone]} ${className}`}
  />
);
