// typography.js — font size, weight, alignment, decoration, line height, etc.

const FONT_SIZES = {
  xs: "0.75rem", sm: "0.875rem", base: "1rem", lg: "1.125rem",
  xl: "1.25rem", "2xl": "1.5rem", "3xl": "1.875rem", "4xl": "2.25rem",
  "5xl": "3rem", "6xl": "3.75rem", "7xl": "4.5rem", "8xl": "6rem", "9xl": "8rem",
};

const FONT_WEIGHTS = {
  thin: "100", extralight: "200", light: "300", normal: "400",
  medium: "500", semibold: "600", bold: "700", extrabold: "800", black: "900",
};

const LINE_HEIGHTS = {
  none: "1", tight: "1.25", snug: "1.375",
  normal: "1.5", relaxed: "1.625", loose: "2",
};

const LETTER_SPACINGS = {
  tighter: "-0.05em", tight: "-0.025em", normal: "0em",
  wide: "0.025em", wider: "0.05em", widest: "0.1em",
};

export function parseTypography(parts) {
  if (parts.length < 2) return null;

  const [, key, ...rest] = parts;
  const value = rest.join("-");

  if (key === "text") {
    // font size
    if (FONT_SIZES[value]) return { fontSize: FONT_SIZES[value] };

    // alignment
    if (["left", "center", "right", "justify", "start", "end"].includes(value))
      return { textAlign: value };

    // decoration
    if (value === "underline")    return { textDecoration: "underline" };
    if (value === "overline")     return { textDecoration: "overline" };
    if (value === "line-through") return { textDecoration: "line-through" };
    if (value === "no-underline") return { textDecoration: "none" };

    // transform
    if (value === "uppercase")   return { textTransform: "uppercase" };
    if (value === "lowercase")   return { textTransform: "lowercase" };
    if (value === "capitalize")  return { textTransform: "capitalize" };
    if (value === "normal-case") return { textTransform: "none" };

    // truncate is just three props together
    if (value === "truncate")
      return { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };

    return null;
  }

  if (key === "font") {
    if (FONT_WEIGHTS[value]) return { fontWeight: FONT_WEIGHTS[value] };
    if (value === "italic")     return { fontStyle: "italic" };
    if (value === "not-italic") return { fontStyle: "normal" };
    // generic font stacks
    if (value === "sans")  return { fontFamily: "ui-sans-serif, system-ui, sans-serif" };
    if (value === "serif") return { fontFamily: "ui-serif, Georgia, serif" };
    if (value === "mono")  return { fontFamily: "ui-monospace, SFMono-Regular, monospace" };
    return null;
  }

  // standalone chai-italic
  if (key === "italic" && rest.length === 0) return { fontStyle: "italic" };

  // line-height: chai-leading-relaxed
  if (key === "leading") {
    if (LINE_HEIGHTS[value]) return { lineHeight: LINE_HEIGHTS[value] };
    const n = parseFloat(value);
    if (!isNaN(n)) return { lineHeight: String(n) };
    return null;
  }

  // letter-spacing: chai-tracking-wide
  if (key === "tracking") {
    return LETTER_SPACINGS[value] ? { letterSpacing: LETTER_SPACINGS[value] } : null;
  }

  // white-space: chai-whitespace-nowrap
  if (key === "whitespace") return { whiteSpace: value };

  // word break: chai-break-words
  if (key === "break") {
    if (value === "normal") return { wordBreak: "normal", overflowWrap: "normal" };
    if (value === "words")  return { overflowWrap: "break-word" };
    if (value === "all")    return { wordBreak: "break-all" };
    return null;
  }

  return null;
}
