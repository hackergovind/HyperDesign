import React from 'react';

interface CreateNameFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder: string;
  submitLabel: React.ReactNode;
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
}

export const CreateNameForm: React.FC<CreateNameFormProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder,
  submitLabel,
  className = 'flex gap-1.5',
  inputClassName = 'flex-1 min-w-0 rounded-md bg-rock-950 border border-rock-700 px-2 py-1 text-xs text-rock-100 placeholder:text-rock-500 focus:outline-none focus:border-n8n-400',
  buttonClassName = 'px-2 py-1 rounded bg-rock-800 hover:bg-rock-700 text-xs',
}) => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      if (!value.trim()) return;
      onSubmit();
    }}
    className={className}
  >
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputClassName}
    />
    <button type="submit" className={buttonClassName}>
      {submitLabel}
    </button>
  </form>
);
