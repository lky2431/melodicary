import {Label} from "./label";
import retryImg from "../../assets/redo.png";

import {useFrequencies, useResetTimeCounter} from "../../store/editorStore";
import {ArrowLeft} from "lucide-react";
import {CompletedMode, useSetCompletedMode} from "../../store/gameStore";
import { useOscillatorStore } from '../../store/oscillatorStore';


const ListeningPanel = () => {
    return <div
        className={"h-[80px] p-4 flex items-center justify-between gap-2 rounded-2xl scale-50 md:scale-75" }
    >
        <BackButton/>

        <Label className={"text-2xl text-white"}>Listening</Label>
        <RepeatButton/>
    </div>
}

function BackButton(){
    const setCompleteMode = useSetCompletedMode()
    const resetTimeCount = useResetTimeCounter()
    const {stopOscillator } = useOscillatorStore();
    return <ArrowLeft className={"text-white w-16"} onClick={()=>{
        resetTimeCount()
        stopOscillator()
        setCompleteMode(CompletedMode.manual)
    }}/>
}

function RepeatButton(){
    const { playHistoryFrequency, stopOscillator } = useOscillatorStore();
    const resetTimeCount = useResetTimeCounter()
    const frequencies = useFrequencies()

    const retry=()=>{
        resetTimeCount()
        stopOscillator()
        playHistoryFrequency(frequencies)
    }
    return <img src={retryImg} onClick={retry} className={"w-16"}/>
}


export default ListeningPanel
