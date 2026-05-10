// layout.js — display, position, flex, grid, sizing, overflow, z-index

const SCALE = 4; // 1 unit = 4px

// size tokens that don't need math
const SIZE_KW = {
  auto: "auto", full: "100%", screen: "100vw",
  min: "min-content", max: "max-content", fit: "fit-content",
  "1/2": "50%", "1/3": "33.333%", "2/3": "66.667%",
  "1/4": "25%", "3/4": "75%", "1/5": "20%", "4/5": "80%",
};

const SIZE_KW_H = { ...SIZE_KW, screen: "100vh" };

const MAX_WIDTHS = {
  none: "none", xs: "20rem", sm: "24rem", md: "28rem", lg: "32rem",
  xl: "36rem", "2xl": "42rem", "3xl": "48rem", "4xl": "56rem",
  "5xl": "64rem", "6xl": "72rem", "7xl": "80rem",
  full: "100%", prose: "65ch", screen: "100vw",
};

function resolveSize(val, kw = SIZE_KW) {
  if (kw[val]) return kw[val];
  const n = parseFloat(val);
  return isNaN(n) ? null : `${n * SCALE}px`;
}

export function parseLayout(parts) {
  if (parts.length < 2) return null;

  const [, key, ...rest] = parts;
  const value = rest.join("-");

  // --- display ---
  const displayMap = {
    block: "block", inline: "inline", flex: "flex", grid: "grid",
    hidden: "none", "inline-block": "inline-block", "inline-flex": "inline-flex",
    "inline-grid": "inline-grid", "flow-root": "flow-root",
    contents: "contents", table: "table",
  };
  if (displayMap[key] && rest.length === 0) return { display: displayMap[key] };

  // --- position ---
  if (["relative", "absolute", "fixed", "sticky", "static"].includes(key) && rest.length === 0)
    return { position: key };

  // --- inset (top / bottom / left / right) ---
  const sides = { top: "top", bottom: "bottom", left: "left", right: "right" };
  if (sides[key]) {
    const v = resolveSize(value);
    return v ? { [sides[key]]: v } : null;
  }

  // --- flexbox ---
  if (key === "flex") {
    const flexMap = {
      row: { flexDirection: "row" },
      col: { flexDirection: "column" },
      "row-reverse": { flexDirection: "row-reverse" },
      "col-reverse": { flexDirection: "column-reverse" },
      wrap: { flexWrap: "wrap" },
      nowrap: { flexWrap: "nowrap" },
      "wrap-reverse": { flexWrap: "wrap-reverse" },
      "1": { flex: "1 1 0%" },
      auto: { flex: "1 1 auto" },
      none: { flex: "none" },
      grow: { flexGrow: "1" },
      shrink: { flexShrink: "1" },
      "no-grow": { flexGrow: "0" },
      "no-shrink": { flexShrink: "0" },
    };
    return flexMap[value] || null;
  }

  // --- align / justify ---
  if (key === "items") {
    const m = { center: "center", start: "flex-start", end: "flex-end", baseline: "baseline", stretch: "stretch" };
    return m[value] ? { alignItems: m[value] } : null;
  }
  if (key === "justify") {
    const m = { center: "center", start: "flex-start", end: "flex-end", between: "space-between", around: "space-around", evenly: "space-evenly" };
    return m[value] ? { justifyContent: m[value] } : null;
  }
  if (key === "self") {
    const m = { auto: "auto", start: "flex-start", end: "flex-end", center: "center", stretch: "stretch" };
    return m[value] ? { alignSelf: m[value] } : null;
  }
  if (key === "content") {
    const m = { center: "center", start: "flex-start", end: "flex-end", between: "space-between", around: "space-around", evenly: "space-evenly", stretch: "stretch" };
    return m[value] ? { alignContent: m[value] } : null;
  }

  // --- grid ---
  if (key === "grid") {
    if (rest[0] === "cols") {
      const n = parseInt(rest[1], 10);
      return isNaN(n) ? null : { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` };
    }
    if (rest[0] === "rows") {
      const n = parseInt(rest[1], 10);
      return isNaN(n) ? null : { gridTemplateRows: `repeat(${n}, minmax(0, 1fr))` };
    }
    return null;
  }
  if (key === "col" && rest[0] === "span") {
    const n = parseInt(rest[1], 10);
    if (!isNaN(n)) return { gridColumn: `span ${n} / span ${n}` };
    if (rest[1] === "full") return { gridColumn: "1 / -1" };
    return null;
  }

  // --- gap ---
  if (key === "gap") {
    if (rest[0] === "x") { const v = resolveSize(rest.slice(1).join("-")); return v ? { columnGap: v } : null; }
    if (rest[0] === "y") { const v = resolveSize(rest.slice(1).join("-")); return v ? { rowGap: v } : null; }
    const v = resolveSize(value);
    return v ? { gap: v } : null;
  }

  // --- sizing ---
  if (key === "w")     { const v = resolveSize(value, SIZE_KW);   return v ? { width: v }     : null; }
  if (key === "h")     { const v = resolveSize(value, SIZE_KW_H); return v ? { height: v }    : null; }
  if (key === "min-w") { const v = resolveSize(value, SIZE_KW);   return v ? { minWidth: v }  : null; }
  if (key === "min-h") { const v = resolveSize(value, SIZE_KW_H); return v ? { minHeight: v } : null; }
  if (key === "max-w") { return MAX_WIDTHS[value] ? { maxWidth: MAX_WIDTHS[value] } : (resolveSize(value) ? { maxWidth: resolveSize(value) } : null); }
  if (key === "max-h") { const v = resolveSize(value, SIZE_KW_H); return v ? { maxHeight: v } : null; }

  // --- overflow ---
  if (key === "overflow") {
    const ok = ["auto", "hidden", "visible", "scroll", "clip"];
    if (rest.length === 1 && ok.includes(value)) return { overflow: value };
    if (rest[0] === "x" && ok.includes(rest[1])) return { overflowX: rest[1] };
    if (rest[0] === "y" && ok.includes(rest[1])) return { overflowY: rest[1] };
    return null;
  }

  // --- z-index ---
  if (key === "z") {
    const zMap = { auto: "auto", "0": "0", "10": "10", "20": "20", "30": "30", "40": "40", "50": "50" };
    return zMap[value] !== undefined ? { zIndex: zMap[value] } : null;
  }

  // --- visibility ---
  if (key === "visible")   return { visibility: "visible" };
  if (key === "invisible") return { visibility: "hidden" };

  // --- aspect ratio ---
  if (key === "aspect") {
    if (value === "auto")   return { aspectRatio: "auto" };
    if (value === "square") return { aspectRatio: "1 / 1" };
    if (value === "video")  return { aspectRatio: "16 / 9" };
    return null;
  }

  // --- object fit / position ---
  if (key === "object") {
    const fits = ["contain", "cover", "fill", "none", "scale-down"];
    if (fits.includes(value)) return { objectFit: value };
    return null;
  }

  // --- pointer events ---
  if (key === "pointer-events") {
    if (value === "none") return { pointerEvents: "none" };
    if (value === "auto") return { pointerEvents: "auto" };
    return null;
  }

  return null;
}
