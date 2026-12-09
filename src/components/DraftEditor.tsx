import {type ChangeEvent} from 'react'

 type DraftEditorProps={
    draft: string,
     handleChange: (draft: ChangeEvent<HTMLTextAreaElement>) => void,
     handleClear: () => void,

 }
export const DraftEditor=({draft, handleChange,handleClear}:DraftEditorProps)=>{

    return<>
        <textarea className="editor"  value={draft} onChange={handleChange}/>
        <p className="counter">Characters: {draft.length}</p>
        <button className="clear-button" type='button' onClick={handleClear}>Clear draft</button>

   </>
}
