import { useMemo, useState } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import { ODD_CARDS, type OddCard } from "@/data/partyGames";
import { pickUnused, shuffle } from "@/lib/party";
import { speakSwedish, stopSpeaking } from "@/lib/speech";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface OddOneOutGameProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onHome: () => void;
}

interface DrawnOdd {
  card: OddCard;
  items: string[];
  oddIndex: number;
}

function drawOdd(usedIds: number[]): { drawn: DrawnOdd; usedIds: number[] } {
  const picked = pickUnused(ODD_CARDS, usedIds);
  const order = shuffle([0, 1, 2, 3]);
  return {
    drawn: {
      card: picked.item,
      items: order.map((index) => picked.item.items[index]),
      oddIndex: order.indexOf(picked.item.oddIndex),
    },
    usedIds: picked.usedIds,
  };
}

const OddOneOutGame = ({ teams, setTeams, onHome }: OddOneOutGameProps) => {
  const first = useMemo(() => drawOdd([]), []);
  const [usedIds, setUsedIds] = useState<number[]>(first.usedIds);
  const [drawn, setDrawn] = useState<DrawnOdd>(first.drawn);
  const [readerIndex, setReaderIndex] = useState(0);
  const [showReader, setShowReader] = useState(true);
  const [revealed, setRevealed] = useState(false);

  const reader = teams[readerIndex];
  const readerColor = teamColor(readerIndex);

  const spoken = (next: DrawnOdd) =>
    `${next.card.group}. ${next.items.join(". ")}. Vilken ska bort, och varför?`;

  const leave = () => {
    stopSpeaking();
    onHome();
  };

  const startRound = () => {
    setShowReader(false);
    setRevealed(false);
    speakSwedish(spoken(drawn), true);
  };

  const nextRound = (nextTeams: Team[]) => {
    const picked = drawOdd(usedIds);
    setUsedIds(picked.usedIds);
    setDrawn(picked.drawn);
    setTeams(nextTeams);
    setReaderIndex((prev) => (prev + 1) % teams.length);
    setShowReader(true);
    setRevealed(false);
    stopSpeaking();
  };

  const award = (teamId: string) => {
    const nextTeams = teams.map((team) => (team.id === teamId ? { ...team, score: team.score + 1 } : team));
    nextRound(nextTeams);
  };

  if (!reader) {
    return (
      <GameShell eyebrow="Udda ord" title="Saknar lag" onBack={leave}>
        <p className="game-panel text-center font-bold">Skapa minst två lag först.</p>
      </GameShell>
    );
  }

  if (showReader) {
    return (
      <div className={`flex min-h-dvh flex-col justify-between px-5 py-8 text-center ${readerColor.bg} ${readerColor.text}`}>
        <p className="pt-8 text-sm font-black uppercase tracking-[0.24em] opacity-80">Ny läsare</p>
        <div>
          <p className="text-2xl font-extrabold opacity-80">Nu läser</p>
          <h2 className="mt-2 text-6xl font-black leading-none">{reader.name}</h2>
          <p className="mx-auto mt-4 max-w-xs text-lg font-bold opacity-90">
            Läs upp de fyra sakerna. Spelaren ska säga vilken som ska bort och varför.
          </p>
        </div>
        <Button onClick={startRound} className="game-cta bg-white text-[#2a0f55] hover:bg-white/90">
          Visa orden
        </Button>
      </div>
    );
  }

  return (
    <GameShell eyebrow="Udda ord" title={drawn.card.group} onBack={leave}>
      <ScoreStrip teams={teams} readerId={reader.id} />

      <div className="grid grid-cols-2 gap-2">
        {drawn.items.map((item, index) => {
          const isOdd = index === drawn.oddIndex;
          return (
            <div
              key={`${item}-${index}`}
              className={`flex min-h-28 items-center justify-center rounded-[1.4rem] px-3 py-4 text-center ${
                revealed && isOdd ? "bg-[#e21b3c]" : "bg-white/10 ring-1 ring-white/15"
              }`}
            >
              <div>
                <p className="text-2xl font-black leading-tight">{item}</p>
                {!revealed && isOdd ? (
                  <p className="mt-2 text-xs font-black uppercase tracking-wide text-[#ffd54a]">Ska bort</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <Button
        type="button"
        variant="ghost"
        onClick={() => speakSwedish(spoken(drawn), true)}
        className="mt-4 h-12 rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
      >
        <Volume2 className="h-4 w-4" />
        Läs upp
      </Button>

      {!revealed ? (
        <>
          <p className="mt-4 text-center text-sm font-bold text-white/65">
            Läsaren ser vilken som ska bort. Spelaren ska också säga varför.
          </p>
          <Button
            type="button"
            onClick={() => {
              setRevealed(true);
              speakSwedish(
                `${drawn.items[drawn.oddIndex]} ska bort. ${drawn.card.reason}`,
                true,
              );
            }}
            className="game-cta mt-4 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]"
          >
            Visa felet
          </Button>
        </>
      ) : (
        <div className="mt-4 space-y-2">
          <div className="rounded-2xl bg-[#ffd54a] px-4 py-4 text-[#2a0f55]">
            <p className="text-xs font-black uppercase tracking-[0.18em]">Därför</p>
            <p className="mt-1 text-lg font-black leading-snug">{drawn.card.reason}</p>
          </div>
          <p className="text-center text-sm font-black uppercase tracking-wide text-white/70">
            Vem sa rätt sak och rätt skäl?
          </p>
          <div className="grid grid-cols-2 gap-2">
            {teams.map((team, index) => {
              const color = teamColor(index);
              const isReader = team.id === reader.id;
              return (
                <button
                  key={team.id}
                  type="button"
                  disabled={isReader}
                  onClick={() => award(team.id)}
                  className={`min-h-16 rounded-2xl px-3 py-3 text-left font-black shadow-md disabled:cursor-not-allowed ${
                    isReader ? "bg-white/15 text-white ring-2 ring-white/70" : `${color.bg} ${color.text}`
                  }`}
                >
                  <span className="block truncate text-lg">{team.name}</span>
                  <span className="text-sm font-extrabold">{isReader ? "Läser nu" : "+1 poäng"}</span>
                </button>
              );
            })}
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={() => nextRound(teams)}
            className="h-12 w-full rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
          >
            Ingen rätt
          </Button>
        </div>
      )}
    </GameShell>
  );
};

export default OddOneOutGame;
