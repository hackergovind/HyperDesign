import { useEffect, useMemo, useState } from 'react';
import { TOOL_DOCS, type ToolDoc } from '../../data/toolDocs';
import { Modal } from '../../sushi/atoms/Modal';
import { DocsEdgeTab } from './DocsEdgeTab';
import { DocsHeader } from './DocsHeader';
import { ToolDocDetail } from './ToolDocDetail';
import { ToolDocsBrowser } from './ToolDocsBrowser';
import { countDocGroups } from './docsFilters';

interface ToolDocsDrawerProps {
  open: boolean;
  initialSlug?: string | null;
  onOpen: () => void;
  onClose: () => void;
}

export function ToolDocsDrawer({ open, initialSlug, onOpen, onClose }: ToolDocsDrawerProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [browseAll, setBrowseAll] = useState(true);

  useEffect(() => {
    if (!open) return;
    if (initialSlug && TOOL_DOCS.some((d) => d.slug === initialSlug)) {
      setSelectedSlug(initialSlug);
      setBrowseAll(false);
    } else {
      setBrowseAll(true);
    }
  }, [open, initialSlug]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const counts = useMemo(() => countDocGroups(), []);
  const activeDoc: ToolDoc =
    TOOL_DOCS.find((d) => d.slug === selectedSlug) ?? TOOL_DOCS[0];

  if (!open) return <DocsEdgeTab onOpen={onOpen} />;

  return (
    <Modal
      onClose={onClose}
      overlayTestId="tool-docs-overlay"
      panelTestId="tool-docs-modal"
      overlayClass="bg-black/55"
      widthClass={browseAll ? 'w-full max-w-4xl h-[82vh] max-h-[680px]' : 'w-full max-w-2xl max-h-[82vh]'}
      panelClass="rounded-2xl border border-rock-750 bg-rock-925 shadow-2xl flex flex-col overflow-hidden transition-all"
    >
      <DocsHeader
        browseAll={browseAll}
        docCount={counts.all}
        activeDoc={activeDoc}
        onBrowseAll={() => setBrowseAll(true)}
        onClose={onClose}
      />

      {browseAll ? (
        <ToolDocsBrowser
          onSelectDoc={(slug) => {
            setSelectedSlug(slug);
            setBrowseAll(false);
          }}
        />
      ) : (
        <ToolDocDetail doc={activeDoc} />
      )}
    </Modal>
  );
}
