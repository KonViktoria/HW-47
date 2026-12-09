export const DRAFT_KEY= 'message-draft' ;

export const loadDraft= (): string=>{
     const savedDraft:string|null=localStorage.getItem(DRAFT_KEY);
 
    return savedDraft?JSON.parse(savedDraft):"";
}

export const saveDraft=(message: string)=>{
    localStorage.setItem(DRAFT_KEY, JSON.stringify(message))
}
