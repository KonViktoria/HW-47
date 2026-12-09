import {type ChangeEvent} from 'react'

 type DraftEditorProps={
    draft: string,
     isShow: boolean,
     handleChange: (draft: ChangeEvent<HTMLTextAreaElement>) => void,
     handleClear: () => void,
     handleToggle:() => void,
 }
export const DraftEditor=({draft, isShow, handleChange,handleClear,handleToggle}:DraftEditorProps)=>{

    return<>
        <textarea className="editor"  value={draft} onChange={handleChange}/>
        <p className="counter">Characters: {draft.length}</p>
        <button className="clear-button" type='button' onClick={handleToggle}>
            {isShow ?'Hide preview' : 'Show preview' }
        </button>
        <button className="clear-button" type='button' onClick={handleClear}>Clear draft</button>
        {isShow && (
            <div className="preview">
                    {draft}
                </div>)}
   </>
}
