import {create} from 'zustand'

export enum AppState{
  waiting,
  editing,
  completed
}

export enum CompletedMode{
  manual,
  listen,
  game
}

type GameState = {
  appState : AppState;
  completedMode : CompletedMode
}

type GameAction = {
  setAppState: (appState : AppState) => void;
  setCompletedMode: (completedMode : CompletedMode) => void
}

const useGameStore = create<GameState & GameAction>((set)=>({
  appState: AppState.waiting,
  setAppState : (appStat : AppState) => set({
    appState: appStat
  }),
  completedMode: CompletedMode.manual,
  setCompletedMode: (completedMode:CompletedMode)=>set({
    completedMode: completedMode
  })
}))

export const useAppState = ()=>useGameStore((state)=>state.appState)
export const useSetAppState = ()=> useGameStore((state)=>state.setAppState)
export const useCompletedMode = ()=>useGameStore((state)=>state.completedMode)
export const useSetCompletedMode = ()=>useGameStore((state)=>state.setCompletedMode)
