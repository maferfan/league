import type { champions } from "@/interfaces/Champions";

interface ChampionCardProps {
  champion: champions;
  version?: string;
  onClick: () => void;
  champSelected?: string[]
}

export const ChampionCard = ({ champion, champSelected, version, onClick }: ChampionCardProps) => {
  return (
    <div
      className={`group relative ${champSelected?.includes(champion.id) && "border-3 border-blue-600"} cursor-pointer rounded-lg overflow-hidden bg-gradient-card border border-card-border hover:border-card-border-hover transition-all duration-300 hover:scale-105 hover:shadow-glow`}
      onClick={onClick}
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image?.full}`}
          alt={champion.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background to-transparent">
        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
          {champion.name}
        </h3>
      </div>
      
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 pointer-events-none" />
    </div>
  );
};