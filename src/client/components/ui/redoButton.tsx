

import imgSrc from "../../assets/redo.png";
import { useReset } from '../../store/editorStore';


export default function RedoButton(){
    const reset = useReset()

    return <img src={imgSrc} onClick={reset} className={"w-16"}/>

}
