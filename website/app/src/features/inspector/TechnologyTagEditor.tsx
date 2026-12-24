import { useState, type FormEvent } from 'react';

interface TechnologyTagEditorProps {
  tags: string[];
  onRemove: (tag: string) => void;
  onAdd: (tag: string) => void;
  placeholder: string;
}

export function TechnologyTagEditor({ tags, onRemove, onAdd, placeholder }: TechnologyTagEditorProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onAdd(draft.trim());
    setDraft('');
  };

  return (
    <div>
      <label className="text-[11px] text-rock-400 block mb-1">Technology</label>
      <div className="flex flex-wrap gap-1 mb-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-rock-800 text-cyan-300 border border-rock-700"
          >
            {t}
            <button type="button" onClick={() => onRemove(t)}>
              ×
            </button>
          </span>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-1.5">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-md bg-rock-900 border border-rock-750 px-2 py-1 text-rock-100 focus:outline-none focus:border-cyan-400"
        />
        <button type="submit" className="px-2 py-1 rounded-md bg-rock-800 hover:bg-rock-700">
          Add
        </button>
      </form>
    </div>
  );
}
