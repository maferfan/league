import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { useIAMatchup } from "@/hooks/queries/useIA";
import { useItems } from "@/hooks/queries/useItems";
import { DialogTitle } from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { ThreeDot } from "react-loading-indicators"
interface ChampionModalProps {
    champion1: string | null;
    champion2: string | null;
    isOpen: boolean;
    version?: string;
    onOpenChange: (value: boolean) => void;
}

export const MatchModal = ({ champion1, champion2, isOpen, onOpenChange, version }: ChampionModalProps) => {
  if (!champion1 || !champion2) return null;

  const { matchupMutation } = useIAMatchup();
  const { items } = useItems(); 

  useEffect(() => {
    if (!isOpen) return;
    matchupMutation.reset();
    matchupMutation.mutate({ champ1: champion1, champ2: champion2 });
  }, [isOpen]);

  const itemsByName = useMemo(() => {
    const map = new Map();
    (items.data ?? []).forEach((it: any) => {
      if (it?.name) map.set(it.name.trim(), it);
    });
    return map;
  }, [items]);

  const normalize = (s: any) => String(s ?? '').trim();

  const resolveItemsFor = (champ: string | null) => {
    const names: string[] = matchupMutation.data?.[champ as string] ?? [];
    return names
      .map(n => itemsByName.get(normalize(n)))
      .filter(Boolean);
  };

  const champ1Items = resolveItemsFor(champion1);
  const champ2Items = resolveItemsFor(champion2);
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-full bg-[linear-gradient(160deg,hsl(220_30%_12%),hsl(220_30%_12%),hsl(45_95%_65%))]  border border-card-border shadow-modal animate-scale-in">
        <DialogHeader className="relative">
          <DialogTitle className="text-white font-bold text-xl">{champion1} x {champion2}</DialogTitle>

          <div className="flex items-center justify-center gap-4 pt-2">
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-card-border shadow-card">
              <img
                src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion1}.png`}
                alt={champion1 ?? ''}
                className="w-full h-full object-cover"
              />
            </div>
            <X size={50} />
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-card-border shadow-card">
              <img
                src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion2}.png`}
                alt={champion2 ?? ''}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {matchupMutation.isPending && (
            <div className="mt-5 flex justify-center">
              <ThreeDot color="#000000" size="medium" text="" textColor="" />
            </div>
          )}

          {!matchupMutation.isPending && (
            <div className="mt-5 flex  gap-6 text-white">
              <div>
                <div className="font-semibold mb-2">{champion1}</div>
                <div className="flex flex-col gap-3">
                  {champ1Items?.length
                    ? champ1Items.map((it: any) => (
                        <div key={it.id ?? it.name} className="flex items-center gap-2">
                          <img
                            src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${it.image}`}
                            alt={it.name}
                            className="w-8 h-8 rounded border border-card-border"
                            loading="lazy"
                          />
                          <span className="text-sm">{it.name}</span>
                        </div>
                      ))
                    : <span className="text-sm text-white/70">Sem itens encontrados</span>
                  }
                </div>
              </div>

              <div>
                <div className="font-semibold mb-2">{champion2}</div>
                <div className="flex flex-col gap-3">
                  {champ2Items?.length
                    ? champ2Items.map((it: any) => (
                        <div key={it.id ?? it.name} className="flex items-center gap-2">
                          <img
                            src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${it.image}`}
                            alt={it.name}
                            className="w-8 h-8 rounded border border-card-border"
                            loading="lazy"
                          />
                          <span className="text-sm">{it.name}</span>
                        </div>
                      ))
                    : <span className="text-sm text-white/70">Sem itens encontrados</span>
                  }
                </div>
              </div>
            </div>
          )}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};