import type { champions } from "@/interfaces/Champions";
import { http } from "./instance";

export const championsService = {
  async getChampions() {
    return http
      .get<champions[]>("/champions")
      .then((res) => res.data);
  },

  async getVersion() {
    return http
      .get<string>("/champions/version")
      .then((res) => res.data);
  },

  async getChampionById(id: string) {
    return http
      .get<champions>(`/champions/${id}`)
      .then((res) => res.data);
  },
};
