import { useFreeStyle, useSetFreeStyle } from '../../store/editorStore';
import { Label } from './label';
import CompleteButton from './completeButton';
import RedoButton from './redoButton';
import imgFreeStyleOn from "../../assets/freestyle_on.png"
import imgFreeStyleOff from "../../assets/free_style_off.png"


const EditorPanel = () => {

  return <div
    className={"h-[80px] p-4 flex items-center justify-center gap-2 rounded-2xl scale-50 md:scale-75" }
  >
    <Label className={"text-2xl text-white"}>Editing</Label>
    <FreeStyleSwitch/>
    <CompleteButton/>
    <RedoButton/>
  </div>
}

const FreeStyleSwitch= ()=>{
  const freeStyle = useFreeStyle()
  const setFreeStyle = useSetFreeStyle()

  const onClick=()=>{
    setFreeStyle()
  }

  return <img src={freeStyle?imgFreeStyleOn:imgFreeStyleOff} onClick={onClick}/>
}

export default EditorPanel
