import { championsService } from "@/services/champions";
import { useQuery } from "@tanstack/react-query";

export function useChampions(id?: string) {
  const champions = useQuery({
    queryKey: ["champions"],
    queryFn: () => championsService.getChampions(),
  });

  const version = useQuery({
    queryKey: ["version"],
    queryFn: () => championsService.getVersion(),
  });

  const champion = useQuery({
    queryKey: ["champion", id],
    queryFn: () => championsService.getChampionById(id as string),
  });

  return { champion, champions, version };
}
