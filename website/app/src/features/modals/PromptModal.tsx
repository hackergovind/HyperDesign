import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Modal } from '../../sushi/atoms/Modal';
import { ModalHeader } from '../../sushi/molecules/ModalHeader';

interface PromptModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (text: string) => void;
  onLoadSample: () => void;
}

export function PromptModal({ open, onClose, onSubmit, onLoadSample }: PromptModalProps) {
  const [text, setText] = useState('');
  if (!open) return null;

  return (
    <Modal
      onClose={onClose}
      align="bottom"
      widthClass="w-full max-w-lg"
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl p-4 space-y-3"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          onSubmit(text.trim());
          setText('');
          onClose();
        }}
        className="space-y-3"
      >
        <ModalHeader
          icon={<Sparkles className="w-4 h-4 text-cyan-300" />}
          title={<span className="text-xs">Prompt C4 Object</span>}
          onClose={onClose}
        />
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe a system, API, database, or person to add..."
          className="w-full rounded-lg bg-rock-900 border border-rock-750 px-3 py-2 text-xs text-rock-0 placeholder:text-rock-500 focus:outline-none focus:border-cyan-400"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              onLoadSample();
              onClose();
            }}
            className="px-3 py-1.5 rounded-lg bg-rock-800 hover:bg-rock-700 text-xs text-cyan-300"
          >
            Generate Blogwoman sample
          </button>
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-xs font-semibold text-white"
          >
            Add to canvas
          </button>
        </div>
      </form>
    </Modal>
  );
}
