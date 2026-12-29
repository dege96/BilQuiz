import { useMemo, useState } from "react";
import { Dices, Pause, RotateCcw, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import {
  MIG_CATEGORIES,
  STANDARD_CATEGORY_IDS,
  categoryById,
  questionsForCategory,
  type MigCategory,
  type MigQuestion,
} from "@/data/migCatalog";
import { isPointRoll, playDiceSound, rollDie } from "@/lib/dice";
import { pauseSpeaking, setSpeechEnabled, speakSwedish, stopSpeaking } from "@/lib/speech";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface MigQuizGameProps {
  teams: Team[];
  onHome: () => void;
}

type CategoryMode = "standard" | "mixed" | "custom";
type Phase = "setup" | "turn" | "rolling" | "choose" | "question" | "won";

interface PlayerCard {
  id: string;
  name: string;
  marks: number[];
}

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickCategories(mode: CategoryMode, customIds: string[]): MigCategory[] {
  if (mode === "standard") {
    return STANDARD_CATEGORY_IDS.map((id) => categoryById(id)).filter((item): item is MigCategory => Boolean(item));
  }
  if (mode === "mixed") {
    return shuffle(MIG_CATEGORIES).slice(0, 5);
  }
  return customIds.map((id) => categoryById(id)).filter((item): item is MigCategory => Boolean(item));
}

const MigQuizGame = ({ teams, onHome }: MigQuizGameProps) => {
  const [phase, setPhase] = useState<Phase>("setup");
  const [mode, setMode] = useState<CategoryMode>("standard");
  const [customIds, setCustomIds] = useState<string[]>([]);
  const [target, setTarget] = useState(1);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [categories, setCategories] = useState<MigCategory[]>([]);
  const [players, setPlayers] = useState<PlayerCard[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [categoryFace, setCategoryFace] = useState(1);
  const [pointFace, setPointFace] = useState(1);
  const [spinCategory, setSpinCategory] = useState(1);
  const [spinPoint, setSpinPoint] = useState(1);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [question, setQuestion] = useState<MigQuestion | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [usedIds, setUsedIds] = useState<number[]>([]);
  const [winnerName, setWinnerName] = useState("");
  const [setupError, setSetupError] = useState("");
  const [hasRolled, setHasRolled] = useState(false);
  const [speechPaused, setSpeechPaused] = useState(false);

  const currentPlayer = players[playerIndex];
  const activeCategory = activeCategoryId ? categoryById(activeCategoryId) : undefined;
  const pointChance = isPointRoll(pointFace);

  const groupedCategories = useMemo(() => {
    const groups = new Map<string, MigCategory[]>();
    for (const category of MIG_CATEGORIES) {
      const list = groups.get(category.group) ?? [];
      list.push(category);
      groups.set(category.group, list);
    }
    return [...groups.entries()];
  }, []);

  const announce = (text: string) => {
    setSpeechPaused(false);
    if (autoSpeak) speakSwedish(text);
  };

  const startGame = () => {
    if (mode === "custom" && customIds.length !== 5) {
      setSetupError("Välj exakt fem kategorier.");
      return;
    }
    const nextCategories = pickCategories(mode, customIds);
    if (nextCategories.length !== 5) {
      setSetupError("Det gick inte att ta fram fem kategorier.");
      return;
    }
    setSpeechEnabled(autoSpeak);
    setCategories(nextCategories);
    setPlayers(teams.map((team) => ({ id: team.id, name: team.name, marks: [0, 0, 0, 0, 0] })));
    setPlayerIndex(0);
    setUsedIds([]);
    setWinnerName("");
    setSetupError("");
    setHasRolled(false);
    setPhase("turn");
    announce(`${teams[0]?.name} börjar. Kasta tärningarna.`);
  };

  const drawQuestion = (categoryId: string, alreadyUsed: number[]) => {
    const pool = questionsForCategory(categoryId);
    const unused = pool.filter((item) => !alreadyUsed.includes(item.id));
    const source = unused.length > 0 ? unused : pool;
    return source[Math.floor(Math.random() * source.length)] ?? null;
  };

  const openQuestion = (categoryId: string, categoryRoll: number, pointRoll: number) => {
    const nextQuestion = drawQuestion(categoryId, usedIds);
    const category = categoryById(categoryId);
    setActiveCategoryId(categoryId);
    setQuestion(nextQuestion);
    setRevealed(false);
    if (nextQuestion) setUsedIds((prev) => [...prev, nextQuestion.id]);
    setPhase("question");
    setSpeechPaused(false);
    const scoring = isPointRoll(pointRoll) ? "Poängfråga!" : "Spela vidare, ingen poäng.";
    const categoryText = categoryRoll === 6 ? `Valfri kategori: ${category?.spokenName}.` : `Kategori: ${category?.spokenName}.`;
    announce(`${currentPlayer?.name}. ${categoryText} ${scoring} ${autoSpeak ? nextQuestion?.question ?? "" : ""}`);
  };

  const finishRoll = (categoryRoll: number, pointRoll: number) => {
    setCategoryFace(categoryRoll);
    setPointFace(pointRoll);
    if (categoryRoll === 6) {
      setPhase("choose");
      announce(`${currentPlayer?.name} får välja kategori. ${isPointRoll(pointRoll) ? "Poängchans!" : "Spela vidare."}`);
      return;
    }
    const category = categories[categoryRoll - 1];
    if (!category) return;
    openQuestion(category.id, categoryRoll, pointRoll);
  };

  const rollDice = () => {
    stopSpeaking();
    playDiceSound();
    setPhase("rolling");
    setHasRolled(true);
    const categoryRoll = rollDie();
    const pointRoll = rollDie();
    let ticks = 0;
    const timer = window.setInterval(() => {
      setSpinCategory(rollDie());
      setSpinPoint(rollDie());
      ticks += 1;
      if (ticks >= 8) {
        window.clearInterval(timer);
        setSpinCategory(categoryRoll);
        setSpinPoint(pointRoll);
        finishRoll(categoryRoll, pointRoll);
      }
    }, 70);
  };

  const goToNextPlayer = () => {
    const nextIndex = (playerIndex + 1) % players.length;
    setPlayerIndex(nextIndex);
    setQuestion(null);
    setActiveCategoryId(null);
    setRevealed(false);
    setHasRolled(false);
    setPhase("turn");
    announce(`${players[nextIndex]?.name}s tur.`);
  };

  const keepTurn = (message: string) => {
    setQuestion(null);
    setActiveCategoryId(null);
    setRevealed(false);
    setHasRolled(false);
    setPhase("turn");
    announce(message);
  };

  const markCorrect = () => {
    if (!currentPlayer || !activeCategoryId) return;
    const categoryIndex = categories.findIndex((category) => category.id === activeCategoryId);
    if (categoryIndex < 0) return;

    if (!pointChance) {
      keepTurn(`Rätt. ${currentPlayer.name} får kasta igen.`);
      return;
    }

    const nextPlayers = players.map((player) => {
      if (player.id !== currentPlayer.id) return player;
      const marks = [...player.marks];
      if (marks[categoryIndex] < target) marks[categoryIndex] += 1;
      return { ...player, marks };
    });
    setPlayers(nextPlayers);

    const updated = nextPlayers[playerIndex];
    const complete = updated.marks.every((mark) => mark >= target);
    if (complete) {
      setWinnerName(updated.name);
      setPhase("won");
      announce(`${updated.name} har fyllt alla kategorier och vinner!`);
      return;
    }

    const alreadyFull = currentPlayer.marks[categoryIndex] >= target;
    keepTurn(
      alreadyFull
        ? `Rätt. Kategorin var redan full. ${currentPlayer.name} får kasta igen.`
        : `Rätt. ${currentPlayer.name} får en markering och kastar igen.`,
    );
  };

  const markWrong = () => {
    goToNextPlayer();
  };

  const toggleCustom = (id: string) => {
    setSetupError("");
    setCustomIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 5) {
        setSetupError("Du har redan valt fem kategorier. Ta bort en om du vill byta.");
        return prev;
      }
      return [...prev, id];
    });
  };

  if (phase === "setup") {
    return (
      <GameShell
        eyebrow="Tärningsquiz"
        title="Välj kategorier"
        onBack={onHome}
        footer={
          <div className="space-y-2">
            <Button
              onClick={startGame}
              disabled={mode === "custom" && customIds.length !== 5}
              className="game-cta bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a] disabled:opacity-40"
            >
              {mode === "custom" && customIds.length !== 5 ? `Välj ${5 - customIds.length} till` : "Starta spelet"}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              ["standard", "Standard"],
              ["mixed", "Blandad"],
              ["custom", "Valfri"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setMode(value as CategoryMode);
                  setSetupError("");
                }}
                className={`h-14 rounded-2xl text-sm font-black ${mode === value ? "bg-[#ffd54a] text-[#2a0f55]" : "bg-white/10 text-white"}`}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="text-center text-sm font-bold text-white/75">
            {mode === "standard"
              ? "Nu & Då, Nöje & Kultur, När & Fjärran, Sport & Blandat och Natur & Teknik."
              : mode === "mixed"
                ? "Fem kategorier slumpas fram ur hela biblioteket."
                : `Välj exakt fem kategorier. ${customIds.length} av 5 valda.`}
          </p>

          {setupError ? <p className="rounded-2xl bg-[#e21b3c] px-4 py-3 text-center font-extrabold">{setupError}</p> : null}

          {mode === "custom" ? (
            <div className="h-52 space-y-4 overflow-y-auto rounded-2xl bg-black/10 p-2">
              {groupedCategories.map(([group, items]) => (
                <div key={group}>
                  <p className="mb-2 text-xs font-black uppercase tracking-wide text-[#ffd54a]">{group}</p>
                  <div className="grid grid-cols-1 gap-2">
                    {items.map((category) => {
                      const selected = customIds.includes(category.id);
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => toggleCustom(category.id)}
                          className={`rounded-2xl px-4 py-3 text-left font-black ${selected ? "bg-[#26890c] text-white" : "bg-white/10 text-white"}`}
                        >
                          {category.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTarget(1)}
              className={`rounded-2xl px-3 py-3 text-left font-black ${target === 1 ? "bg-white text-[#2a0f55]" : "bg-white/10"}`}
            >
              Kort omgång
              <span className="mt-1 block text-xs font-bold opacity-70">1 poäng per kategori</span>
            </button>
            <button
              type="button"
              onClick={() => setTarget(2)}
              className={`rounded-2xl px-3 py-3 text-left font-black ${target === 2 ? "bg-white text-[#2a0f55]" : "bg-white/10"}`}
            >
              Lång omgång
              <span className="mt-1 block text-xs font-bold opacity-70">2 poäng per kategori</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAutoSpeak((value) => !value)}
            className={`flex h-14 w-full items-center justify-center gap-2 rounded-2xl font-black ${autoSpeak ? "bg-[#1368ce]" : "bg-white/10"}`}
          >
            <Volume2 className="h-5 w-5" />
            {autoSpeak ? "Automatisk uppläsning på" : "Automatisk uppläsning av"}
          </button>

          <div className="game-panel text-sm font-bold text-white/80">
            <p>Kategoritärningen: 1–5 väljer kategori, 6 betyder valfri kategori.</p>
            <p className="mt-2">Poängtärningen: 4, 5 eller 6 ger poängchans. 1, 2 eller 3 är spela vidare.</p>
            <p className="mt-2">Rätt svar ger fortsatt tur. Fel svar lämnar turen vidare.</p>
          </div>

        </div>
      </GameShell>
    );
  }

  if (phase === "won") {
    return (
      <GameShell eyebrow="Tärningsquiz" title="Vi har en vinnare" onBack={onHome}>
        <div className="game-panel mt-8 text-center">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffd54a]">Alla kategorier klara</p>
          <h2 className="mt-3 text-5xl font-black">{winnerName}</h2>
          <Button onClick={onHome} className="game-cta mt-8 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]">
            Tillbaka till spelen
          </Button>
        </div>
      </GameShell>
    );
  }

  return (
    <GameShell eyebrow="Tärningsquiz" title={currentPlayer ? `${currentPlayer.name}s tur` : "Tärningsquiz"} onBack={onHome}>
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {players.map((player, index) => {
          const color = teamColor(index);
          const filled = player.marks.filter((mark) => mark >= target).length;
          return (
            <div
              key={player.id}
              className={`min-w-[8.5rem] flex-1 rounded-2xl px-3 py-2 ${color.bg} ${color.text} ${index === playerIndex ? "ring-2 ring-white" : ""}`}
            >
              <p className="truncate text-xs font-black uppercase">{player.name}</p>
              <p className="text-2xl font-black">{filled}/5</p>
              <div className="mt-1 flex gap-1">
                {player.marks.map((mark, markIndex) => (
                  <span
                    key={`${player.id}-${markIndex}`}
                    className={`h-2 flex-1 rounded-full ${mark >= target ? "bg-white" : "bg-black/25"}`}
                    title={categories[markIndex]?.name}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {phase === "turn" || phase === "rolling" ? (
        <div className="game-panel flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffd54a]">
            {phase === "rolling" ? "Tärningarna rullar" : "Kasta båda tärningarna"}
          </p>
          <div className="mt-6 flex gap-4">
            <DiceFace label="Kategori" value={phase === "rolling" ? spinCategory : hasRolled ? categoryFace : "–"} />
            <DiceFace label="Poäng" value={phase === "rolling" ? spinPoint : hasRolled ? pointFace : "–"} />
          </div>
          <Button
            onClick={rollDice}
            disabled={phase === "rolling"}
            className="game-cta mt-8 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a] disabled:opacity-60"
          >
            <Dices className="h-6 w-6" />
            Kasta tärningar
          </Button>
        </div>
      ) : null}

      {phase === "choose" ? (
        <div className="space-y-3">
          <div className="game-panel text-center">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#ffd54a]">Kategoritärningen visar 6</p>
            <h2 className="mt-2 text-3xl font-black">Välj kategori</h2>
            <p className="mt-2 font-bold text-white/75">{pointChance ? "Poängchans!" : "Spela vidare, ingen poäng."}</p>
          </div>
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              onClick={() => openQuestion(category.id, 6, pointFace)}
              className="flex h-14 w-full items-center justify-between rounded-2xl bg-white/10 px-4 text-left font-black"
            >
              <span>{category.name}</span>
              <span className="text-sm text-white/60">{index + 1}</span>
            </button>
          ))}
        </div>
      ) : null}

      {phase === "question" && question && activeCategory ? (
        <div className="flex flex-1 flex-col">
          <div className="mb-3 rounded-2xl bg-white/10 px-4 py-3 text-center">
            <p className="text-lg font-black">{activeCategory.name}</p>
            <p className="font-bold text-[#ffd54a]">
              Tärning {categoryFace} och {pointFace}. {pointChance ? "Poängchans!" : "Spela vidare"}
            </p>
          </div>
          <div className="game-panel flex flex-1 flex-col justify-center text-center">
            <h2 className="text-3xl font-black leading-tight">{question.question}</h2>
            {revealed ? (
              <div className="mt-5 rounded-2xl bg-[#ffd54a] px-4 py-4 text-[#2a0f55]">
                <p className="text-xs font-black uppercase tracking-[0.18em]">Svar</p>
                <p className="text-3xl font-black">{question.answer}</p>
              </div>
            ) : (
              <Button onClick={() => setRevealed(true)} className="game-cta mt-6 bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a]">
                Visa svar
              </Button>
            )}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <Button
              type="button"
              onClick={() => {
                setSpeechPaused(false);
                speakSwedish(question.question, true);
              }}
              className="h-12 rounded-2xl bg-white/10 font-black text-white hover:bg-white/20"
            >
              Läs upp fråga
            </Button>
            <Button
              type="button"
              onClick={() => {
                setSpeechPaused(false);
                speakSwedish(question.answer, true);
              }}
              disabled={!revealed}
              className="h-12 rounded-2xl bg-white/10 font-black text-white hover:bg-white/20 disabled:opacity-40"
            >
              Läs upp svar
            </Button>
            <Button
              type="button"
              onClick={() => {
                const nextPaused = !speechPaused;
                pauseSpeaking(nextPaused);
                setSpeechPaused(nextPaused);
              }}
              className="h-12 rounded-2xl bg-white/10 font-black text-white hover:bg-white/20"
            >
              <Pause className="h-4 w-4" />
              {speechPaused ? "Återuppta" : "Pausa"}
            </Button>
          </div>

          {revealed ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button onClick={markWrong} className="h-16 rounded-2xl bg-[#e21b3c] text-lg font-black text-white hover:bg-[#c41632]">
                Fel
                <span className="block text-xs font-bold">Nästa spelare</span>
              </Button>
              <Button onClick={markCorrect} className="h-16 rounded-2xl bg-[#26890c] text-lg font-black text-white hover:bg-[#2ea010]">
                Rätt
                <span className="block text-xs font-bold">{pointChance ? "+1 och fortsätt" : "Fortsätt"}</span>
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            const next = !autoSpeak;
            setAutoSpeak(next);
            setSpeechEnabled(next);
          }}
          className="rounded-full bg-white/10 px-3 py-2 text-xs font-black"
        >
          {autoSpeak ? "Uppläsning på" : "Uppläsning av"}
        </button>
        <button
          type="button"
          onClick={() => {
            setSpeechPaused(false);
            if (phase === "question" && question) speakSwedish(revealed ? `${question.question} Svar: ${question.answer}` : question.question, true);
            else if (currentPlayer) speakSwedish(`${currentPlayer.name}s tur.`, true);
          }}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-xs font-black"
        >
          <RotateCcw className="h-3 w-3" />
          Läs om
        </button>
      </div>
    </GameShell>
  );
};

function DiceFace({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="w-28 rounded-[1.4rem] bg-white px-3 py-4 text-[#2a0f55] shadow-[0_8px_0_rgba(0,0,0,0.25)]">
      <p className="text-xs font-black uppercase tracking-wide opacity-60">{label}</p>
      <p className="text-5xl font-black leading-none">{value}</p>
    </div>
  );
}

export default MigQuizGame;
