import React from 'react';
import { X } from 'lucide-react';

interface ModalHeaderProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  onClose: () => void;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({ icon, title, onClose }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2 text-sm font-semibold text-rock-0">
      {icon}
      <span>{title}</span>
    </div>
    <button type="button" onClick={onClose} className="text-rock-400 hover:text-rock-0">
      <X className="w-4 h-4" />
    </button>
  </div>
);
