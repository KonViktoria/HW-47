
import './App.css'
import {useState} from "react";

function App() {
 const[draft,setDraft] = useState('')

    const handleChange=(event:React.ChangeEvent<HTMLTextAreaElement>)=>{
     setDraft(event.target.value)
    }
 
  return (
    <>
      <h1>Message Draft</h1>
        <textarea value={draft} onChange={handleChange}/>
        <p>Characters: {draft.length}</p>
        <button>Clear draft</button>
    </>
  )
}

export default App
