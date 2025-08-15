import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useYoutubeSpotlight } from "@/hooks/queries/useYoutube";
import type { champions } from "@/interfaces/Champions";

interface ChampionModalProps {
  champion: champions | null;
  isOpen: boolean;
  version?: string;
  onOpenChange: (value: boolean) => void;
}

export const ChampionModal = ({ champion, isOpen, onOpenChange, version }: ChampionModalProps) => {
    const {videoUrl} = useYoutubeSpotlight(champion?.name)
  if (!champion) return null;
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-full bg-[linear-gradient(160deg,hsl(220_30%_12%),hsl(220_30%_12%),hsl(45_95%_65%))]  border border-card-border shadow-modal animate-scale-in">
        <DialogHeader className="relative">
          
          
          <div className="flex items-center gap-4 pt-2">
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-card-border shadow-card">
              <img
                src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image?.full}`}
                alt={champion.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <DialogTitle className="text-2xl text-white font-bold  bg-gradient-primary bg-clip-text ">
                {champion.name}
              </DialogTitle>
              <i className="text-muted-foreground text-sm">{champion.title}</i>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative group">
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden border border-card-border shadow-card">
              <iframe
                src={`https://www.youtube.com/embed/${videoUrl}?autoplay=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                
              </div>
            </div>
            
            <div className="absolute -inset-1 bg-gradient-primary opacity-20 blur-xl rounded-lg -z-10" />
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-gradient-card rounded-lg border border-card-border">
              <h3 className="text-lg font-semibold text-[hsl(45_95%_65%)] mb-3">Sobre o Campeão</h3>
              <p className=" leading-relaxed text-justify text-white">
                <i>{champion.lore}</i>
              </p>
            </div>

            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-gradient-card rounded-lg border border-card-border text-center">
                <div className="text-2xl font-bold text-primary">Q</div>
                <div className="text-xs ">Habilidade</div>
              </div>
              <div className="p-4 bg-gradient-card rounded-lg border border-card-border text-center">
                <div className="text-2xl font-bold text-primary">W</div>
                <div className="text-xs ">Habilidade</div>
              </div>
              <div className="p-4 bg-gradient-card rounded-lg border border-card-border text-center">
                <div className="text-2xl font-bold text-primary-glow">E</div>
                <div className="text-xs ">Habilidade</div>
              </div>
              <div className="p-4 bg-gradient-card rounded-lg border border-card-border text-center">
                <div className="text-2xl font-bold text-primary-glow">R</div>
                <div className="text-xs ">Ultimate</div>
              </div>
            </div> */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};