import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameShell } from "@/components/GameShell";
import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface CreateTeamsProps {
  teams: Team[];
  setTeams: (teams: Team[]) => void;
  onContinue: () => void;
  onBack: () => void;
}

const CreateTeams = ({ teams, setTeams, onContinue, onBack }: CreateTeamsProps) => {
  const [teamName, setTeamName] = useState("");
  const [error, setError] = useState("");

  const addTeam = () => {
    const name = teamName.trim();
    if (!name) {
      setError("Skriv ett lagnamn innan du lägger till laget.");
      return;
    }

    if (teams.some((team) => team.name.toLowerCase() === name.toLowerCase())) {
      setError("Namnet är upptaget. Välj ett annat lagnamn.");
      return;
    }

    if (teams.length >= 6) {
      setError("Max sex lag. Fler lag blir svårt att läsa upp i bilen.");
      return;
    }

    setTeams([
      ...teams,
      {
        id: crypto.randomUUID(),
        name,
        score: 0,
      },
    ]);
    setTeamName("");
    setError("");
  };

  const removeTeam = (id: string) => {
    setTeams(teams.filter((team) => team.id !== id));
  };

  const canContinue = teams.length >= 2;

  return (
    <GameShell
      eyebrow="Steg 1"
      title="Skapa lag"
      onBack={onBack}
      footer={
        <Button
          onClick={onContinue}
          disabled={!canContinue}
          className="game-cta bg-[#ffd54a] text-[#2a0f55] hover:bg-[#ffe27a] disabled:opacity-40"
        >
          Fortsätt till spelen
        </Button>
      }
    >
      <p className="mb-4 text-center text-base font-bold text-white/75">
        Lägg till minst två lag. Varje lag läser i tur och ordning.
      </p>

      <form
        className="mb-4 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          addTeam();
        }}
      >
        <Input
          placeholder="Lagnamn"
          value={teamName}
          onChange={(event) => {
            setTeamName(event.target.value);
            if (error) setError("");
          }}
          maxLength={18}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "team-name-error" : undefined}
          className="h-14 rounded-2xl border-0 bg-white text-lg font-extrabold text-[#2a0f55] placeholder:text-[#2a0f55]/40"
        />
        <Button
          type="submit"
          className="h-14 rounded-2xl bg-[#26890c] px-4 text-base font-black text-white hover:bg-[#2ea010]"
        >
          <Plus className="h-5 w-5" />
          Lägg till
        </Button>
      </form>

      {error ? (
        <p id="team-name-error" role="alert" className="mb-4 rounded-2xl bg-[#e21b3c] px-4 py-3 text-center text-sm font-extrabold text-white">
          {error}
        </p>
      ) : null}

      <div className="space-y-3">
        {teams.map((team, index) => {
          const color = teamColor(index);
          return (
            <div
              key={team.id}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 shadow-lg ${color.bg} ${color.text}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/20 text-lg font-black">
                  {index + 1}
                </span>
                <span className="text-xl font-black">{team.name}</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeTeam(team.id)}
                aria-label={`Ta bort ${team.name}`}
                className="h-11 w-11 rounded-xl bg-black/15 text-inherit hover:bg-black/25 hover:text-inherit"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          );
        })}
      </div>

      {teams.length === 0 ? (
        <div className="game-panel mt-2 text-center">
          <p className="text-lg font-extrabold">Inga lag än</p>
          <p className="mt-1 font-bold text-white/70">Skriv ett namn och tryck på Lägg till.</p>
        </div>
      ) : null}

      {!canContinue && teams.length > 0 ? (
        <p className="mt-4 text-center text-sm font-bold text-white/70">
          Ett lag till behövs innan ni kan börja.
        </p>
      ) : null}
    </GameShell>
  );
};

export default CreateTeams;
