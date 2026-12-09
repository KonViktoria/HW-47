import {type ChangeEvent, useEffect} from 'react'
import {saveDraft} from "../utils/draftStorage.ts";


 type DraftEditorProps={
    draft: string,
     handleChange: (draft: ChangeEvent<HTMLTextAreaElement>) => void,
     handleClear: () => void,

 }
export const DraftEditor=({draft, handleChange,handleClear}:DraftEditorProps)=>{



    return<>
        <textarea  value={draft} onChange={handleChange}/>
        <p>Characters: {draft.length}</p>
        <button type='button' onClick={handleClear}>Clear draft</button>

   </>
}
