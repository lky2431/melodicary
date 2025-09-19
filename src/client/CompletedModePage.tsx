import { Label } from './components/ui/label';

import { CompletedMode, useCompletedMode, useSetCompletedMode } from './store/gameStore';
import ListenOnlyPage from './ListenOnlyPage';
import GamePage from './GamePage';
import { useSongName } from './store/editorStore';

const CompletedModePage = () => {
  const completedMode = useCompletedMode();
  const setCompletedMode = useSetCompletedMode();
  const songName = useSongName();

  if (completedMode == CompletedMode.manual) {
    return (
      <div className={'h-full w-full flex flex-col justify-center items-center gap-8'}>
        <Label className={'text-xl text-white font-bold'}>Song Name:</Label>
        <Label className={'text-lg text-white'}>{songName}</Label>
        <div
          className={'w-48 rounded-2xl bg-white p-4 text-center'}
          onClick={() => {
            setCompletedMode(CompletedMode.listen);
          }}
        >
          <Label className={'text-2xl text-center font-bold'}>Listen Only</Label>
        </div>
        <div
          className={'w-48 rounded-2xl bg-white p-4 text-center'}
          onClick={() => {
            setCompletedMode(CompletedMode.game);
          }}
        >
          <Label className={'text-2xl text-center font-bold'}>Game Mode</Label>
        </div>
      </div>
    );
  }
  if (completedMode == CompletedMode.listen) {
    return <ListenOnlyPage />;
  }
  if (completedMode == CompletedMode.game) {
    return <GamePage />;
  }
};

export default CompletedModePage;
