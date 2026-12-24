import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'xs' | 'sm' | 'md';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-n8n-400 hover:bg-n8n-500 text-neutral-900 font-bold shadow-sm',
  secondary: 'bg-rock-800 hover:bg-rock-700 border border-rock-700 text-rock-100 font-semibold',
  danger:
    'bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 text-[#b91c1c] dark:text-[#fca5a5] font-medium',
  ghost: 'text-rock-300 hover:bg-rock-800 hover:text-rock-0 font-medium',
};

const SIZE: Record<ButtonSize, string> = {
  xs: 'px-2 py-0.5 rounded-md text-[10px]',
  sm: 'h-8 px-2.5 rounded-lg text-xs',
  md: 'h-8 px-3.5 rounded-lg text-xs',
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    className={`inline-flex items-center justify-center gap-1.5 transition shrink-0 ${VARIANT[variant]} ${SIZE[size]} ${className}`}
  >
    {children}
  </button>
);
