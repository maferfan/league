import type { items } from "@/interfaces/Items";
import { http } from "./instance";

export const itemsService = {
  async getItems() {
    return http
      .get<items[]>("/items")
      .then((res) => res.data);
  },
};
