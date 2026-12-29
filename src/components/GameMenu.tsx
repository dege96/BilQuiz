import { Dices, Globe, HelpCircle, RotateCcw, Scale, Search, Split } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import type { Team } from "@/lib/types";

interface GameMenuProps {
  teams: Team[];
  onSelectGame: (gameType: string) => void;
  onBack: () => void;
  onResetScores?: () => void;
}

const GAMES = [
  {
    id: "capitals",
    title: "Huvudstäder",
    text: "Läsaren ser landet. Laget gissar huvudstaden. Tre frågor, sedan byter läsare.",
    color: "bg-[#1368ce]",
    icon: Globe,
  },
  {
    id: "mig",
    title: "Tärningsquiz",
    text: "Kasta två tärningar. Fyll fem kategorier. Föraren kan svara utan att titta på skärmen.",
    color: "bg-[#e21b3c]",
    icon: Dices,
  },
  {
    id: "twenty",
    title: "20 frågor",
    text: "Läsaren får en hemlighet. De andra har tjugo ja- och nej-frågor på sig.",
    color: "bg-[#d89e00] text-[#1b1033]",
    icon: HelpCircle,
  },
  {
    id: "estimate",
    title: "Gissa närmast",
    text: "Alla gissar ett tal högt. Närmast rätt svar får poängen.",
    color: "bg-[#26890c]",
    icon: Scale,
  },
  {
    id: "truth",
    title: "Ljug och sanning",
    text: "Tre korta påståenden. Två är sanna. Hitta lögnen.",
    color: "bg-[#9b4dca]",
    icon: Search,
  },
  {
    id: "odd",
    title: "Udda ord",
    text: "Fyra saker läses upp. En hör inte hemma. Säg vilken och varför.",
    color: "bg-[#e67e22]",
    icon: Split,
  },
] as const;

const GameMenu = ({ teams, onSelectGame, onBack, onResetScores }: GameMenuProps) => {
  return (
    <GameShell eyebrow="Steg 2" title="Välj spel" onBack={onBack}>
      <ScoreStrip teams={teams} />

      <div className="grid gap-2.5">
        {GAMES.map((game) => {
          const Icon = game.icon;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => onSelectGame(game.id)}
              className={`flex items-center gap-3 rounded-[1.25rem] px-4 py-3 text-left shadow-[0_6px_0_rgba(0,0,0,0.25)] transition active:translate-y-1 active:shadow-[0_3px_0_rgba(0,0,0,0.25)] ${game.color}`}
            >
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-black leading-tight">{game.title}</h2>
                <p className="mt-0.5 text-sm font-bold leading-snug opacity-90">{game.text}</p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <Icon className="h-6 w-6" />
              </div>
            </button>
          );
        })}
      </div>

      <Button
        type="button"
        variant="ghost"
        onClick={onResetScores}
        className="mt-5 h-12 rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
      >
        <RotateCcw className="h-4 w-4" />
        Nollställ poäng
      </Button>
    </GameShell>
  );
};

export default GameMenu;
