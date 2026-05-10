// chai.js — the main engine
// scans the DOM for chai-* classes, runs them through parsers, applies inline styles
// works as an ES module (src/chai.js) or as a UMD drop-in (dist/chai.umd.js)

import { parseSpacing }    from "./parsers/spacing.js";
import { parseColors, PALETTE } from "./parsers/colors.js";
import { parseTypography } from "./parsers/typography.js";
import { parseBorders }    from "./parsers/borders.js";
import { parseLayout }     from "./parsers/layout.js";
import { parseEffects }    from "./parsers/effects.js";
import {
  collectChaiElements,
  getChaiClasses,
  splitClass,
  applyStyles,
  removeChaiClasses,
  observeDOM,
} from "./utils/dom.js";

// parsers run in order — first match wins
const PARSERS = [
  parseSpacing,
  parseColors,
  parseTypography,
  parseBorders,
  parseLayout,
  parseEffects,
];

// turn a single class name into a style object
// returns {} if nothing matched (unknown utility)
function parseClass(className) {
  const parts = splitClass(className); // e.g. ["chai", "bg", "blue", "500"]
  if (parts[0] !== "chai" || parts.length < 2) return {};

  for (const parser of PARSERS) {
    const result = parser(parts);
    if (!result) continue;

    // borders parser returns a special flag for color tokens
    // we resolve it here so the palette stays in one place
    if (result._borderColor) {
      const color = PALETTE[result._borderColor] || result._borderColor;
      return { borderColor: color };
    }

    return result;
  }

  return {}; // silently skip unknown classes
}

// process one element: collect chai-* classes → parse → apply → clean up
function processElement(el) {
  const chaiClasses = getChaiClasses(el);
  if (!chaiClasses.length) return;

  // merge all style objects from every class on this element
  const styles = chaiClasses.reduce((acc, cls) => {
    return Object.assign(acc, parseClass(cls));
  }, {});

  applyStyles(el, styles);
  removeChaiClasses(el, chaiClasses);
}

// --- public API ---

// scan the whole document (or a sub-tree) for chai-* elements
export function run(root = document) {
  collectChaiElements(root).forEach(processElement);
}

// manually apply styles to a single element — handy for dynamic content
export function apply(el) {
  processElement(el);
}

// returns the style object for a class name without touching the DOM
// useful for debugging: ChaiTailwind.resolve("chai-p-4") → { padding: "16px" }
export function resolve(className) {
  return parseClass(className);
}

// main init: run once then watch for new nodes
export function init({ observe = true, root = document } = {}) {
  run(root);

  if (observe && typeof MutationObserver !== "undefined") {
    const target = root === document ? document.body : root;
    observeDOM(processElement, target);
  }
}

// auto-boot when the DOM is ready
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init());
  } else {
    init(); // script loaded after DOM was already parsed (defer / module)
  }
}

// expose on window so it's accessible without a bundler too
if (typeof window !== "undefined") {
  window.ChaiTailwind = { run, apply, resolve, init };
}
