export const TEAM_COLORS = [
  { bg: "bg-[#e21b3c]", text: "text-white", ring: "ring-[#e21b3c]" },
  { bg: "bg-[#1368ce]", text: "text-white", ring: "ring-[#1368ce]" },
  { bg: "bg-[#d89e00]", text: "text-[#1b1033]", ring: "ring-[#d89e00]" },
  { bg: "bg-[#26890c]", text: "text-white", ring: "ring-[#26890c]" },
  { bg: "bg-[#9b4dca]", text: "text-white", ring: "ring-[#9b4dca]" },
  { bg: "bg-[#e67e22]", text: "text-white", ring: "ring-[#e67e22]" },
] as const;

export function teamColor(index: number) {
  return TEAM_COLORS[index % TEAM_COLORS.length];
}
