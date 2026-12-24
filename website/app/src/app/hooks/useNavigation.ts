import { useState, type Dispatch, type SetStateAction } from 'react';

export interface NavigationState {
  activeDiagramId: string;
  setActiveDiagramId: Dispatch<SetStateAction<string>>;
  navigateTo: (nextDiagramId: string) => void;
  goBack: () => void;
  goForward: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
}

export function useNavigation(initialDiagramId: string): NavigationState {
  const [activeDiagramId, setActiveDiagramId] = useState(initialDiagramId);
  const [navHistory, setNavHistory] = useState<{ diagramId: string }[]>([
    { diagramId: initialDiagramId },
  ]);
  const [navIdx, setNavIdx] = useState(0);

  const navigateTo = (nextDiagramId: string) => {
    const nextHist = navHistory.slice(0, navIdx + 1);
    nextHist.push({ diagramId: nextDiagramId });
    setNavHistory(nextHist);
    setNavIdx(nextHist.length - 1);
    setActiveDiagramId(nextDiagramId);
  };

  const goBack = () => {
    if (navIdx <= 0) return;
    setNavIdx(navIdx - 1);
    setActiveDiagramId(navHistory[navIdx - 1].diagramId);
  };

  const goForward = () => {
    if (navIdx >= navHistory.length - 1) return;
    setNavIdx(navIdx + 1);
    setActiveDiagramId(navHistory[navIdx + 1].diagramId);
  };

  return {
    activeDiagramId,
    setActiveDiagramId,
    navigateTo,
    goBack,
    goForward,
    canGoBack: navIdx > 0,
    canGoForward: navIdx < navHistory.length - 1,
  };
}
