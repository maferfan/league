import { IAService } from "@/services/IA";
import { useMutation } from "@tanstack/react-query";

export function useIAMatchup() {
  const matchupMutation = useMutation({
    mutationFn: ({ champ1, champ2 }: { champ1: string; champ2: string }) => 
      IAService.postIAMatchup(champ1, champ2),
    onSuccess: (data) => {
      console.log("Matchup criado com sucesso:", data);
    },
    onError: (error) => {
      console.error("Erro ao criar matchup:", error);
    },
  });

  return { matchupMutation };
}