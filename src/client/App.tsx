import { useEffect} from 'react';
import { MelodyResponse } from '../shared/types/api';
import Editor from './Editor';
import { AppState, useAppState, useSetAppState } from './store/gameStore';
import { Label } from './components/ui/label'
import CompletedModePage from './CompletedModePage';
import { useDownloadGameInfo } from './store/editorStore';




const App = () => {

  const appState = useAppState();
  const setAppState = useSetAppState()
  const downloadGameInfo = useDownloadGameInfo()

  useEffect(() => {
    void getPostData()
  }, []);


  const getPostData = async ()=>{
    const res = await fetch('api/melody/download',{
      method: 'GET',
    })
    if(!res.ok) throw new Error(`HTTP ${res.status}`)
    const data : MelodyResponse = await res.json()
    if(data.type == 'empty'){
      setAppState(AppState.editing)
    }else{
      downloadGameInfo({
        frequency: data.frequency!,
        name: data.name!,
        freeStyle: data.freeStyle!
      })
      setAppState(AppState.completed)
    }
  }

  function renderPage(){
    switch (appState){
      case AppState.waiting:
        return <div className={"justify-center w-full h-full items-center flex"}>
          <Label className={"text-4xl text-white text-shadow-lg/30"}>Loading...</Label>
        </div>
      case AppState.editing:
        return <Editor/>
      case AppState.completed:
        return <CompletedModePage/>
    }
  }



  return (
    <div className={"flex flex-col h-screen w-screen bg-linear-to-r from-purple-500 via-indigo-500 to-blue-500"}>
      {
        renderPage()
      }
    </div>
  );
};

export default App;
