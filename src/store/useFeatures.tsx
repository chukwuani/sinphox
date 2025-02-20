import { create } from "zustand"

interface FeaturesState {
  specs: string
  setSpecs: (specs: string) => void
}

export const useFeaturesStore = create<FeaturesState>((set) => ({
  specs: "",
  setSpecs: (specs) => set({ specs }),
}))
