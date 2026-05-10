// colors.js — resolves chai-bg-* and chai-text-* to CSS color values
// supports palette tokens (blue-500, red), hex (#fff), rgb(), hsl()

const PALETTE = {
  // neutrals
  white: "#ffffff", black: "#000000", transparent: "transparent",
  "gray-50": "#f9fafb", "gray-100": "#f3f4f6", "gray-200": "#e5e7eb",
  "gray-300": "#d1d5db", "gray-400": "#9ca3af", "gray-500": "#6b7280",
  "gray-600": "#4b5563", "gray-700": "#374151", "gray-800": "#1f2937", "gray-900": "#111827",
  // red
  red: "#ef4444", "red-100": "#fee2e2", "red-500": "#ef4444", "red-700": "#b91c1c", "red-900": "#7f1d1d",
  // orange
  orange: "#f97316", "orange-100": "#ffedd5", "orange-500": "#f97316", "orange-700": "#c2410c",
  // yellow
  yellow: "#eab308", "yellow-100": "#fef9c3", "yellow-500": "#eab308", "yellow-700": "#a16207",
  // green
  green: "#22c55e", "green-100": "#dcfce7", "green-500": "#22c55e", "green-700": "#15803d", "green-900": "#14532d",
  // teal
  teal: "#14b8a6", "teal-500": "#14b8a6", "teal-700": "#0f766e",
  // cyan
  cyan: "#06b6d4", "cyan-500": "#06b6d4", "cyan-700": "#0e7490",
  // blue
  blue: "#3b82f6", "blue-100": "#dbeafe", "blue-500": "#3b82f6", "blue-700": "#1d4ed8", "blue-900": "#1e3a8a",
  // indigo
  indigo: "#6366f1", "indigo-500": "#6366f1", "indigo-700": "#4338ca",
  // purple
  purple: "#a855f7", "purple-100": "#f3e8ff", "purple-500": "#a855f7", "purple-700": "#7e22ce",
  // pink
  pink: "#ec4899", "pink-100": "#fce7f3", "pink-500": "#ec4899", "pink-700": "#be185d",
  // amber / lime / slate
  amber: "#f59e0b", "amber-500": "#f59e0b", "amber-700": "#b45309",
  lime: "#84cc16",  "lime-500": "#84cc16",  "lime-700": "#4d7c0f",
  slate: "#64748b", "slate-100": "#f1f5f9", "slate-500": "#64748b", "slate-800": "#1e293b", "slate-900": "#0f172a",
};

// try palette first, then fall back to raw CSS values
function resolveColor(token) {
  if (PALETTE[token]) return PALETTE[token];
  if (token.startsWith("#") || token.startsWith("rgb") || token.startsWith("hsl")) return token;
  return null;
}

export function parseColors(parts) {
  if (parts.length < 3) return null;

  const [, key, ...rest] = parts;
  const color = resolveColor(rest.join("-"));
  if (!color) return null;

  if (key === "bg")   return { backgroundColor: color };
  if (key === "text") return { color };
  return null;
}

// exported so the engine can reuse it for border-color resolution
export { PALETTE };
