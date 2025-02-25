import {create} from 'zustand'

interface useRegisterStore{
    isOpen:boolean,
    onOpen:()=>void,
    onClose:()=>void
}

const useRegisterModel = create<useRegisterStore>((set)=>({
    isOpen:false,
    onOpen:()=>set({isOpen:true}),
    onClose:()=>set({isOpen:false}),
}))

export default useRegisterModel