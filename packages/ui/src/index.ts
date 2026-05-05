export function formatCompact(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

export const architectosTones = {
  cyan: "#28d3ff",
  mint: "#5dffbe",
  coral: "#ff6b81",
  amber: "#ffbf47",
  ink: "#05070d"
} as const;
