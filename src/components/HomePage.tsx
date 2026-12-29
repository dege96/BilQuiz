import { Car, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HomePageProps {
  capitalCount: number;
  canContinue: boolean;
  onStartGame: () => void;
  onContinue: () => void;
}

const HomePage = ({ capitalCount, canContinue, onStartGame, onContinue }: HomePageProps) => {
  return (
    <div className="min-h-dvh bg-[radial-gradient(circle_at_top,_#5b2bb5,_#2a0f55_48%,_#16082e_100%)] text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center gap-10 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] sm:gap-12">
        <div className="pt-6 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] bg-[#ffd54a] text-[#2a0f55] shadow-[0_10px_0_rgba(0,0,0,0.25)]">
            <Car className="h-12 w-12" />
          </div>
          <p className="mb-2 text-sm font-black uppercase tracking-[0.28em] text-[#ffd54a]">Bilresan</p>
          <h1 className="text-6xl font-black leading-none tracking-tight">BilQuiz</h1>
          <p className="mx-auto mt-4 max-w-xs text-lg font-bold text-white/80">
            Lag mot lag. Läsaren ställer frågan, resten gissar.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-white/10 px-2 py-3 ring-1 ring-white/10">
            <p className="text-2xl font-black text-[#ffd54a]">{capitalCount}</p>
            <p className="text-xs font-extrabold uppercase tracking-wide text-white/70">Huvudstäder</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-2 py-3 ring-1 ring-white/10">
            <p className="text-2xl font-black text-[#ffd54a]">6</p>
            <p className="text-xs font-extrabold uppercase tracking-wide text-white/70">Spel</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-2 py-3 ring-1 ring-white/10">
            <p className="text-2xl font-black text-[#ffd54a]">Lag</p>
            <p className="text-xs font-extrabold uppercase tracking-wide text-white/70">Poäng sparas</p>
          </div>
        </div>

        <div className="space-y-3">
          {canContinue ? (
            <Button
              onClick={onContinue}
              className="game-cta bg-white text-[#2a0f55] hover:bg-white/90"
            >
              <RotateCcw className="h-5 w-5" />
              Fortsätt spelet
            </Button>
          ) : null}
          <Button
            onClick={onStartGame}
            className="game-cta bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]"
          >
            <Play className="h-6 w-6" />
            {canContinue ? "Nytt spel" : "Spela nu"}
          </Button>
          <p className="pb-2 text-center text-sm font-bold text-white/60">
            Frågor och poäng sparas på den här enheten, även om sidan laddas om.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
