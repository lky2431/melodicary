import {  useState, useRef } from 'react';
import { useInterval } from './useInterval';
import { Frequency } from '../models/Frequency';



type usePlayFrequencyReturn = {
    frequency: number|null;
    toggle: boolean
};


export function usePlayFrequency(frequencies: Frequency, shouldPlay:boolean):usePlayFrequencyReturn {


    const [lastIndex, setLastIndex] = useState(0)
    const [count, setCount] = useState(0)
    const [frequency, setFrequency] = useState<number|null>(null)
    const prevValueRef = useRef<number|null>(null)
    const [toggle, setToggle] = useState(false)


    useInterval(()=>{
        if(!shouldPlay){
            return
        }
        if(lastIndex == frequencies.length){
            setToggle(false)
            setFrequency(null)
            return
        }
        setCount(count + 1)
        if(frequencies[lastIndex]![1]==count){
            setCount(0)
            setLastIndex(lastIndex+1)
            const nextIndex = lastIndex+1
            if(nextIndex==frequencies.length){
                return
            }
            const frequency= frequencies[nextIndex]![0]
            console.log(`trigger frequency at ${frequency} ${count} prev: ${prevValueRef.current}`)
            if(frequency == null && prevValueRef.current!=null){
                setToggle(true)
                console.log("set toggle")
            }else if(frequency!=null && prevValueRef.current==null){
                setToggle(true)
                console.log("set toggle")
            }else{
                setToggle(false)
            }
            prevValueRef.current = frequency
            setFrequency(frequency)
        }else{
            setToggle(false)
        }
    },20)


    return {
        frequency,
        toggle
    }


}
