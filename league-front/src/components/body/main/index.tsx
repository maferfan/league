import { ChampionCard } from "@/components/card/championCard";
import { ItemsCard } from "@/components/card/itemsCard";
import { ChampionModal } from "@/components/modal/championModal";
import { MatchModal } from "@/components/modal/matchModal";
import { useRiot } from "@/hooks/helpers/useRiot";
import { useChampions } from "@/hooks/queries/useChampions";
import { useFrontStore } from "@/store/frontStore";
import { ThreeDot } from "react-loading-indicators";

export const Main = () => {
  const { tab, search } = useFrontStore();
  const {
    handleChampions,
    matchs,
    uniqueItems,
    modalChampion,
    modalMatch,
    setModalChampion,
    setModalMatch,
    championId,
  } = useRiot();
  const { version, champions, champion } = useChampions(championId);

  const filteredChampions = champions.data?.filter(
    (champion) =>
      champion.name.toLowerCase().includes(search.toLowerCase()) ||
      champion.title.toLowerCase().includes(search.toLowerCase())
  );

  if (champions.isPending || version.isPending)
    return (
      <div className="mt-5 flex justify-center">
        <ThreeDot color="#000000" size="medium" text="" textColor="" />
      </div>
    );
  return (
    <>
      {tab === "champs" && (
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {filteredChampions &&
              filteredChampions.map((champion) => (
                <ChampionCard
                  key={champion.id}
                  champion={champion}
                  version={version.data}
                  onClick={() => handleChampions(champion.id)}
                  champSelected={matchs}
                />
              ))}
          </div>

          {filteredChampions && filteredChampions.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                Nenhum campeão encontrado para "{search}"
              </p>
            </div>
          )}
        </main>
      )}

      {tab === "items" && (
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {uniqueItems.map((item) => (
              <ItemsCard item={item} key={item.name} version={version.data} />
            ))}
          </div>
        </main>
      )}
      <ChampionModal
        isOpen={modalChampion}
        onOpenChange={setModalChampion}
        champion={champion.data ?? null}
        version={version.data}
      />
      <MatchModal
        champion1={matchs[0]}
        champion2={matchs[1]}
        isOpen={modalMatch}
        onOpenChange={setModalMatch}
        version={version.data}
      />
    </>
  );
};
