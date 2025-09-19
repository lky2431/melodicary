import {create} from 'zustand'
import type {Frequency} from "../models/Frequency";

type UseOscillatorReturn = {
    frequency: number;
    setFrequency: (freq: number) => void;
    isPlaying: boolean;
    stopOscillator: () => void;
    startOscillator: () => void;
    playHistoryFrequency: (frequency: Frequency) => void;
};

type OscillatorState = UseOscillatorReturn & {
    audioCtx: AudioContext | null;
    osc: OscillatorNode | null;
    gain: GainNode | null;
};

export const useOscillatorStore = create<OscillatorState>((set, get) => ({
    frequency: 440,
    isPlaying: false,
    audioCtx: new AudioContext(),
    osc: null,
    gain: null,
    setFrequency: (freq: number) => {
        if (get().osc) {
            get().osc?.frequency.setValueAtTime(freq, get().audioCtx!.currentTime);
        }
        set({ frequency: freq });
    },
    stopOscillator: () => {
        if (get().osc) {
            get().osc?.stop();
            get().osc?.disconnect()
            set({ isPlaying: false, osc: null, gain: null });
        }
    },
    startOscillator: () => {
        const audioCtx = get().audioCtx ?? new AudioContext();
        if(get().isPlaying){
            return
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(get().frequency, audioCtx.currentTime);
        const gain = get().gain??audioCtx.createGain();
        gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        set({ audioCtx, osc, gain, isPlaying: true });
    },

    playHistoryFrequency: (frequencies: Frequency) => {
        let count = 0;
        const audioCtx = get().audioCtx ?? new AudioContext();
        if(get().isPlaying){
            return
        }
        if (audioCtx.state === 'suspended') {
            void audioCtx.resume();
        }
        const osc = get().osc??audioCtx.createOscillator();
        osc.type = 'sawtooth';
        const gain = get().gain??audioCtx.createGain();
        gain.gain.setValueAtTime(0, audioCtx.currentTime);
        for (const frequency of frequencies) {
            if(frequency[0]==null){
                gain.gain.setValueAtTime(0, audioCtx.currentTime+count/1000);
            }else{
                gain.gain.setValueAtTime(0.1, audioCtx.currentTime+count/1000);
                //gain.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.05+count/1000);
                osc.frequency.setValueAtTime(frequency[0], audioCtx.currentTime+count/1000);
            }
            count = count+20*frequency[1]
        }
        gain.connect(audioCtx.destination);
        osc.connect(gain);
        osc.start();
        set({osc, gain, isPlaying: true})
    },
}));
