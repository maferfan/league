import { create } from "zustand";

interface RiotState {
  isMatchActive: boolean;
  championId: string;
  matchs: string[];
  modalChampion: boolean;
  modalMatch: boolean;
  setChampionId: (value: string) => void;
  setIsMatchActive: (value: boolean) => void;
  setMatchs: (value: string[]) => void
  setModalChampion: (value: boolean) => void
  setModalMatch: (value: boolean) => void
}

export const useRiotStore = create<RiotState>()((set) => ({
  championId: "",
  matchs: [],
  isMatchActive: false,
  modalChampion: false,
  modalMatch: false,
  setIsMatchActive: (value: boolean) =>
    set({ isMatchActive: value }),
  setChampionId: (value: string) => set({championId: value}),
  setMatchs: (value: string[]) => set({matchs: value}),
  setModalChampion: (value: boolean) => set({modalChampion: value}),
  setModalMatch: (value: boolean) => set({modalMatch: value})
}));
