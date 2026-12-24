import React from 'react';
import { Check, Copy } from 'lucide-react';
import { useClipboard } from '../../hooks/useClipboard';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = 'px-3 py-2 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-white font-semibold flex items-center gap-1.5',
}) => {
  const { copied, copy } = useClipboard();
  return (
    <button type="button" onClick={() => copy(text)} className={className}>
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
};
