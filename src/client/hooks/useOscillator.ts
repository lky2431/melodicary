
/*
import { useEffect, useRef, useState, useCallback } from 'react';
import { Frequency } from '../models/Frequency';


type UseOscillatorReturn = {
    frequency: number;
    setFrequency: (freq: number) => void;
    isPlaying: boolean;
    togglePlay: () => void;
    stopOscillator: () => void;
    startOscillator: () => void;
    playHistoryFrequency:(frequency: Frequency) => void;
};

export function useOscillator(initialFrequency: number = 440): UseOscillatorReturn {
    const audioCtxRef = useRef<AudioContext | null>(null);
    const oscRef = useRef<OscillatorNode | null>(null);
    const gainRef = useRef<GainNode | null>(null);

    const [frequency, setFrequency] = useState(initialFrequency);
    const [isPlaying, setIsPlaying] = useState(false);

    // Initialize AudioContext and gain node once
    useEffect(() => {
        audioCtxRef.current = new AudioContext();
        const gain = audioCtxRef.current.createGain();

        gain.gain.value = 0.1; // volume
        gain.connect(audioCtxRef.current.destination);
        gainRef.current = gain;
        // Cleanup on unmount
        return () =>  {
            stopOscillator();
            void audioCtxRef.current?.close();
        };
    }, []);

    // Update frequency when it changes
    useEffect(() => {
        if (oscRef.current && audioCtxRef.current) {
            oscRef.current.frequency.setValueAtTime(frequency, audioCtxRef.current.currentTime);
        }
    }, [frequency]);

    const startOscillator = useCallback(async () =>  {
        if (!audioCtxRef.current || isPlaying) return;
        const audioCtx = audioCtxRef.current;
        if (audioCtx.state === 'suspended') {
            await audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        gainRef.current!.gain.setValueAtTime(0.02, audioCtx.currentTime);
        gainRef.current!.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);

        osc.connect(gainRef.current!);
        osc.start();

        oscRef.current = osc;
        setIsPlaying(true);
    }, [frequency, isPlaying]);

    const stopOscillator = useCallback(() => {
        if (oscRef.current) {
            oscRef.current.stop();
            oscRef.current.disconnect();
            oscRef.current = null;
            setIsPlaying(false);
        }
    }, []);

    const togglePlay = useCallback(async () => {
        if (isPlaying) {
            stopOscillator();
        } else {
            await startOscillator();
        }
    }, [isPlaying, startOscillator, stopOscillator]);

    const playHistoryFrequency= async (frequencies: Frequency)=>{
        let count = 0;
        if (!audioCtxRef.current || isPlaying) return;
        const audioCtx = audioCtxRef.current;

        if (audioCtx.state === 'suspended') {
            await audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        osc.type = 'sawtooth';
        gainRef.current!.gain.setValueAtTime(0, audioCtx.currentTime);
        for (const frequency of frequencies) {
            count = count+20*frequency[1]
            if(frequency[0]==null){
                gainRef.current!.gain.setValueAtTime(0, audioCtx.currentTime+count/1000);
            }else{
                gainRef.current!.gain.setValueAtTime(0.1, audioCtx.currentTime+count/1000);
                gainRef.current!.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05+count/1000);
                osc.frequency.setValueAtTime(frequency[0], audioCtx.currentTime+count/1000);
            }
        }
        osc.connect(gainRef.current!);
        osc.start();
        oscRef.current = osc;
        setIsPlaying(true);
    }

    return {
        frequency,
        setFrequency,
        isPlaying,
        togglePlay,
        stopOscillator,
        startOscillator,
        playHistoryFrequency
    };
}
*/
