import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { useChampions } from "./hooks/useChampions";
import { ChampionModal } from "./components/championModal";
import { Search } from "lucide-react";
import { ChampionCard } from "./components/championCard";
import type { champions } from "./interfaces/Champions";
import { useItems } from "./hooks/useItems";
import { ItemsCard } from "./components/itemsCard";
import { MatchModal } from "./components/matchModal";
import type { items } from "./interfaces/Items";

function App() {
  const [championId, setChampionId] = useState("");
  const [modal, setModal] = useState(false);
  const [modalMatch, setModalMatch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [tab, setTab] = useState("champs");
  const [isMatchActive, setIsMatchActive] = useState(false);
  const [matchs, setMatchs] = useState<string[]>([]);
  const { champions, version, champion } = useChampions(championId);
  
  const { items } = useItems();

  const handleModal = (id: string) => {
    setChampionId(id);
    setModal(true);
  };

  const handleChampions = (id: string) => {
    if (tab === "champs") {
      if (!isMatchActive) {
        handleModal(id);
      }

      if (isMatchActive) {
        setMatchs((prev) =>
          prev.includes(id)
            ? prev.filter((item) => item !== id)
            : matchs.length < 2
            ? [...prev, id]
            : [...prev]
        );
      }
    }
  };
  useEffect(() => {
    if (!modal) {
      setChampionId("");
    }
  }, [modal]);

  useEffect(() => {
    if (!modalMatch) {
      setMatchs([]);
    }
   
  }, [modalMatch]);
  
  useEffect(() => {
    if (matchs.length === 2) {
      setModalMatch(true);
    }
  }, [matchs]);

  const uniqueItems = useMemo(() => {
    if (!items?.data) return [];

    const dataUnique: items[] = [];
    items.data.forEach((item) => {
      if (!dataUnique.find((existing) => existing.name === item.name)) {
        dataUnique.push(item);
      }
    });
    return dataUnique;
  }, [items?.data]);

  if (champions.isPending || version.isPending)
    return <span>...carregando</span>;

  const filteredChampions = champions.data?.filter(
    (champion) =>
      champion.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      champion.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

    return (
    <div className="bg-[linear-gradient(160deg,hsl(220_30%_12%),hsl(45_95%_65%))] p-5 rounded-4xl">
      <header className="relative py-12 px-6 bg-gradient-modal  border-card-border">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text  mb-4 text-[hsl(45_95%_65%)]">
            League of Legends
          </h1>
          <p className="text-xl text-white mb-8">Digite o nome do campeão</p>

          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar campeões..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-muted border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-foreground placeholder-muted-foreground"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center gap-12">
            <div
              className="text-[hsl(45_95%_65%)] text-xl cursor-pointer hover:scale-125 hover:text-gray-200 transition-all duration-300"
              onClick={() => setTab("champs")}
            >
              Campeões
            </div>
            <div
              className="text-[hsl(45_95%_65%)] text-xl cursor-pointer hover:scale-125 hover:text-gray-200 transition-all duration-300"
              onClick={() => setTab("items")}
            >
              Items
            </div>
          </div>
          {tab === "champs" && (
            <div
              className={`font-bold text-[hsl(45_95%_65%)] cursor-pointer ${
                isMatchActive && "bg-[hsl(45_95%_65%)] text-white"
              } border-1 border-[hsl(45_95%_65%)] p-2 rounded-xl hover:scale-125 hover:text-gray-200 transition-all duration-300`}
              onClick={() => setIsMatchActive((prev) => !prev)}
            >
              MATCHUP1V1
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      </header>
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
                Nenhum campeão encontrado para "{searchTerm}"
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
        isOpen={modal}
        onOpenChange={setModal}
        champion={champion.data as champions}
        version={version.data}
      />
      <MatchModal
        champion1={matchs[0]}
        champion2={matchs[1]}
        isOpen={modalMatch}
        onOpenChange={setModalMatch}
        version={version.data}
      />
    </div>
  );
}

export default App;
