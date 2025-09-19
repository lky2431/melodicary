import { Label } from './label';
import retryImg from '../../assets/redo.png';

import { useGameMark, useResetTimeCounter, useRestartGame } from '../../store/editorStore';
import { ArrowLeft } from 'lucide-react';
import { CompletedMode, useSetCompletedMode } from '../../store/gameStore';
import { useOscillatorStore } from '../../store/oscillatorStore';

const GamePanel = () => {
  const gameMark = useGameMark();
  return (
    <div
      className={
        'h-[80px] p-4 flex items-center justify-between gap-2 rounded-2xl scale-50 md:scale-75'
      }
    >
      <BackButton />
      <Label className={'text-2xl text-white'}>Mark: {gameMark}</Label>
      <RepeatButton />
    </div>
  );
};

function BackButton() {
  const setCompleteMode = useSetCompletedMode();
  const resetTimeCount = useResetTimeCounter();
  const restartGame = useRestartGame();
  const { stopOscillator } = useOscillatorStore();

  return (
    <ArrowLeft
      className={'text-white w-16'}
      onClick={() => {
        restartGame();
        resetTimeCount();
        stopOscillator();
        setCompleteMode(CompletedMode.manual);
      }}
    />
  );
}

function RepeatButton() {
  const restartGame = useRestartGame();

  const retry = () => {
    restartGame();
  };
  return <img src={retryImg} onClick={retry} className={'w-16'} />;
}

export default GamePanel;
