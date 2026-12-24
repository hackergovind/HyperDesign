import React from 'react';

interface FormFieldProps {
  label: string;
  className?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({ label, className = '', children }) => (
  <div className={className}>
    <label className="text-[11px] text-rock-400 block mb-1">{label}</label>
    {children}
  </div>
);
