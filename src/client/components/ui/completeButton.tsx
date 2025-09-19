

import imgSrc from "../../assets/complete.png";
import { useComplete } from '../../store/editorStore';


export default function CompleteButton(){
    const complete = useComplete()
    return <img src={imgSrc} onClick={complete} className={"w-16"}/>
}
