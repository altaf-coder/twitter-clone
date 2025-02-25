import { create } from "zustand";

interface useEditStore {
  iisOpen: boolean;
  oonOpen: () => void;
  oonClose: () => void;
}

const useEditModel = create<useEditStore>((set) => ({
  iisOpen: false,
  oonOpen: () => set({ iisOpen: true }),
  oonClose: () => set({ iisOpen: false }),
}));

export default useEditModel;
