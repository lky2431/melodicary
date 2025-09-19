import {Button} from "./button"
import {Dialog,  DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,} from "./dialog"

import {useEffect, useState} from "react";
import {useGameLength, useGameMark, useResetTimeCounter, useRestartGame, useSongName, useTimeCounter} from "../../store/editorStore";
import {CompletedMode, useSetCompletedMode} from "../../store/gameStore";

export default function EndGameDialog() {
    const [open, setOpen] = useState(false)
    const timeCount = useTimeCounter()
    const gameLength = useGameLength()
    const gameMark = useGameMark()
    const restartGame = useRestartGame()
    const setCompleteMode = useSetCompletedMode()
    const resetTimeCount = useResetTimeCounter()
  const songName = useSongName()


    useEffect(() => {
        if (gameLength == 0) {
            return
        }
        if (timeCount == gameLength+20) {
            setOpen(true)
        }
    }, [timeCount, gameLength]);

    const _reset=()=>{
        setOpen(false)
        restartGame()
    }

    const _back=()=>{
        restartGame()
        resetTimeCount()
        setCompleteMode(CompletedMode.manual)
    }

    return (
        <Dialog open={open}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Congratulation</DialogTitle>
                    <DialogDescription>
                        You have got {gameMark} mark on {songName}
                    </DialogDescription>
                </DialogHeader>



                <DialogFooter>
                    <Button onClick={_back} className={"bg-purple-500"}>OK</Button>
                    <Button onClick={_reset} className={"bg-purple-500"}>Retry</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
