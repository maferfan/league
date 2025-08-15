import { useFrontStore } from "@/store/frontStore";
import { useRiotStore } from "@/store/riotStore";
import { Search } from "lucide-react";

export const Header = () => {
  const { setTab, tab, search, setSearch } = useFrontStore();
    const {isMatchActive, setIsMatchActive} = useRiotStore()
    
  return (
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
            onClick={() => setIsMatchActive(!isMatchActive)}
          >
            MATCHUP1V1
          </div>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
    </header>
  );
};
