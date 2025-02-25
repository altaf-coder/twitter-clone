import {create} from 'zustand'

interface useLoginStore{
    iisOpen:boolean,
    oonOpen:()=>void,
    oonClose:()=>void
}

const useLoginModel = create<useLoginStore>((set)=>({
    iisOpen:false,
    oonOpen:()=>set({iisOpen:true}),
    oonClose:()=>set({iisOpen:false}),
}))

export default useLoginModel