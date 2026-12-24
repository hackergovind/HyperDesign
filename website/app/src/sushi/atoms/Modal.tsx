import React from 'react';

type ModalAlign = 'center' | 'top' | 'bottom';

const ALIGN: Record<ModalAlign, string> = {
  center: 'items-center justify-center px-4',
  top: 'items-start justify-center pt-24 px-4',
  bottom: 'items-end justify-center pb-20 px-4',
};

interface ModalProps {
  onClose: () => void;
  align?: ModalAlign;
  widthClass?: string;
  panelClass?: string;
  overlayClass?: string;
  overlayTestId?: string;
  panelTestId?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  onClose,
  align = 'center',
  widthClass = 'w-full max-w-md',
  panelClass = 'rounded-xl border border-rock-750 bg-rock-925 shadow-2xl',
  overlayClass = 'bg-black/60',
  overlayTestId,
  panelTestId,
  children,
}) => (
  <div
    data-testid={overlayTestId}
    onClick={onClose}
    className={`fixed inset-0 z-50 ${overlayClass} backdrop-blur-[2px] flex ${ALIGN[align]}`}
  >
    <div
      data-testid={panelTestId}
      onClick={(e) => e.stopPropagation()}
      className={`${widthClass} ${panelClass}`}
    >
      {children}
    </div>
  </div>
);
