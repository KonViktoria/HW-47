
import './App.css'
import { useState} from "react";
import {DraftEditor} from "./components/DraftEditor";

function App() {
 const[draft,setDraft] = useState('')

    const handleChange=(value: string)=>{
     setDraft(value)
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
