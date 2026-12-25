import { useState, type Dispatch, type SetStateAction } from 'react';
import {
  DEFAULT_REQUEST_PROFILE,
  runArchitectureSimulation,
  type SimRequestProfile,
  type SimScenarioId,
  type SimulationResult,
} from '../../simulation/engine';
import type { LandscapeState } from '../../types';

export interface SimulationState {
  simScenario: SimScenarioId;
  setSimScenario: Dispatch<SetStateAction<SimScenarioId>>;
  simUsers: number;
  setSimUsers: Dispatch<SetStateAction<number>>;
  simProfile: SimRequestProfile;
  setSimProfile: Dispatch<SetStateAction<SimRequestProfile>>;
  simResult: SimulationResult | null;
  setSimResult: Dispatch<SetStateAction<SimulationResult | null>>;
  runSimulation: (
    nextScenario?: SimScenarioId,
    nextUsers?: number,
    overrideLandscape?: LandscapeState,
    nextProfile?: SimRequestProfile
  ) => void;
}

export function useSimulation(
  landscape: LandscapeState,
  activeDiagramId: string,
  openLab: () => void
): SimulationState {
  const [simScenario, setSimScenario] = useState<SimScenarioId>('users_1k');
  const [simUsers, setSimUsers] = useState<number>(1000);
  const [simProfile, setSimProfile] = useState<SimRequestProfile>(DEFAULT_REQUEST_PROFILE);
  const [simResult, setSimResult] = useState<SimulationResult | null>(null);

  const runSimulation = (
    nextScenario?: SimScenarioId,
    nextUsers?: number,
    overrideLandscape?: LandscapeState,
    nextProfile?: SimRequestProfile
  ) => {
    const src = overrideLandscape ?? landscape;
    const diag = src.diagrams.find((d) => d.id === activeDiagramId) ?? src.diagrams[0];
    const sc = nextScenario ?? simScenario;
    const users = nextUsers ?? simUsers;
    const prof = nextProfile ?? simProfile;
    const res = runArchitectureSimulation(diag, src.objects, src.connections, sc, users, prof);
    setSimResult(res);
    openLab();
  };

  return {
    simScenario,
    setSimScenario,
    simUsers,
    setSimUsers,
    simProfile,
    setSimProfile,
    simResult,
    setSimResult,
    runSimulation,
  };
}
