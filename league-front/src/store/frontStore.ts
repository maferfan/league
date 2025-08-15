import { create } from 'zustand'

interface FrontState {
  tab: string;
  search: string;
  setTab: (value: "champs" | "items") => void;
  setSearch: (value: string) => void;
}

export const useFrontStore = create<FrontState>()((set) => ({
  tab: "champs",
  search: "",
  setTab: (value: string) => set({tab: value}),
  setSearch: (value: string) => set({search: value}),
}))
