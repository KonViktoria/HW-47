import {type ChangeEvent, useEffect,useState} from 'react'
import './App.css'
import {DraftEditor} from "./components/DraftEditor";
import {loadDraft,saveDraft} from "./utils/draftStorage";


function App() {
 const[draft,setDraft] = useState(loadDraft)

    useEffect(() => {
        saveDraft(draft)
    }, [draft])

    const handleChange=(event:ChangeEvent<HTMLTextAreaElement>):void=>{
     setDraft(event.currentTarget.value)
    }
    const handleClear=()=>{
     setDraft('')
    }
 
  return (
    <>
      <h1>Message Draft</h1>
       <DraftEditor
       draft={draft}
       handleChange={handleChange}
       handleClear={handleClear}/>
    </>
  )
}

export default App
