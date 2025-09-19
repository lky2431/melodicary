import React, { useMemo } from 'react';
import { Layer, Line, Stage, Text } from 'react-konva';
import Konva from 'konva';
import { useInterval } from './hooks/useInterval';
import type { Vector2d } from 'konva/lib/types';
import { useWindowSize } from './hooks/useWindowSize';
import { useFrequency } from './hooks/useFrequency';

import {
  useAddGameMark,
  useConstructFrequencySequence,
  useEditStage,
  useFreeStyle,
  useGameLines,
  useLines,
  useReConstructFrequency,
  useSetGameLines,
  useSetTimeCounter,
  useStartGame,
  useTimeCounter,
} from './store/editorStore';

import { EditStage } from './models/editStage';
import BackgroundImage from './components/ui/background';
import { findClosest } from './util/binary_search';
import GamePanel from './components/ui/GamePanel';
import { useOscillatorStore } from './store/oscillatorStore';
import EndGameDialog from './components/ui/endGameDialog';

const GamePage = () => {
  const isDrawing = React.useRef(false);
  const [point, setPoint] = React.useState<Vector2d | null>(null);
  const { setFrequency, stopOscillator, startOscillator } = useOscillatorStore();
  const { width, height } = useWindowSize();
  const { frequency } = useFrequency(height, point);
  const freeStyle = useFreeStyle();
  const timeCount = useTimeCounter();
  const setTimeCount = useSetTimeCounter();
  const lines = useLines();
  const gameLines = useGameLines();
  const setGameLines = useSetGameLines();

  const constructFrequencySquence = useConstructFrequencySequence();
  const addGameMark = useAddGameMark();

  const editStage = useEditStage();
  const startGame = useStartGame();

  const reconstructFrequency = useReConstructFrequency();

  React.useEffect(() => {
    constructFrequencySquence();
    startGame();
  }, []);

  const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    isDrawing.current = true;
    const pos = e.target.getStage()?.getPointerPosition();
    if (!pos) return;
    if (freeStyle) {
      setGameLines([...gameLines, { points: [3 * timeCount + width / 2, pos.y] }]);
    } else {
      setGameLines([
        ...gameLines,
        { points: [3 * timeCount + width / 2, findClosest(intervalPosition, pos.y)] },
      ]);
    }
    startOscillator();
  };

  const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    const stage = e.target.getStage();
    const point = stage?.getPointerPosition();
    if (!point) return;
    if (freeStyle) {
      setPoint(point);
    } else {
      setPoint({
        x: 0,
        y: findClosest(intervalPosition, point.y),
      });
    }
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
    stopOscillator();
  };

  const intervalPosition = useMemo(() => {
    return [1, 3, 5, 6, 8, 10, 12, 13, 15, 17, 18, 20, 22, 24, 25].map(
      (l) => ((26 - l) * height) / 26
    );
  }, [height]);

  useInterval(() => {
    setTimeCount();
    if (!isDrawing.current) {
      addGameMark(null);
      return;
    }
    const lastLine = gameLines[gameLines.length - 1]!;
    // add point
    if (!point) return;
    lastLine.points = lastLine.points.concat([3 * timeCount + width / 2, point.y]);
    // replace last
    gameLines.splice(gameLines.length - 1, 1, lastLine);
    setGameLines(gameLines.concat());
    setFrequency(frequency);
    addGameMark(frequency);
  }, 20);

  React.useEffect(() => {
    if (editStage == EditStage.game) {
      reconstructFrequency(height, width);
    }
  }, [editStage]);

  return (
    <div className={'flex flex-col h-screen w-screen bg-purple-500'}>
      <div className={'h-[calc(100vh-80px)]'}>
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
            <BackgroundImage />
            {intervalPosition.map((l) => {
              return (
                <Line
                  key={`note_line_${l}`}
                  points={[0, l, width, l]}
                  stroke="white"
                  strokeWidth={1}
                />
              );
            })}
            {<Line points={[width / 2, 0, width / 2, height]} stroke={'white'} strokeWidth={4} />}
            {[0, 7, 14].map((item) => {
              return (
                <Text
                  key={`text_note_${item}`}
                  x={40}
                  y={intervalPosition[item]! - 30}
                  text="C"
                  fontSize={30}
                  fontFamily="Calibri"
                  fill="grey"
                />
              );
            })}
            {[4, 11].map((item) => {
              return (
                <Text
                  key={`text_note_${item}`}
                  x={40}
                  y={intervalPosition[item]! - 30}
                  text="G"
                  fontSize={30}
                  fontFamily="Calibri"
                  fill="grey"
                />
              );
            })}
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
            {gameLines.map((line, i) => (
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
                  stroke="blue"
                  strokeWidth={20}
                  lineCap="round"
                  lineJoin="round"
                />
              </>
            ))}
          </Layer>
        </Stage>
      </div>
      {<GamePanel />}
      {<EndGameDialog />}
    </div>
  );
};

export default GamePage;
