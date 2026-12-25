import { useState, type Dispatch, type SetStateAction } from 'react';

export interface OverlaysState {
  searchModalOpen: boolean;
  setSearchModalOpen: Dispatch<SetStateAction<boolean>>;
  diagramsPopupOpen: boolean;
  setDiagramsPopupOpen: Dispatch<SetStateAction<boolean>>;
  promptModalOpen: boolean;
  setPromptModalOpen: Dispatch<SetStateAction<boolean>>;
  shareModalOpen: boolean;
  setShareModalOpen: Dispatch<SetStateAction<boolean>>;
  exportModalOpen: boolean;
  setExportModalOpen: Dispatch<SetStateAction<boolean>>;
  shortcutsModalOpen: boolean;
  setShortcutsModalOpen: Dispatch<SetStateAction<boolean>>;
  mcpModalOpen: boolean;
  setMcpModalOpen: Dispatch<SetStateAction<boolean>>;
  libraryOpen: boolean;
  setLibraryOpen: Dispatch<SetStateAction<boolean>>;
  noteOpen: boolean;
  setNoteOpen: Dispatch<SetStateAction<boolean>>;
  docsOpen: boolean;
  setDocsOpen: Dispatch<SetStateAction<boolean>>;
  docsInitialSlug: string | null;
  setDocsInitialSlug: Dispatch<SetStateAction<string | null>>;
  simLabOpen: boolean;
  setSimLabOpen: Dispatch<SetStateAction<boolean>>;
  aiModalOpen: boolean;
  setAiModalOpen: Dispatch<SetStateAction<boolean>>;
  aiChatOpen: boolean;
  setAiChatOpen: Dispatch<SetStateAction<boolean>>;
  demosModalOpen: boolean;
  setDemosModalOpen: Dispatch<SetStateAction<boolean>>;
  signInModalOpen: boolean;
  setSignInModalOpen: Dispatch<SetStateAction<boolean>>;
  openDocs: (slug: string | null) => void;
  closeModals: () => void;
}

export function useOverlays(): OverlaysState {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [diagramsPopupOpen, setDiagramsPopupOpen] = useState(false);
  const [promptModalOpen, setPromptModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);
  const [mcpModalOpen, setMcpModalOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [docsInitialSlug, setDocsInitialSlug] = useState<string | null>(null);
  const [simLabOpen, setSimLabOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [demosModalOpen, setDemosModalOpen] = useState(false);
  const [signInModalOpen, setSignInModalOpen] = useState(false);

  const openDocs = (slug: string | null) => {
    setDocsInitialSlug(slug);
    setDocsOpen(true);
  };

  const closeModals = () => {
    setSearchModalOpen(false);
    setPromptModalOpen(false);
    setShareModalOpen(false);
    setExportModalOpen(false);
    setShortcutsModalOpen(false);
    setMcpModalOpen(false);
    setAiModalOpen(false);
    setDemosModalOpen(false);
    setSignInModalOpen(false);
  };

  return {
    searchModalOpen,
    setSearchModalOpen,
    diagramsPopupOpen,
    setDiagramsPopupOpen,
    promptModalOpen,
    setPromptModalOpen,
    shareModalOpen,
    setShareModalOpen,
    exportModalOpen,
    setExportModalOpen,
    shortcutsModalOpen,
    setShortcutsModalOpen,
    mcpModalOpen,
    setMcpModalOpen,
    libraryOpen,
    setLibraryOpen,
    noteOpen,
    setNoteOpen,
    docsOpen,
    setDocsOpen,
    docsInitialSlug,
    setDocsInitialSlug,
    simLabOpen,
    setSimLabOpen,
    aiModalOpen,
    setAiModalOpen,
    aiChatOpen,
    setAiChatOpen,
    demosModalOpen,
    setDemosModalOpen,
    signInModalOpen,
    setSignInModalOpen,
    openDocs,
    closeModals,
  };
}
