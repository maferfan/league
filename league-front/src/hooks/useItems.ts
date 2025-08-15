import { itemsService } from "@/services/items";
import { useQuery } from "@tanstack/react-query";

export function useItems() {
  const items = useQuery({
    queryKey: ["items"],
    queryFn: () => itemsService.getItems(),
  });

  return { items };
}