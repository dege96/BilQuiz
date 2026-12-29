import { CAPITALS } from "@/data/capitals";
import type { Capital, GameScreen, SavedSession, Team } from "@/lib/types";

const DB_NAME = "bilquiz";
const DB_VERSION = 1;
const SESSION_KEY = "current-session";

type StoreName = "capitals" | "games" | "teams" | "meta";

interface GameRecord {
  id: string;
  name: string;
  created_at: string;
}

interface TeamRecord {
  id: string;
  game_id: string;
  name: string;
  score: number;
  created_at: string;
}

interface MetaRecord {
  key: string;
  value: SavedSession;
}

const memory = {
  capitals: [] as Capital[],
  games: [] as GameRecord[],
  teams: [] as TeamRecord[],
  session: null as SavedSession | null,
};

let dbPromise: Promise<IDBDatabase | null> | null = null;
let useMemory = false;

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Databasfel"));
  });
}

function openDatabase(): Promise<IDBDatabase | null> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === "undefined") {
      useMemory = true;
      memory.capitals = [...CAPITALS];
      resolve(null);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("capitals")) {
        db.createObjectStore("capitals", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("games")) {
        db.createObjectStore("games", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("teams")) {
        const teams = db.createObjectStore("teams", { keyPath: "id" });
        teams.createIndex("game_id", "game_id", { unique: false });
      }
      if (!db.objectStoreNames.contains("meta")) {
        db.createObjectStore("meta", { keyPath: "key" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      useMemory = true;
      memory.capitals = [...CAPITALS];
      resolve(null);
    };
  });

  return dbPromise;
}

async function withStore<T>(
  storeName: StoreName,
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => Promise<T> | T,
): Promise<T> {
  const db = await openDatabase();
  if (!db || useMemory) {
    throw new Error("memory");
  }

  const tx = db.transaction(storeName, mode);
  const store = tx.objectStore(storeName);
  const result = await run(store);

  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Databasfel"));
    tx.onabort = () => reject(tx.error ?? new Error("Databasfel"));
  });

  return result;
}

async function seedCapitals(db: IDBDatabase): Promise<void> {
  const existing = await new Promise<number>((resolve, reject) => {
    const tx = db.transaction("capitals", "readonly");
    const request = tx.objectStore("capitals").count();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Databasfel"));
  });

  if (existing > 0) return;

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("capitals", "readwrite");
    const store = tx.objectStore("capitals");
    for (const capital of CAPITALS) {
      store.put(capital);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Databasfel"));
  });
}

export async function ensureDatabase(): Promise<{ capitalCount: number }> {
  const db = await openDatabase();
  if (!db || useMemory) {
    if (memory.capitals.length === 0) memory.capitals = [...CAPITALS];
    return { capitalCount: memory.capitals.length };
  }

  try {
    await seedCapitals(db);
    const capitals = await listCapitals();
    return { capitalCount: capitals.length };
  } catch {
    useMemory = true;
    memory.capitals = [...CAPITALS];
    return { capitalCount: memory.capitals.length };
  }
}

export async function listCapitals(): Promise<Capital[]> {
  await openDatabase();
  if (useMemory) return [...memory.capitals];

  try {
    return await withStore("capitals", "readonly", (store) => requestToPromise(store.getAll()));
  } catch {
    useMemory = true;
    if (memory.capitals.length === 0) memory.capitals = [...CAPITALS];
    return [...memory.capitals];
  }
}

export async function createGame(name: string, teams: Team[]): Promise<string> {
  const gameId = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const game: GameRecord = { id: gameId, name, created_at: createdAt };
  const teamRows: TeamRecord[] = teams.map((team) => ({
    id: crypto.randomUUID(),
    game_id: gameId,
    name: team.name,
    score: team.score,
    created_at: createdAt,
  }));

  await openDatabase();
  if (useMemory) {
    memory.games.push(game);
    memory.teams.push(...teamRows);
    return gameId;
  }

  try {
    const db = await openDatabase();
    if (!db) {
      memory.games.push(game);
      memory.teams.push(...teamRows);
      return gameId;
    }

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(["games", "teams"], "readwrite");
      tx.objectStore("games").put(game);
      const teamStore = tx.objectStore("teams");
      for (const row of teamRows) teamStore.put(row);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Databasfel"));
    });
    return gameId;
  } catch {
    useMemory = true;
    memory.games.push(game);
    memory.teams.push(...teamRows);
    return gameId;
  }
}

export async function updateTeamScore(gameId: string, teamName: string, score: number): Promise<void> {
  await openDatabase();

  if (useMemory) {
    memory.teams = memory.teams.map((team) =>
      team.game_id === gameId && team.name === teamName ? { ...team, score } : team,
    );
    return;
  }

  try {
    const rows = await withStore("teams", "readonly", (store) =>
      requestToPromise(store.index("game_id").getAll(gameId)),
    );
    const match = (rows as TeamRecord[]).find((team) => team.name === teamName);
    if (!match) return;
    await withStore("teams", "readwrite", (store) => requestToPromise(store.put({ ...match, score })));
  } catch {
    useMemory = true;
    memory.teams = memory.teams.map((team) =>
      team.game_id === gameId && team.name === teamName ? { ...team, score } : team,
    );
  }
}

export async function saveSession(teams: Team[], screen: GameScreen): Promise<void> {
  const session: SavedSession = {
    teams,
    screen,
    updatedAt: new Date().toISOString(),
  };

  await openDatabase();
  if (useMemory) {
    memory.session = session;
    return;
  }

  try {
    const record: MetaRecord = { key: SESSION_KEY, value: session };
    await withStore("meta", "readwrite", (store) => requestToPromise(store.put(record)));
  } catch {
    useMemory = true;
    memory.session = session;
  }
}

export async function loadSession(): Promise<SavedSession | null> {
  await openDatabase();
  if (useMemory) return memory.session;

  try {
    const record = await withStore("meta", "readonly", (store) =>
      requestToPromise(store.get(SESSION_KEY)),
    );
    return (record as MetaRecord | undefined)?.value ?? null;
  } catch {
    useMemory = true;
    return memory.session;
  }
}

export async function clearSession(): Promise<void> {
  await openDatabase();
  if (useMemory) {
    memory.session = null;
    return;
  }

  try {
    await withStore("meta", "readwrite", (store) => requestToPromise(store.delete(SESSION_KEY)));
  } catch {
    useMemory = true;
    memory.session = null;
  }
}
