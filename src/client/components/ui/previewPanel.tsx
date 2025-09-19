import completeImg from '../../assets/complete.png';
import retryImg from '../../assets/redo.png';
import cancelImg from '../../assets/cancel.png';
import { Label } from './label';
import {
  useDownloadGameInfo,
  useFreeStyle,
  useFrequencies,
  useReset,
  useResetTimeCounter,
} from '../../store/editorStore';
import { useState } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useOscillatorStore } from '../../store/oscillatorStore';
import {navigateTo} from '@devvit/web/client'


const PreviewPanel = () => {
  return (
    <div
      className={
        'h-[80px] p-4 flex items-center justify-center gap-2 rounded-2xl scale-50 md:scale-75'
      }
    >
      <Label className={'text-2xl text-white'}>Preview</Label>
      <ReplayButton />
      <UploadButton />
      <ResetButton />
    </div>
  );
};

function ReplayButton() {
  const { playHistoryFrequency, stopOscillator } = useOscillatorStore();
  const resetTimeCount = useResetTimeCounter();
  const frequencies = useFrequencies();

  const retry = () => {
    resetTimeCount();
    stopOscillator()
    playHistoryFrequency(frequencies);
  };
  return <img src={retryImg} onClick={retry} className={"w-16"}/>;
}

function ResetButton() {
  const reset = useReset();
  const {stopOscillator} = useOscillatorStore();

  const _reset=()=>{
    stopOscillator()
    reset()
  }
  return <img src={cancelImg} onClick={_reset} className={"w-16"}/>;
}

function UploadButton() {
  const [name, setName] = useState('Melody Name');
  const frequencies = useFrequencies();
  //const setAppState = useSetAppState();
  const downloadGameInfo = useDownloadGameInfo()
  const freeStyle = useFreeStyle()


  const upload = async () => {
    const res = await fetch('/api/melody/upload', {
      method: 'POST',
      body: JSON.stringify({
        name: name,
        frequency: frequencies,
        freeStyle: freeStyle
      }),
    });
    const data = await res.json()
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    downloadGameInfo({
      frequency: frequencies,
      freeStyle: freeStyle,
      name: name
    })
    navigateTo(data.navigateTo)
  };

  return (
    <Dialog>
      <DialogTrigger>
        <img src={completeImg} className={"w-16"}/>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Submit your music</DialogTitle>
        </DialogHeader>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="A Melody" />
        <DialogFooter className="sm:justify-start">
          <Button onClick={upload}>OK</Button>
          <DialogClose asChild>
            <Button type="button">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default PreviewPanel;
