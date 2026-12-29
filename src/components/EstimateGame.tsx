import { useMemo, useState } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import { ESTIMATE_CARDS, type EstimateCard } from "@/data/partyGames";
import { formatNumber, parseGuess, pickUnused } from "@/lib/party";
import { speakSwedish, stopSpeaking } from "@/lib/speech";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface EstimateGameProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onHome: () => void;
}

const EstimateGame = ({ teams, setTeams, onHome }: EstimateGameProps) => {
  const first = useMemo(() => pickUnused(ESTIMATE_CARDS, []), []);
  const guessers = teams;
  const [usedIds, setUsedIds] = useState<number[]>(first.usedIds);
  const [card, setCard] = useState<EstimateCard>(first.item);
  const [readerIndex, setReaderIndex] = useState(0);
  const [showReader, setShowReader] = useState(true);
  const [guesses, setGuesses] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");

  const reader = teams[readerIndex];
  const readerColor = teamColor(readerIndex);
  const answeringTeams = guessers.filter((team) => team.id !== reader?.id);

  const leave = () => {
    stopSpeaking();
    onHome();
  };

  const readQuestion = (question: string) => {
    speakSwedish(question, true);
  };

  const startRound = () => {
    setShowReader(false);
    setGuesses({});
    setRevealed(false);
    setError("");
    readQuestion(card.question);
  };

  const nextRound = (nextTeams: Team[]) => {
    const picked = pickUnused(ESTIMATE_CARDS, usedIds);
    setUsedIds(picked.usedIds);
    setCard(picked.item);
    setTeams(nextTeams);
    setReaderIndex((prev) => (prev + 1) % teams.length);
    setShowReader(true);
    setGuesses({});
    setRevealed(false);
    setError("");
    stopSpeaking();
  };

  const parsedGuesses = () => {
    const result: { team: Team; value: number }[] = [];
    for (const team of answeringTeams) {
      const parsed = parseGuess(guesses[team.id] ?? "");
      if (parsed === null) return null;
      result.push({ team, value: parsed });
    }
    return result;
  };

  const closestIds = () => {
    const parsed = parsedGuesses();
    if (!parsed || parsed.length === 0) return [];
    let best = Number.POSITIVE_INFINITY;
    let ids: string[] = [];
    for (const entry of parsed) {
      const diff = Math.abs(entry.value - card.answer);
      if (diff < best) {
        best = diff;
        ids = [entry.team.id];
      } else if (diff === best) {
        ids.push(entry.team.id);
      }
    }
    return ids;
  };

  const revealFromGuesses = () => {
    if (!parsedGuesses()) {
      setError("Skriv varje lags gissning, eller hoppa över och välj själv vem som var närmast.");
      return;
    }
    setError("");
    setRevealed(true);
    speakSwedish(`Rätt svar är ${formatNumber(card.answer)} ${card.unit}.`, true);
  };

  const awardClosest = () => {
    const ids = closestIds();
    if (ids.length === 0) return;
    const nextTeams = teams.map((team) => (ids.includes(team.id) ? { ...team, score: team.score + 1 } : team));
    nextRound(nextTeams);
  };

  const awardManual = (teamId: string) => {
    const nextTeams = teams.map((team) => (team.id === teamId ? { ...team, score: team.score + 1 } : team));
    nextRound(nextTeams);
  };

  if (!reader) {
    return (
      <GameShell eyebrow="Gissa närmast" title="Saknar lag" onBack={leave}>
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
            Läs frågan högt. Alla säger sin gissning. Läsaren avgör vem som är närmast.
          </p>
        </div>
        <Button onClick={startRound} className="game-cta bg-white text-[#2a0f55] hover:bg-white/90">
          Visa frågan
        </Button>
      </div>
    );
  }

  const winners = revealed ? closestIds() : [];

  return (
    <GameShell eyebrow="Gissa närmast" title="Skattning" onBack={leave}>
      <ScoreStrip teams={teams} readerId={reader.id} />

      <div className="game-panel text-center">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffd54a]">Fråga</p>
        <h2 className="mt-3 text-3xl font-black leading-tight">{card.question}</h2>
        <Button
          type="button"
          variant="ghost"
          onClick={() => readQuestion(card.question)}
          className="mt-4 h-12 rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
        >
          <Volume2 className="h-4 w-4" />
          Läs upp
        </Button>
      </div>

      {!revealed ? (
        <div className="mt-4 space-y-3">
          <p className="text-center text-sm font-bold text-white/70">
            Skriv gissningarna om du vill, eller visa svaret och välj själv.
          </p>
          {answeringTeams.map((team) => (
            <label key={team.id} className="block">
              <span className="mb-1 block text-sm font-black">{team.name}</span>
              <Input
                inputMode="decimal"
                value={guesses[team.id] ?? ""}
                onChange={(event) =>
                  setGuesses((prev) => ({
                    ...prev,
                    [team.id]: event.target.value,
                  }))
                }
                placeholder={`Gissning i ${card.unit}`}
                className="h-12 rounded-2xl border-0 bg-white text-base font-bold text-[#2a0f55]"
              />
            </label>
          ))}
          {error ? <p className="text-center text-sm font-bold text-[#ffd54a]">{error}</p> : null}
          <Button type="button" onClick={revealFromGuesses} className="game-cta bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]">
            Räkna ut närmast
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setError("");
              setRevealed(true);
              speakSwedish(`Rätt svar är ${formatNumber(card.answer)} ${card.unit}.`, true);
            }}
            className="h-12 w-full rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
          >
            Visa svaret och välj själv
          </Button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="rounded-2xl bg-[#ffd54a] px-4 py-4 text-center text-[#2a0f55]">
            <p className="text-xs font-black uppercase tracking-[0.18em]">Rätt svar</p>
            <p className="text-4xl font-black">
              {formatNumber(card.answer)} {card.unit}
            </p>
            <p className="mt-2 text-sm font-bold">{card.note}</p>
          </div>

          {winners.length > 0 ? (
            <Button type="button" onClick={awardClosest} className="game-cta bg-[#26890c] text-white hover:bg-[#2ea30e]">
              Ge poäng till {winners.map((id) => teams.find((team) => team.id === id)?.name).join(" och ")}
            </Button>
          ) : null}

          <p className="text-center text-sm font-black uppercase tracking-wide text-white/70">Eller välj vem som var närmast</p>
          <div className="grid grid-cols-2 gap-2">
            {teams.map((team, index) => {
              const color = teamColor(index);
              const isReader = team.id === reader.id;
              return (
                <button
                  key={team.id}
                  type="button"
                  disabled={isReader}
                  onClick={() => awardManual(team.id)}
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
            Ingen poäng
          </Button>
        </div>
      )}
    </GameShell>
  );
};

export default EstimateGame;
