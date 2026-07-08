// 7 ranks (DOCS §9.1).
export const RANKS = [
  { name: "Rookie", xp: 0 },
  { name: "Beat Cop", xp: 500 },
  { name: "Detective III", xp: 1500 },
  { name: "Detective II", xp: 3500 },
  { name: "Detective I", xp: 7000 },
  { name: "Inspector", xp: 12000 },
  { name: "Chief of Detectives", xp: 20000 },
] as const;

export function rankForXp(xp: number): number {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].xp) idx = i;
  return idx;
}

export function rankName(idx: number): string {
  return RANKS[Math.max(0, Math.min(RANKS.length - 1, idx))].name;
}
