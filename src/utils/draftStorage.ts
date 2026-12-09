export const DRAFT_KEY= 'message-draft' ;

export const loadDraft= (): string=>{
     const savedDraft:string|null=localStorage.getItem(DRAFT_KEY);
 
    return savedDraft? savedDraft : "";
}

export const saveDraft=(message: string)=>{
    localStorage.setItem(DRAFT_KEY, message)
}
