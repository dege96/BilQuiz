import { useEffect, useState } from "react";
import HomePage from "@/components/HomePage";
import CreateTeams from "@/components/CreateTeams";
import GameMenu from "@/components/GameMenu";
import CapitalsGame from "@/components/CapitalsGame";
import MigQuizGame from "@/components/MigQuizGame";
import TwentyQuestionsGame from "@/components/TwentyQuestionsGame";
import EstimateGame from "@/components/EstimateGame";
import TruthLieGame from "@/components/TruthLieGame";
import OddOneOutGame from "@/components/OddOneOutGame";
import { clearSession, ensureDatabase, loadSession, saveSession } from "@/lib/gameDb";
import type { GameScreen, Team } from "@/lib/types";

const Index = () => {
  const [ready, setReady] = useState(false);
  const [capitalCount, setCapitalCount] = useState(0);
  const [gameState, setGameState] = useState<GameScreen>("home");
  const [teams, setTeams] = useState<Team[]>([]);
  const [savedTeams, setSavedTeams] = useState<Team[]>([]);

  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      const { capitalCount: count } = await ensureDatabase();
      const session = await loadSession();
      if (cancelled) return;
      setCapitalCount(count);
      if (session?.teams?.length) {
        setSavedTeams(session.teams);
      }
      setReady(true);
    };

    void boot();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (teams.length === 0 && gameState === "home") return;
    void saveSession(teams, gameState);
    setSavedTeams(teams);
  }, [teams, gameState, ready]);

  const handleStartGame = () => {
    setTeams([]);
    setGameState("teams");
    void clearSession();
  };

  const handleContinue = () => {
    if (savedTeams.length < 2) {
      setGameState("teams");
      setTeams(savedTeams);
      return;
    }
    setTeams(savedTeams);
    setGameState("menu");
  };

  const handleTeamsContinue = () => {
    setGameState("menu");
  };

  const handleSelectGame = (gameType: string) => {
    if (gameType === "capitals") setGameState("capitals");
    if (gameType === "mig") setGameState("mig");
    if (gameType === "twenty") setGameState("twenty");
    if (gameType === "estimate") setGameState("estimate");
    if (gameType === "truth") setGameState("truth");
    if (gameType === "odd") setGameState("odd");
  };

  const handleBackToHome = () => {
    setGameState("home");
  };

  const handleBackToTeams = () => {
    setGameState("teams");
  };

  const handleBackToMenu = () => {
    setGameState("menu");
  };

  const handleResetScores = () => {
    setTeams((prev) => prev.map((team) => ({ ...team, score: 0 })));
  };

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#2a0f55] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#ffd54a] border-t-transparent" />
          <p className="font-extrabold">Öppnar databasen…</p>
        </div>
      </div>
    );
  }

  switch (gameState) {
    case "home":
      return (
        <HomePage
          capitalCount={capitalCount}
          canContinue={savedTeams.length > 0}
          onStartGame={handleStartGame}
          onContinue={handleContinue}
        />
      );

    case "teams":
      return (
        <CreateTeams
          teams={teams}
          setTeams={setTeams}
          onContinue={handleTeamsContinue}
          onBack={handleBackToHome}
        />
      );

    case "menu":
      return (
        <GameMenu
          teams={teams}
          onSelectGame={handleSelectGame}
          onBack={handleBackToTeams}
          onResetScores={handleResetScores}
        />
      );

    case "capitals":
      return (
        <CapitalsGame
          teams={teams}
          setTeams={setTeams}
          onBack={handleBackToMenu}
          onHome={handleBackToMenu}
        />
      );

    case "mig":
      return <MigQuizGame teams={teams} onHome={handleBackToMenu} />;

    case "twenty":
      return <TwentyQuestionsGame teams={teams} setTeams={setTeams} onHome={handleBackToMenu} />;

    case "estimate":
      return <EstimateGame teams={teams} setTeams={setTeams} onHome={handleBackToMenu} />;

    case "truth":
      return <TruthLieGame teams={teams} setTeams={setTeams} onHome={handleBackToMenu} />;

    case "odd":
      return <OddOneOutGame teams={teams} setTeams={setTeams} onHome={handleBackToMenu} />;

    default:
      return (
        <HomePage
          capitalCount={capitalCount}
          canContinue={savedTeams.length > 0}
          onStartGame={handleStartGame}
          onContinue={handleContinue}
        />
      );
  }
};

export default Index;
