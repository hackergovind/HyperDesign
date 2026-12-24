import { useState, type Dispatch, type SetStateAction } from 'react';

export interface SelectionState {
  selectedObjectId: string | null;
  setSelectedObjectId: Dispatch<SetStateAction<string | null>>;
  selectedConnectionId: string | null;
  setSelectedConnectionId: Dispatch<SetStateAction<string | null>>;
  selectObject: (id: string | null) => void;
  selectConnection: (id: string | null) => void;
  clearSelection: () => void;
}

export function useSelection(closeLibrary: () => void): SelectionState {
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [selectedConnectionId, setSelectedConnectionId] = useState<string | null>(null);

  const clearSelection = () => {
    setSelectedObjectId(null);
    setSelectedConnectionId(null);
  };

  const selectObject = (id: string | null) => {
    setSelectedObjectId(id);
    if (id) {
      setSelectedConnectionId(null);
      closeLibrary();
    }
  };

  const selectConnection = (id: string | null) => {
    setSelectedConnectionId(id);
    if (id) {
      setSelectedObjectId(null);
      closeLibrary();
    }
  };

  return {
    selectedObjectId,
    setSelectedObjectId,
    selectedConnectionId,
    setSelectedConnectionId,
    selectObject,
    selectConnection,
    clearSelection,
  };
}
