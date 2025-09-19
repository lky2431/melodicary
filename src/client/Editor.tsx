import React, {useMemo} from 'react';
import {Layer, Line, Stage, Text} from 'react-konva';
import Konva from 'konva';
import {useInterval} from "./hooks/useInterval";
import type {Vector2d} from "konva/lib/types";
import {useWindowSize} from "./hooks/useWindowSize";
import {useFrequency} from "./hooks/useFrequency";

import {
  useAddFrequency,
  useEditStage,
  useFreeStyle,
  useFrequencies,
  useLines,
  useReConstructFrequency,
  useSetLines,
  useSetTimeCounter,
  useTimeCounter
} from "./store/editorStore";

import EditorPanel from './components/ui/editorPanel';
import { EditStage } from './models/editStage';
import BackgroundImage from './components/ui/background';
import PreviewPanel from './components/ui/previewPanel';
import { findClosest } from './util/binary_search';
import { useOscillatorStore } from './store/oscillatorStore';


const Editor = () => {

  const isDrawing = React.useRef(false);
  const [point, setPoint] = React.useState<Vector2d|null>(null)
  const { setFrequency, stopOscillator,startOscillator,playHistoryFrequency } = useOscillatorStore()
  const {  width, height } = useWindowSize();
  const {frequency } = useFrequency(height, point)
  const freeStyle = useFreeStyle()
  const timeCount = useTimeCounter()
  const setTimeCount = useSetTimeCounter()
  const lines= useLines()
  const setLines = useSetLines()
  const editStage = useEditStage()
  const editing = editStage==EditStage.edit
  const addFrequency = useAddFrequency()
  const frequencies = useFrequencies()
  const reconstructFrequency = useReConstructFrequency()


  const handleMouseDown = (e:Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    if(!editing)return
    isDrawing.current = true;
    const pos = e.target.getStage()?.getPointerPosition();
    if(!pos)return
    if(freeStyle){
      setLines([...lines, { points: [3*timeCount+width/2, pos.y] }]);
    }else{
      setLines([...lines, { points: [3*timeCount+width/2, findClosest(intervalPosition,pos.y)] }]);
    }
    startOscillator()

  };

  const handleMouseMove = (e:Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    // no drawing - skipping
    if(!editing)return
    const stage = e.target.getStage();
    const point = stage?.getPointerPosition();
    if(!point) return
    if(freeStyle){
      setPoint(point)
    }else{
      setPoint({
        x:0,
        y:findClosest(intervalPosition,point.y)
      })
    }
  };

  const handleMouseUp = () => {
    if(!editing)return
    isDrawing.current = false;
    stopOscillator()
  };

  const intervalPosition = useMemo(()=>{
    return [1,3,5,6,8,10,12,13,15,17,18,20,22,24,25].map((l)=> (26-l)*height/26)
  },[height])

  useInterval(() => {
    setTimeCount();
    if(editStage==EditStage.edit){
      if (!isDrawing.current) {
        addFrequency(null)
        return;
      }
      const lastLine = lines[lines.length - 1]!;
      // add point
      if (!point) return;
      lastLine.points = lastLine.points.concat([3*timeCount+width/2, point.y]);
      // replace last
      lines.splice(lines.length - 1, 1, lastLine);
      setLines(lines.concat());
      setFrequency(frequency)
      addFrequency(frequency)
    }
  }, 20);

  /*useEffect(() => {
      if(editStage==EditStage.edit)return
      console.log(`toggle: ${playFrequency.toggle} f: ${playFrequency.frequency}`)
      if(playFrequency.toggle){
          togglePlay()

      }
      if(playFrequency.frequency!=null){
          setFrequency(playFrequency.frequency)
      }
      //console.log(playFrequency.frequency)
  },[playFrequency, editStage])*/





  React.useEffect(()=>{
    if(editStage==EditStage.preview){
      reconstructFrequency(height,width)
      playHistoryFrequency(frequencies)
    }
  },[editStage])



  return (
    <div className={"flex flex-col h-screen w-screen bg-purple-500"}>
      <div className={"h-[calc(100vh-80px)]"}>
        <Stage
          width={width}
          height={height}
          onMouseDown={handleMouseDown}
          onMousemove={handleMouseMove}
          onMouseup={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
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
        editing?<EditorPanel/>:<PreviewPanel/>
      }
    </div>
  );
};

export default Editor;
