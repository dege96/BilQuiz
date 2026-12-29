export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickUnused<T extends { id: number }>(
  items: T[],
  usedIds: number[],
): { item: T; usedIds: number[] } {
  const unused = items.filter((item) => !usedIds.includes(item.id));
  const pool = unused.length > 0 ? unused : items;
  const nextUsed = unused.length > 0 ? [...usedIds] : [];
  const item = pool[Math.floor(Math.random() * pool.length)];
  nextUsed.push(item.id);
  return { item, usedIds: nextUsed };
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 1 }).format(value);
}

export function parseGuess(raw: string): number | null {
  const normalized = raw.trim().replace(/\s/g, "").replace(",", ".");
  if (!normalized) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
