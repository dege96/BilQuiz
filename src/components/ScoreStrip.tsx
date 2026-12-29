import type { Team } from "@/lib/types";
import { teamColor } from "@/lib/teamColors";

interface ScoreStripProps {
  teams: Team[];
  readerId?: string;
}

export function ScoreStrip({ teams, readerId }: ScoreStripProps) {
  return (
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
      {teams.map((team, index) => {
        const color = teamColor(index);
        const isReader = team.id === readerId;
        return (
          <div
            key={team.id}
            className={`min-w-[7.5rem] flex-1 rounded-2xl px-3 py-2 shadow-lg ${color.bg} ${color.text} ${
              isReader ? "ring-2 ring-white" : ""
            }`}
          >
            <p className="truncate text-xs font-extrabold uppercase tracking-wide opacity-90">{team.name}</p>
            <p className="text-2xl font-black leading-none">{team.score}</p>
            {isReader ? <p className="mt-1 text-[10px] font-black uppercase tracking-wider">Läser</p> : null}
          </div>
        );
      })}
    </div>
  );
}
