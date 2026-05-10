// borders.js — border width, style, color, radius, outline, ring

const RADII = {
  none: "0px", sm: "0.125rem", "": "0.25rem",
  md: "0.375rem", lg: "0.5rem", xl: "0.75rem",
  "2xl": "1rem", "3xl": "1.5rem", full: "9999px",
};

const BORDER_STYLES = ["solid", "dashed", "dotted", "double", "hidden", "none"];

// maps t/b/l/r shorthand to CSS property name fragment
function dirName(s) {
  return { t: "Top", b: "Bottom", l: "Left", r: "Right" }[s] ?? "";
}

export function parseBorders(parts) {
  if (parts.length < 2) return null;

  const [, key, ...rest] = parts;
  const value = rest.join("-");

  if (key === "border") {
    // bare chai-border → thin solid border
    if (rest.length === 0) return { borderWidth: "1px", borderStyle: "solid" };

    // chai-border-2, chai-border-4 → specific width
    if (/^\d+$/.test(value)) return { borderWidth: `${value}px`, borderStyle: "solid" };

    // chai-border-dashed, chai-border-dotted …
    if (BORDER_STYLES.includes(value)) return { borderStyle: value };

    // directional: chai-border-t, chai-border-b …
    if (["t", "b", "l", "r"].includes(value))
      return {
        [`border${dirName(value)}Width`]: "1px",
        [`border${dirName(value)}Style`]: "solid",
      };

    // chai-border-x / chai-border-y
    if (value === "x") return { borderLeftWidth: "1px", borderRightWidth: "1px", borderLeftStyle: "solid", borderRightStyle: "solid" };
    if (value === "y") return { borderTopWidth: "1px", borderBottomWidth: "1px", borderTopStyle: "solid", borderBottomStyle: "solid" };

    // anything else is treated as a color token — engine resolves it
    return { _borderColor: value };
  }

  if (key === "rounded") {
    const rk = rest.length === 0 ? "" : value;
    // check for directional corner rounding (chai-rounded-t-lg)
    if (RADII[rk] !== undefined) return { borderRadius: RADII[rk] };
    return matchCornerRadius(rest);
  }

  if (key === "outline") {
    if (rest.length === 0) return { outline: "2px solid currentColor" };
    if (value === "none")  return { outline: "none", outlineOffset: "0px" };
    if (/^\d+$/.test(value)) return { outlineWidth: `${value}px` };
    return null;
  }

  // chai-ring / chai-ring-4 → focus ring via box-shadow
  if (key === "ring") {
    const w = rest.length === 0 ? 3 : parseInt(value, 10);
    return !isNaN(w) ? { boxShadow: `0 0 0 ${w}px rgba(59,130,246,0.5)` } : null;
  }

  return null;
}

// handles chai-rounded-t-lg, chai-rounded-tl-xl, etc.
function matchCornerRadius(rest) {
  const corners = {
    t:  ["borderTopLeftRadius", "borderTopRightRadius"],
    b:  ["borderBottomLeftRadius", "borderBottomRightRadius"],
    l:  ["borderTopLeftRadius", "borderBottomLeftRadius"],
    r:  ["borderTopRightRadius", "borderBottomRightRadius"],
    tl: ["borderTopLeftRadius"],
    tr: ["borderTopRightRadius"],
    bl: ["borderBottomLeftRadius"],
    br: ["borderBottomRightRadius"],
  };
  const dir = rest[0];
  const sizeKey = rest.slice(1).join("-") || "";
  const radius = RADII[sizeKey];
  if (!corners[dir] || radius === undefined) return null;

  const styles = {};
  corners[dir].forEach(prop => (styles[prop] = radius));
  return styles;
}
