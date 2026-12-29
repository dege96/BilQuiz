import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import { SECRET_CARDS, type SecretCard } from "@/data/partyGames";
import { pickUnused } from "@/lib/party";
import { speakSwedish, stopSpeaking } from "@/lib/speech";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface TwentyQuestionsGameProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onHome: () => void;
}

const MAX_QUESTIONS = 20;

const TwentyQuestionsGame = ({ teams, setTeams, onHome }: TwentyQuestionsGameProps) => {
  const first = useMemo(() => pickUnused(SECRET_CARDS, []), []);
  const [usedIds, setUsedIds] = useState<number[]>(first.usedIds);
  const [card, setCard] = useState<SecretCard>(first.item);
  const [readerIndex, setReaderIndex] = useState(0);
  const [showReader, setShowReader] = useState(true);
  const [asked, setAsked] = useState(0);
  const [phase, setPhase] = useState<"play" | "award" | "reveal">("play");

  const reader = teams[readerIndex];
  const readerColor = teamColor(readerIndex);
  const remaining = Math.max(0, MAX_QUESTIONS - asked);

  const leave = () => {
    stopSpeaking();
    onHome();
  };

  const startRound = () => {
    setShowReader(false);
    setAsked(0);
    setPhase("play");
    speakSwedish("Ny hemlighet. Ni har tjugo frågor. Fråga bara sådant som kan besvaras med ja eller nej.");
  };

  const nextRound = (nextTeams: Team[]) => {
    const picked = pickUnused(SECRET_CARDS, usedIds);
    setUsedIds(picked.usedIds);
    setCard(picked.item);
    setTeams(nextTeams);
    setReaderIndex((prev) => (prev + 1) % teams.length);
    setShowReader(true);
    setAsked(0);
    setPhase("play");
    stopSpeaking();
  };

  const award = (teamId: string) => {
    const nextTeams = teams.map((team) => (team.id === teamId ? { ...team, score: team.score + 1 } : team));
    nextRound(nextTeams);
  };

  if (!reader) {
    return (
      <GameShell eyebrow="20 frågor" title="Saknar lag" onBack={leave}>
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
            Bara läsaren får se hemligheten. De andra ställer ja- och nej-frågor.
          </p>
        </div>
        <Button onClick={startRound} className="game-cta bg-white text-[#2a0f55] hover:bg-white/90">
          Visa hemligheten
        </Button>
      </div>
    );
  }

  return (
    <GameShell eyebrow="20 frågor" title="Vem eller vad?" onBack={leave}>
      <ScoreStrip teams={teams} readerId={reader.id} />

      <div className="game-panel text-center">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffd54a]">{card.kind}</p>
        <h2 className="mt-2 text-4xl font-black leading-tight">{card.name}</h2>
        <p className="mt-3 text-base font-bold text-white/75">{card.hint}</p>
        <p className="mt-3 text-sm font-bold text-white/55">Visa inte skärmen för de andra.</p>
      </div>

      {phase === "play" ? (
        <>
          <div className="mt-4 rounded-[1.6rem] bg-white/10 px-4 py-5 text-center ring-1 ring-white/15">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-white/70">Frågor kvar</p>
            <p className="mt-1 text-7xl font-black leading-none">{remaining}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="ghost"
                disabled={asked <= 0}
                onClick={() => setAsked((value) => Math.max(0, value - 1))}
                className="h-14 rounded-2xl bg-white/10 text-lg font-black text-white hover:bg-white/20 hover:text-white disabled:opacity-40"
              >
                <Minus className="h-5 w-5" />
                Ångra
              </Button>
              <Button
                type="button"
                disabled={asked >= MAX_QUESTIONS}
                onClick={() => setAsked((value) => Math.min(MAX_QUESTIONS, value + 1))}
                className="h-14 rounded-2xl bg-[#ffd54a] text-lg font-black text-[#2a0f55] hover:bg-[#ffe27a] disabled:opacity-40"
              >
                <Plus className="h-5 w-5" />
                Fråga ställd
              </Button>
            </div>
          </div>

          <div className="mt-4 grid gap-2">
            <Button
              type="button"
              onClick={() => setPhase("award")}
              className="game-cta bg-[#26890c] text-white hover:bg-[#2ea30e]"
            >
              Rätt gissat!
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setPhase("reveal")}
              className="h-14 rounded-2xl bg-white/10 text-lg font-black text-white hover:bg-white/20 hover:text-white"
            >
              Slut på frågor
            </Button>
          </div>
        </>
      ) : null}

      {phase === "award" ? (
        <div className="mt-4 space-y-2">
          <p className="text-center text-sm font-black uppercase tracking-wide text-white/70">Vem gissade rätt?</p>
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
            onClick={() => setPhase("play")}
            className="h-12 w-full rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
          >
            Tillbaka
          </Button>
        </div>
      ) : null}

      {phase === "reveal" ? (
        <div className="mt-4 space-y-3">
          <div className="rounded-2xl bg-[#ffd54a] px-4 py-4 text-center text-[#2a0f55]">
            <p className="text-xs font-black uppercase tracking-[0.18em]">Hemligheten var</p>
            <p className="text-3xl font-black">{card.name}</p>
          </div>
          <Button type="button" onClick={() => nextRound(teams)} className="game-cta bg-white text-[#2a0f55] hover:bg-white/90">
            Nästa runda
          </Button>
        </div>
      ) : null}
    </GameShell>
  );
};

export default TwentyQuestionsGame;
