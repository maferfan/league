import { http } from "./instance";

export const IAService = {
  async postIAMatchup(champ1: string, champ2: string) {
    return http
      .post<any>("/ai/conversations", { champ1, champ2 })
      .then((res) => res.data);
  },
};