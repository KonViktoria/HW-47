import {type ChangeEvent, useEffect,useState} from 'react'
import './App.css'
import {DraftEditor} from "./components/DraftEditor";
import {loadDraft,saveDraft} from "./utils/draftStorage";


function App() {
 const[draft,setDraft] = useState(loadDraft)
    const [isShow, setIsShow] = useState(false)

    useEffect(() => {
        saveDraft(draft)
    }, [draft])

    const handleChange=(event:ChangeEvent<HTMLTextAreaElement>):void=>{
     setDraft(event.currentTarget.value)
    }
    const handleClear=()=>{
     setDraft('')
    }
    const handleToggle=()=>{
        setIsShow(!isShow)
    }
 
  return <main className="container">
      <h1>Message Draft</h1>
       <DraftEditor
       draft={draft}
       handleChange={handleChange}
       handleClear={handleClear}
       handleToggle={handleToggle}
       isShow={isShow}
       />
    </main>

}

export default App
