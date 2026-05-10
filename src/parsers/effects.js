// effects.js — opacity, shadow, cursor, transition, transforms, blur, etc.

const SHADOWS = {
  sm:    "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  "":    "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md:    "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg:    "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl:    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
  none:  "none",
};

// transition presets — covers common use cases without going overboard
const TRANSITIONS = {
  "":        "color 150ms ease, background-color 150ms ease, border-color 150ms ease, opacity 150ms ease, box-shadow 150ms ease, transform 150ms ease",
  none:      "none",
  all:       "all 150ms ease",
  colors:    "color 150ms ease, background-color 150ms ease, border-color 150ms ease",
  opacity:   "opacity 150ms ease",
  shadow:    "box-shadow 150ms ease",
  transform: "transform 150ms ease",
};

const DURATIONS = {
  "75": "75ms", "100": "100ms", "150": "150ms",
  "200": "200ms", "300": "300ms", "500": "500ms",
  "700": "700ms", "1000": "1000ms",
};

const EASINGS = {
  linear: "linear",
  in:     "cubic-bezier(0.4, 0, 1, 1)",
  out:    "cubic-bezier(0, 0, 0.2, 1)",
  "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
};

const BLURS = {
  "": "8px", sm: "4px", md: "12px", lg: "16px",
  xl: "24px", "2xl": "40px", "3xl": "64px", none: "0",
};

export function parseEffects(parts) {
  if (parts.length < 2) return null;

  const [, key, ...rest] = parts;
  const value = rest.join("-");

  // opacity: 0–100 mapped to 0.0–1.0
  if (key === "opacity") {
    const n = parseFloat(value);
    return (!isNaN(n) && n >= 0 && n <= 100) ? { opacity: String(n / 100) } : null;
  }

  // box shadow
  if (key === "shadow") {
    const sk = rest.length === 0 ? "" : value;
    return SHADOWS[sk] !== undefined ? { boxShadow: SHADOWS[sk] } : null;
  }

  // cursor — just pass through, browser handles unknown values gracefully
  if (key === "cursor") return { cursor: value };

  // transition shorthand or named preset
  if (key === "transition") {
    const tk = rest.length === 0 ? "" : value;
    return TRANSITIONS[tk] !== undefined ? { transition: TRANSITIONS[tk] } : null;
  }

  if (key === "duration") return DURATIONS[value] ? { transitionDuration: DURATIONS[value] } : null;
  if (key === "ease")     return EASINGS[value]   ? { transitionTimingFunction: EASINGS[value] } : null;
  if (key === "delay")    return DURATIONS[value] ? { transitionDelay: DURATIONS[value] } : null;

  // transforms — scale is 0–200 range (100 = normal size)
  if (key === "scale") {
    const n = parseFloat(value);
    return !isNaN(n) ? { transform: `scale(${n / 100})` } : null;
  }
  if (key === "rotate") {
    const n = parseFloat(value);
    return !isNaN(n) ? { transform: `rotate(${n}deg)` } : null;
  }
  if (key === "translate") {
    const axis = rest[0];
    const amount = parseFloat(rest.slice(1).join("-")) * 4;
    if (axis === "x" && !isNaN(amount)) return { transform: `translateX(${amount}px)` };
    if (axis === "y" && !isNaN(amount)) return { transform: `translateY(${amount}px)` };
    return null;
  }
  if (key === "skew") {
    const axis = rest[0];
    const deg = parseFloat(rest.slice(1).join("-"));
    if (axis === "x" && !isNaN(deg)) return { transform: `skewX(${deg}deg)` };
    if (axis === "y" && !isNaN(deg)) return { transform: `skewY(${deg}deg)` };
    return null;
  }

  // filter utilities
  if (key === "blur") {
    const bk = rest.length === 0 ? "" : value;
    return BLURS[bk] !== undefined ? { filter: `blur(${BLURS[bk]})` } : null;
  }
  if (key === "brightness") {
    const n = parseFloat(value);
    return !isNaN(n) ? { filter: `brightness(${n / 100})` } : null;
  }
  if (key === "grayscale") {
    if (rest.length === 0) return { filter: "grayscale(100%)" };
    if (value === "0")     return { filter: "grayscale(0)" };
    return null;
  }

  // backdrop blur — chai-backdrop-blur-md
  if (key === "backdrop" && rest[0] === "blur") {
    const bk = rest.slice(1).join("-") || "";
    return BLURS[bk] !== undefined ? { backdropFilter: `blur(${BLURS[bk]})` } : null;
  }

  // misc
  if (key === "select") {
    return ["none", "text", "all", "auto"].includes(value) ? { userSelect: value } : null;
  }
  if (key === "resize") {
    if (rest.length === 0) return { resize: "both" };
    if (value === "none")  return { resize: "none" };
    if (value === "x")     return { resize: "horizontal" };
    if (value === "y")     return { resize: "vertical" };
    return null;
  }
  if (key === "appearance" && value === "none")
    return { appearance: "none", WebkitAppearance: "none" };

  return null;
}
