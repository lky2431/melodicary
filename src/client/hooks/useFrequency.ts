import {useMemo} from "react";
import type {Vector2d} from "konva/lib/types";


export function useFrequency(height:number, point:Vector2d|null ){
    const highFrequency = 1108.73
    const lowFrequency = 246.95
    const a = Math.log(highFrequency/lowFrequency)/Math.log(2)

    const posCofficient = useMemo(()=>{
        return a/height
    },[height])

    const frequency = useMemo(()=>{
        if (!point) return lowFrequency;
        const f= lowFrequency*2**(posCofficient*(height-point.y))
        return Math.round(f*10)/10
    },[height,point, posCofficient])


    return {
        frequency
    }
}