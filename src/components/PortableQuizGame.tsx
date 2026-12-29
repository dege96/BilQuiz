import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { ScoreStrip } from "@/components/ScoreStrip";
import { useQuizReader } from "@/components/portable/quiz-reader/useQuizReader";
import { defaultQuestions } from "@/components/portable/quiz-reader/questions";
import { createGame, updateTeamScore } from "@/lib/gameDb";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface PortableQuizGameProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onBack: () => void;
  onHome: () => void;
}

const PortableQuizGame = ({ teams, setTeams, onHome }: PortableQuizGameProps) => {
  const [readerIndex, setReaderIndex] = useState(0);
  const [showReaderAnnouncement, setShowReaderAnnouncement] = useState(true);
  const [pendingAction, setPendingAction] = useState<"start" | "next">("start");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [gameId, setGameId] = useState("");

  const { currentQuestions, startGame, nextReader, restart } = useQuizReader({
    questions: defaultQuestions,
    questionsPerRound: 5,
  });

  const currentReader = useMemo(() => teams[readerIndex], [teams, readerIndex]);
  const readerColor = teamColor(readerIndex);
  const currentQuestion = currentQuestions[questionIndex];

  useEffect(() => {
    setShowReaderAnnouncement(true);
    setPendingAction("start");
    setQuestionIndex(0);
    setRevealed(false);
    restart();
    void createGame("Allmänt quiz", teams).then(setGameId);
    // Teams are chosen before this screen opens and stay the same for the round.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restart]);

  const handleContinueAfterAnnouncement = () => {
    setShowReaderAnnouncement(false);
    setQuestionIndex(0);
    setRevealed(false);
    if (pendingAction === "start") {
      startGame();
    } else {
      nextReader();
    }
  };

  const finishQuestion = (nextTeams: Team[]) => {
    setTeams(nextTeams);
    setRevealed(false);

    if (questionIndex + 1 < currentQuestions.length) {
      setQuestionIndex((prev) => prev + 1);
      return;
    }

    setReaderIndex((prev) => (prev + 1) % teams.length);
    setPendingAction("next");
    setShowReaderAnnouncement(true);
  };

  const awardPoint = (teamId: string) => {
    if (!revealed || teamId === currentReader?.id) return;
    const team = teams.find((item) => item.id === teamId);
    if (!team) return;
    const nextScore = team.score + 1;
    const updated = teams.map((item) => (item.id === teamId ? { ...item, score: nextScore } : item));
    if (gameId) {
      void updateTeamScore(gameId, team.name, nextScore);
    }
    finishQuestion(updated);
  };

  if (!currentReader) {
    return (
      <GameShell title="Quiz" onBack={onHome}>
        <p className="text-center font-bold">Inga lag att spela med.</p>
      </GameShell>
    );
  }

  if (showReaderAnnouncement) {
    return (
      <div className={`flex min-h-dvh flex-col justify-between px-5 py-8 text-center ${readerColor.bg} ${readerColor.text}`}>
        <p className="pt-8 text-sm font-black uppercase tracking-[0.24em] opacity-80">Allmänt quiz</p>
        <div>
          <p className="text-2xl font-extrabold opacity-80">Nu läser</p>
          <h2 className="mt-2 text-6xl font-black leading-none">{currentReader.name}</h2>
          <p className="mx-auto mt-4 max-w-xs text-lg font-bold opacity-90">
            {pendingAction === "start"
              ? "Fem frågor i den här omgången. Visa svaret när laget har gissat."
              : "Nästa fem frågor. Byt läsare och kör vidare."}
          </p>
        </div>
        <div className="space-y-3">
          <Button
            onClick={handleContinueAfterAnnouncement}
            className="game-cta bg-white text-[#2a0f55] hover:bg-white/90"
          >
            Visa frågan
          </Button>
          <Button
            variant="ghost"
            onClick={onHome}
            className="h-12 w-full rounded-2xl bg-black/15 font-black text-inherit hover:bg-black/25 hover:text-inherit"
          >
            Tillbaka till spelen
          </Button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <GameShell eyebrow="Allmänt quiz" title="Laddar" onBack={onHome}>
        <div className="game-panel mt-10 text-center">
          <p className="text-lg font-extrabold">Tar fram frågorna…</p>
        </div>
      </GameShell>
    );
  }

  return (
    <GameShell
      eyebrow="Allmänt quiz"
      title={`Fråga ${questionIndex + 1} av ${currentQuestions.length}`}
      onBack={onHome}
    >
      <ScoreStrip teams={teams} readerId={currentReader.id} />

      <div className="game-panel flex flex-1 flex-col justify-center text-center">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffd54a]">
          {currentReader.name} läser
        </p>
        <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">{currentQuestion.question}</h2>

        {revealed ? (
          <div className="mt-6 rounded-2xl bg-[#ffd54a] px-4 py-4 text-[#2a0f55]">
            <p className="text-xs font-black uppercase tracking-[0.18em]">Svar</p>
            <p className="text-3xl font-black">{currentQuestion.answer}</p>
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
                  onClick={() => awardPoint(team.id)}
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
            onClick={() => finishQuestion(teams)}
            className="h-12 w-full rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 hover:text-white"
          >
            Ingen rätt
          </Button>
        </div>
      ) : null}
    </GameShell>
  );
};

export default PortableQuizGame;
