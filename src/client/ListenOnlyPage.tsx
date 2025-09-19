import React, {useMemo} from 'react';
import {Layer, Line, Stage, Text} from 'react-konva';
import {useInterval} from "./hooks/useInterval";
import {useWindowSize} from "./hooks/useWindowSize";
import {
    useFrequencies,
    useLines,
    useReConstructFrequency,
    useSetTimeCounter,
    useTimeCounter
} from "./store/editorStore";

import BackgroundImage from './components/ui/background';
import ListeningPanel from "./components/ui/ListeningPanel";
import { useOscillatorStore } from './store/oscillatorStore';

const ListenOnlyPage = () => {

    const {  playHistoryFrequency } = useOscillatorStore();
    const {  width, height } = useWindowSize();
    const timeCount = useTimeCounter()
    const setTimeCount = useSetTimeCounter()
    const lines= useLines()
    //const editStage = useEditStage()
    const frequencies = useFrequencies()
    const reconstructFrequency = useReConstructFrequency()
    //const startListen = useStartListen()

    const intervalPosition = useMemo(()=>{
        return [1,3,5,6,8,10,12,13,15,17,18,20,22,24,25].map((l)=> (26-l)*height/26)
    },[height])

    React.useEffect(()=>{
      reconstructFrequency(height,width)
      playHistoryFrequency(frequencies)
      console.log(` play history frequency: ${frequencies}`)
    },[])

    useInterval(() => {
        setTimeCount();
    }, 20);

    /*React.useEffect(()=>{
        if(editStage==EditStage.listen){
            reconstructFrequency(height,width)
            playHistoryFrequency(frequencies)
        }
    },[editStage])*/

    return (
        <div className={"flex flex-col h-screen w-screen bg-purple-500"}>
            <div className={"h-[calc(100vh-80px)]"}>
                <Stage
                    width={width}
                    height={height}
                >
                    <Layer>
                        <BackgroundImage/>
                        {
                            intervalPosition.map((l)=>{
                                return <Line
                                    key={`note_line_${l}`}
                                    points={[0,l,width,l]}
                                    stroke="white"
                                    strokeWidth={1}
                                />
                            })
                        }
                        {
                            <Line points={[width/2,0, width/2,height]} stroke={"white"} strokeWidth={4}/>
                        }
                        {
                            [0, 7, 14].map((item) =>{
                                return <Text
                                    key={`text_note_${item}`}
                                    x={40}
                                    y={intervalPosition[item]!-30}
                                    text="C"
                                    fontSize={30}
                                    fontFamily="Calibri"
                                    fill="grey"
                                />
                            })
                        }
                        {
                            [4,11].map((item) =>{
                                return <Text
                                    key={`text_note_${item}`}
                                    x={40}
                                    y={intervalPosition[item]!-30}
                                    text="G"
                                    fontSize={30}
                                    fontFamily="Calibri"
                                    fill="grey"
                                />
                            })
                        }
                    </Layer>
                    <Layer x={-3 * timeCount}>
                        {lines.map((line, i) => (
                            <>
                                <Line
                                    key={`black :${i}`}
                                    points={line.points}
                                    stroke="black"
                                    strokeWidth={40}
                                    lineCap="round"
                                    lineJoin="round"
                                />
                                <Line
                                    key={`red: ${i}`}
                                    points={line.points}
                                    stroke="red"
                                    strokeWidth={20}
                                    lineCap="round"
                                    lineJoin="round"
                                />
                            </>
                        ))}
                    </Layer>
                </Stage>
            </div>
            {
                <ListeningPanel/>
            }
        </div>
    );
};

export default ListenOnlyPage;
