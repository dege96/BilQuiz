import { Dices, Globe, RotateCcw } from "lucide-react";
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

const GameMenu = ({ teams, onSelectGame, onBack, onResetScores }: GameMenuProps) => {
  return (
    <GameShell eyebrow="Steg 2" title="Välj spel" onBack={onBack}>
      <ScoreStrip teams={teams} />

      <div className="grid gap-4">
        <button
          type="button"
          onClick={() => onSelectGame("capitals")}
          className="rounded-[1.6rem] bg-[#1368ce] p-5 text-left shadow-[0_8px_0_rgba(0,0,0,0.25)] transition active:translate-y-1 active:shadow-[0_4px_0_rgba(0,0,0,0.25)]"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Globe className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-black">Huvudstäder</h2>
          <p className="mt-1 text-base font-bold text-white/85">
            Läsaren ser landet. Laget gissar huvudstaden. Tre frågor, sedan byter läsare.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectGame("mig")}
          className="rounded-[1.6rem] bg-[#e21b3c] p-5 text-left shadow-[0_8px_0_rgba(0,0,0,0.25)] transition active:translate-y-1 active:shadow-[0_4px_0_rgba(0,0,0,0.25)]"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Dices className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-black">Tärningsquiz</h2>
          <p className="mt-1 text-base font-bold text-white/85">
            Kasta två tärningar. Fyll fem kategorier. Föraren kan svara utan att titta på skärmen.
          </p>
        </button>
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
