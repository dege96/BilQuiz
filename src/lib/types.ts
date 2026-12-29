export interface Team {
  id: string;
  name: string;
  score: number;
}

export interface Capital {
  id: number;
  country: string;
  capital: string;
}

export type GameScreen = "home" | "teams" | "menu" | "capitals" | "mig";

export interface SavedSession {
  teams: Team[];
  screen: GameScreen;
  updatedAt: string;
}
