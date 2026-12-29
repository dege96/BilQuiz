import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import { createGame, listCapitals, updateTeamScore } from "@/lib/gameDb";
import type { Capital, Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface CapitalsGameProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onBack: () => void;
  onHome: () => void;
}

const QUESTIONS_PER_READER = 3;

function pickCapital(capitals: Capital[], usedIds: Set<number>): { capital: Capital; usedIds: Set<number> } {
  const unused = capitals.filter((item) => !usedIds.has(item.id));
  const pool = unused.length > 0 ? unused : capitals;
  const nextUsed = unused.length > 0 ? new Set(usedIds) : new Set<number>();
  const capital = pool[Math.floor(Math.random() * pool.length)];
  nextUsed.add(capital.id);
  return { capital, usedIds: nextUsed };
}

const CapitalsGame = ({ teams, setTeams, onHome }: CapitalsGameProps) => {
  const [capitals, setCapitals] = useState<Capital[]>([]);
  const [usedIds, setUsedIds] = useState<Set<number>>(new Set());
  const [currentQuestion, setCurrentQuestion] = useState<Capital | null>(null);
  const [readerIndex, setReaderIndex] = useState(0);
  const [gameId, setGameId] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [questionInTurn, setQuestionInTurn] = useState(1);
  const [showReaderAnnouncement, setShowReaderAnnouncement] = useState(true);
  const [revealed, setRevealed] = useState(false);

  const currentReader = teams[readerIndex];
  const readerColor = teamColor(readerIndex);

  const loadGame = async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const capitalsData = await listCapitals();
      if (capitalsData.length === 0) throw new Error("Inga huvudstäder");
      setCapitals(capitalsData);
      const createdGameId = await createGame("Huvudstäder", teams);
      setGameId(createdGameId);
      const first = pickCapital(capitalsData, new Set());
      setUsedIds(first.usedIds);
      setCurrentQuestion(first.capital);
      setLoading(false);
    } catch (error) {
      console.error("Kunde inte starta huvudstadsspelet", error);
      setLoadError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGame();
    // Start once when the screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const advanceQuestion = (nextTeams: Team[]) => {
    if (capitals.length === 0) return;

    const picked = pickCapital(capitals, usedIds);
    setUsedIds(picked.usedIds);
    setCurrentQuestion(picked.capital);
    setRevealed(false);
    setTeams(nextTeams);

    if (questionInTurn >= QUESTIONS_PER_READER) {
      setReaderIndex((prev) => (prev + 1) % teams.length);
      setQuestionInTurn(1);
      setShowReaderAnnouncement(true);
      return;
    }

    setQuestionInTurn((prev) => prev + 1);
  };

  const awardPoint = async (teamId: string) => {
    if (!revealed || teamId === currentReader?.id) return;
    const team = teams.find((item) => item.id === teamId);
    if (!team) return;

    const nextScore = team.score + 1;
    const updatedTeams = teams.map((item) => (item.id === teamId ? { ...item, score: nextScore } : item));
    if (gameId) {
      await updateTeamScore(gameId, team.name, nextScore);
    }
    advanceQuestion(updatedTeams);
  };

  const skipQuestion = () => {
    advanceQuestion(teams);
  };

  const readerHint = useMemo(
    () => `Fråga ${questionInTurn} av ${QUESTIONS_PER_READER}`,
    [questionInTurn],
  );

  if (loading) {
    return (
      <GameShell eyebrow="Huvudstäder" title="Startar" onBack={onHome}>
        <div className="game-panel mt-10 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#ffd54a] border-t-transparent" />
          <p className="text-lg font-extrabold">Hämtar huvudstäder från databasen…</p>
        </div>
      </GameShell>
    );
  }

  if (loadError || !currentQuestion || !currentReader) {
    return (
      <GameShell eyebrow="Huvudstäder" title="Kunde inte starta" onBack={onHome}>
        <div className="game-panel mt-8 text-center">
          <p className="text-lg font-extrabold">Databasen svarade inte.</p>
          <Button onClick={() => void loadGame()} className="game-cta mt-4 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]">
            Försök igen
          </Button>
        </div>
      </GameShell>
    );
  }

  if (showReaderAnnouncement) {
    return (
      <div className={`flex min-h-dvh flex-col justify-between px-5 py-8 text-center ${readerColor.bg} ${readerColor.text}`}>
        <p className="pt-8 text-sm font-black uppercase tracking-[0.24em] opacity-80">Ny läsare</p>
        <div>
          <p className="text-2xl font-extrabold opacity-80">Nu läser</p>
          <h2 className="mt-2 text-6xl font-black leading-none">{currentReader.name}</h2>
          <p className="mx-auto mt-4 max-w-xs text-lg font-bold opacity-90">
            Läs upp landet. Visa huvudstaden först när laget har gissat.
          </p>
        </div>
        <Button
          onClick={() => setShowReaderAnnouncement(false)}
          className="game-cta bg-white text-[#2a0f55] hover:bg-white/90"
        >
          Visa frågan
        </Button>
      </div>
    );
  }

  return (
    <GameShell eyebrow="Huvudstäder" title={readerHint} onBack={onHome}>
      <ScoreStrip teams={teams} readerId={currentReader.id} />

      <div className="game-panel flex flex-1 flex-col justify-center text-center">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffd54a]">Vilken huvudstad har</p>
        <h2 className="mt-3 text-5xl font-black leading-tight">{currentQuestion.country}</h2>

        {revealed ? (
          <div className="mt-6 rounded-2xl bg-[#ffd54a] px-4 py-4 text-[#2a0f55]">
            <p className="text-xs font-black uppercase tracking-[0.18em]">Svar</p>
            <p className="text-4xl font-black">{currentQuestion.capital}</p>
          </div>
        ) : (
          <Button
            onClick={() => setRevealed(true)}
            className="game-cta mt-8 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]"
          >
            Visa svaret
          </Button>
        )}
      </div>

      {revealed ? (
        <div className="mt-4 space-y-2">
          <p className="text-center text-sm font-black uppercase tracking-wide text-white/70">Vem svarade rätt?</p>
          <div className="grid grid-cols-2 gap-2">
            {teams.map((team, index) => {
              const color = teamColor(index);
              const isReader = team.id === currentReader.id;
              return (
                <button
                  key={team.id}
                  type="button"
                  disabled={isReader}
                  onClick={() => void awardPoint(team.id)}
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
            variant="ghost"
            onClick={skipQuestion}
            className="h-12 w-full rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
          >
            Ingen rätt
          </Button>
        </div>
      ) : (
        <p className="mt-4 text-center text-sm font-bold text-white/65">
          {currentReader.name} läser. Håll skärmen så att de andra inte ser svaret.
        </p>
      )}
    </GameShell>
  );
};

export default CapitalsGame;
