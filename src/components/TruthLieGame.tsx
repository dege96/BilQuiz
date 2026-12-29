import { useMemo, useState } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import { TRUTH_CARDS, type TruthCard } from "@/data/partyGames";
import { pickUnused, shuffle } from "@/lib/party";
import { speakSwedish, stopSpeaking } from "@/lib/speech";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface TruthLieGameProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onHome: () => void;
}

interface DrawnTruth {
  card: TruthCard;
  statements: string[];
  lieIndex: number;
}

function drawTruth(usedIds: number[]): { drawn: DrawnTruth; usedIds: number[] } {
  const picked = pickUnused(TRUTH_CARDS, usedIds);
  const order = shuffle([0, 1, 2]);
  return {
    drawn: {
      card: picked.item,
      statements: order.map((index) => picked.item.statements[index]),
      lieIndex: order.indexOf(picked.item.lieIndex),
    },
    usedIds: picked.usedIds,
  };
}

const TruthLieGame = ({ teams, setTeams, onHome }: TruthLieGameProps) => {
  const first = useMemo(() => drawTruth([]), []);
  const [usedIds, setUsedIds] = useState<number[]>(first.usedIds);
  const [drawn, setDrawn] = useState<DrawnTruth>(first.drawn);
  const [readerIndex, setReaderIndex] = useState(0);
  const [showReader, setShowReader] = useState(true);
  const [revealed, setRevealed] = useState(false);

  const reader = teams[readerIndex];
  const readerColor = teamColor(readerIndex);

  const spoken = (next: DrawnTruth) =>
    `${next.card.topic}. Ett: ${next.statements[0]} Två: ${next.statements[1]} Tre: ${next.statements[2]} Vilken är lögnen?`;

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
    const picked = drawTruth(usedIds);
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
      <GameShell eyebrow="Ljug och sanning" title="Saknar lag" onBack={leave}>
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
            Läs de tre påståendena. Föraren gissar vilken som är lögnen.
          </p>
        </div>
        <Button onClick={startRound} className="game-cta bg-white text-[#2a0f55] hover:bg-white/90">
          Visa påståendena
        </Button>
      </div>
    );
  }

  return (
    <GameShell eyebrow="Ljug och sanning" title={drawn.card.topic} onBack={leave}>
      <ScoreStrip teams={teams} readerId={reader.id} />

      <div className="space-y-2">
        {drawn.statements.map((statement, index) => {
          const isLie = revealed && index === drawn.lieIndex;
          return (
            <div
              key={statement}
              className={`rounded-[1.4rem] px-4 py-4 ${
                isLie ? "bg-[#e21b3c] text-white" : "bg-white/10 text-white ring-1 ring-white/15"
              }`}
            >
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#ffd54a]">
                {index + 1}
                {!revealed && index === drawn.lieIndex ? " · Lögn" : ""}
                {isLie ? " · Lögn" : ""}
              </p>
              <p className="mt-1 text-xl font-black leading-snug">{statement}</p>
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
        <Button
          type="button"
          onClick={() => {
            setRevealed(true);
            speakSwedish(`Lögnen var nummer ${drawn.lieIndex + 1}. ${drawn.statements[drawn.lieIndex]}`, true);
          }}
          className="game-cta mt-4 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]"
        >
          Visa lögnen
        </Button>
      ) : (
        <div className="mt-4 space-y-2">
          <p className="text-center text-sm font-black uppercase tracking-wide text-white/70">Vem hittade lögnen?</p>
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

      {!revealed ? (
        <p className="mt-4 text-center text-sm font-bold text-white/65">
          Lögnen är markerad för läsaren. Håll skärmen borta från de andra.
        </p>
      ) : null}
    </GameShell>
  );
};

export default TruthLieGame;
