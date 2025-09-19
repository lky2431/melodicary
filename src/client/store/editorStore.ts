import { create } from 'zustand';
import { EditStage } from '../models/editStage';
import { Frequency } from '../../shared/types/api';

type EditorState = {
  started: boolean;
  freestyle: boolean;
  timeCounter: number;
  lines: Line[];
  editStage: EditStage;
  frequencies: Frequency;
  gameLines: Line[];
  songName: string;
  frequencySequence:(number|null)[];
  playedFrequencySequence: (number|null)[];
  gameMark: number;
  gameLength: number;
};

type EditorAction = {
  setFreeStyle: () => void;
  reset: () => void;
  setTimeCounter: () => void;
  setLines: (lines: Line[]) => void;
  setGameLines: (lines: Line[]) => void;
  complete: () => void;
  addFrequency: (frequency: number | null) => void;
  reconstructFrequency: (height: number, width: number) => void;
  resetTimeCounter: () => void;
  startListen: () => void;
  startGame: () => void;
  restartGame: () => void;
  downloadGameInfo: (src: {
    name: string;
    frequency: [number | null, number][];
    freeStyle: boolean;
  }) => void;
  setName: (name: string) => void;
  constructFrequencySequence:()=>void
  addGameMark:(frequency:number|null)=>void
};

type Line = {
  points: number[];
};

const useEditorStore = create<EditorState & EditorAction>((set, get) => ({
  started: false,
  freestyle: false,
  setFreeStyle: () =>
    set((state) => ({
      freestyle: !state.freestyle,
    })),
  editStage: EditStage.edit,
  reset: () =>
    set({
      editStage: EditStage.edit,
      started: false,
      lines: [],
      timeCounter: 0,
      frequencies: [],
    }),
  timeCounter: 0,
  setTimeCounter: () =>
    set((state) => ({
      timeCounter: state.timeCounter + 1,
    })),
  resetTimeCounter: () =>
    set({
      timeCounter: 0,
    }),
  lines: [],
  setLines: (lines: Line[]) =>
    set({
      lines: lines,
    }),
  setGameLines: (lines: Line[]) =>
    set({
      gameLines: lines,
    }),
  restartGame: () => {
    set({
      gameLines: [],
      timeCounter: 0,
      gameMark: 0
    });
  },
  playedFrequencySequence: [],
  gameLength:0,
  startListen: () => {
    set({
      editStage: EditStage.listen,
    });
  },
  songName: '',
  setName: (name: string) => {
    set({
      songName: name,
    });
  },
  startGame: () => {
    set({
      editStage: EditStage.game,
    });
  },
  gameLines: [],
  complete: () => {
    const frequencies = get().frequencies;
    if (frequencies.length > 0) {
      if (frequencies[0]![0] == null && frequencies[0]![1] > 25) {
        frequencies[0] = [null, 25];
      }
      const last = frequencies[frequencies.length - 1];
      if (last![0] == null) {
        frequencies[frequencies.length - 1] = [null, 5];
      }
    }
    set({
      editStage: EditStage.preview,
      timeCounter: 0,
      frequencies: frequencies,
    });
  },
  frequencies: [],
  addFrequency: (frequency: number | null) => {
    const frequencies = get().frequencies;
    if (frequencies.length == 0) {
      set({
        frequencies: [[frequency, 1]],
      });
    } else {
      const last = frequencies[frequencies.length - 1]!;
      if (last[0] == frequency) {
        frequencies[frequencies.length - 1] = [last[0], last[1] + 1];
      } else {
        set({
          frequencies: [...frequencies, [frequency, 1]],
        });
      }
    }
  },
  reconstructFrequency: (height: number, width: number) => {
    const highFrequency = 1108.73;
    const lowFrequency = 246.95;
    const a = Math.log(highFrequency / lowFrequency) / Math.log(2);
    const posCofficient = a / height;
    const frequencies:Frequency = get().frequencies;
    const x = width / 2;
    let count = 0;
    console.log(`frequencies: ${frequencies}`)
    let lines: Line[] = [];
    for (const frequency of frequencies) {
      const duration = frequency[1];
      if (frequency[0] == null) {
        count = count + duration;
        lines = [
          ...lines,
          {
            points: [],
          },
        ];
      } else {
        const yPos = height - Math.log(frequency[0] / lowFrequency) / Math.log(2) / posCofficient;
        lines[lines.length - 1] = {
          points: [...lines[lines.length - 1]!.points, x + 3 * count, yPos],
        };
        count = count + duration;
        lines[lines.length - 1] = {
          points: [...lines[lines.length - 1]!.points, x + 3 * count, yPos],
        };
      }
    }
    set({
      lines: lines,
    });
  },
  downloadGameInfo: (src: {
    name: string;
    frequency: [number | null, number][];
    freeStyle: boolean;
  }) => {
    set({
      songName: src.name,
      frequencies: src.frequency,
      freestyle: src.freeStyle,
    });
  },
  frequencySequence: [],
  constructFrequencySequence:()=>{
    const frequencies = get().frequencies
    console.log(frequencies)
    const sequence:(number|null)[] =[]
    for (const frequency of frequencies){
      for (let i = 0; i < frequency[1]; i++) {
        sequence.push(frequency[0])
      }
    }
    set({
      frequencySequence: sequence,
      gameLength: sequence.length
    })
  },
  gameMark: 0,
  addGameMark:(frequency:number|null)=>{
    const count = get().timeCounter
    const frequencySequence = get().frequencySequence
    const corFrequency = frequencySequence[count]
    let gameMark = get().gameMark
    const gameLength = get().gameLength
    if(count>gameLength){
      return
    }
    if(corFrequency == null && frequency !=null){
      gameMark = gameMark-1
    }
    if(corFrequency!=null && frequency!=null){
      const diffInLog= Math.abs(Math.log10(corFrequency)-Math.log10(frequency))
      if(diffInLog<0.0025){
        gameMark = gameMark+20
      }else if(diffInLog>0.0025&&diffInLog<0.025){
        gameMark = Math.round(gameMark+(-666.67*diffInLog+21.6667))
      }else if(diffInLog<0.05){
        gameMark = gameMark+1
      }
    }
    set({
      gameMark: gameMark
    })
  }
}));

export const useFreeStyle = () => useEditorStore((state) => state.freestyle);
export const useSetFreeStyle = () => useEditorStore((state) => state.setFreeStyle);
export const useTimeCounter = () => useEditorStore((state) => state.timeCounter);
export const useSetTimeCounter = () => useEditorStore((state) => state.setTimeCounter);
export const useLines = () => useEditorStore((state) => state.lines);
export const useSetLines = () => useEditorStore((state) => state.setLines);
export const useReset = () => useEditorStore((state) => state.reset);
export const useComplete = () => useEditorStore((state) => state.complete);
export const useEditStage = () => useEditorStore((state) => state.editStage);
export const useAddFrequency = () => useEditorStore((state) => state.addFrequency);
export const useReConstructFrequency = () => useEditorStore((state) => state.reconstructFrequency);
export const useFrequencies = () => useEditorStore((state) => state.frequencies);
export const useResetTimeCounter = () => useEditorStore((state) => state.resetTimeCounter);
export const useStartListen = () => useEditorStore((state) => state.startListen);
export const useStartGame = () => useEditorStore((state) => state.startGame);
export const useGameLines = () => useEditorStore((state) => state.gameLines);
export const useSetGameLines = () => useEditorStore((state) => state.setGameLines);
export const useRestartGame = () => useEditorStore((state) => state.restartGame);
export const useDownloadGameInfo = ()=>useEditorStore((state)=>state.downloadGameInfo)
export const useSongName = ()=>useEditorStore((state)=>state.songName)
export const useConstructFrequencySequence = ()=>useEditorStore((state)=>state.constructFrequencySequence)
export const useAddGameMark = ()=>useEditorStore((state)=>state.addGameMark)
export const useGameMark = ()=>useEditorStore((state)=>state.gameMark)
export const useGameLength = ()=>useEditorStore((state)=>state.gameLength)
