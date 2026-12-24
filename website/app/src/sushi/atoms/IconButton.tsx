import React from 'react';

type IconButtonSize = 'sm' | 'md' | 'lg';
type IconButtonLook = 'ghost' | 'muted' | 'outline' | 'panel';

const SIZE: Record<IconButtonSize, string> = {
  sm: 'h-7 w-7 rounded-md',
  md: 'h-8 w-8 rounded-lg',
  lg: 'h-9 w-9 rounded-lg',
};

const LOOK: Record<IconButtonLook, { idle: string; active: string }> = {
  ghost: {
    idle: 'text-rock-300 hover:bg-rock-800 hover:text-rock-0',
    active: 'bg-n8n-400/20 text-n8n-300',
  },
  muted: {
    idle: 'text-rock-400 hover:bg-rock-800 hover:text-rock-0',
    active: 'bg-n8n-400/20 text-n8n-300',
  },
  outline: {
    idle: 'border border-rock-700 bg-rock-800 text-rock-200 hover:bg-rock-700 hover:text-rock-0',
    active: 'border border-n8n-400 bg-n8n-400/15 text-n8n-300',
  },
  panel: {
    idle: 'bg-rock-925 hover:bg-rock-800 border border-rock-600 text-rock-200 hover:text-rock-0 shadow-sm',
    active: 'bg-n8n-400/20 border border-n8n-400 text-n8n-300',
  },
};

interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  size?: IconButtonSize;
  look?: IconButtonLook;
  active?: boolean;
  title?: string;
  children: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  size = 'sm',
  look = 'ghost',
  active = false,
  title,
  className = '',
  disabled,
  children,
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    disabled={disabled}
    title={title}
    className={`${SIZE[size]} flex items-center justify-center transition ${
      disabled ? 'text-rock-600 cursor-not-allowed' : active ? LOOK[look].active : LOOK[look].idle
    } ${className}`}
  >
    {children}
  </button>
);
