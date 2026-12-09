import {type ChangeEvent, useEffect} from 'react'
import './App.css'
import { useState} from "react";
import {DraftEditor} from "./components/DraftEditor";
import {loadDraft} from "./utils/draftStorage";
import {saveDraft} from "./utils/draftStorage";

function App() {
 const[draft,setDraft] = useState('')

    useEffect(() => {
      const result=loadDraft()
        console.log(result)
      setDraft(result)
    },[])

    useEffect(()=>{
        saveDraft(draft);
    },[draft])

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
