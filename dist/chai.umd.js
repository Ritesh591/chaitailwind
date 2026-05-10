// chai.umd.js — self-contained bundle, no imports needed
// just drop this into any HTML page with <script src="dist/chai.umd.js">
// exposes window.ChaiTailwind with: run, apply, resolve, init
(function (global) {
  "use strict";

  // --- spacing (padding / margin) ---
  // scale: 1 unit = 4px
  const SCALE = 4;

  function toSpacingValue(token) {
    if (token === "auto") return "auto";
    const n = parseFloat(token);
    return isNaN(n) ? null : `${n * SCALE}px`;
  }

  function parseSpacing(parts) {
    if (parts.length < 3) return null;
    const [, key, ...rest] = parts;
    const value = toSpacingValue(rest.join("-"));
    if (value === null) return null;
    const map = {
      p:  { padding: value },
      px: { paddingLeft: value, paddingRight: value },
      py: { paddingTop: value, paddingBottom: value },
      pt: { paddingTop: value },    pb: { paddingBottom: value },
      pl: { paddingLeft: value },   pr: { paddingRight: value },
      m:  { margin: value },
      mx: { marginLeft: value, marginRight: value },
      my: { marginTop: value, marginBottom: value },
      mt: { marginTop: value },     mb: { marginBottom: value },
      ml: { marginLeft: value },    mr: { marginRight: value },
    };
    return map[key] || null;
  }

  // --- color palette ---
  const PALETTE = {
    white: "#ffffff", black: "#000000", transparent: "transparent",
    "gray-50": "#f9fafb",  "gray-100": "#f3f4f6", "gray-200": "#e5e7eb",
    "gray-300": "#d1d5db", "gray-400": "#9ca3af", "gray-500": "#6b7280",
    "gray-600": "#4b5563", "gray-700": "#374151", "gray-800": "#1f2937", "gray-900": "#111827",
    red: "#ef4444",   "red-100": "#fee2e2",   "red-500": "#ef4444",   "red-700": "#b91c1c",
    orange: "#f97316","orange-500": "#f97316","orange-700": "#c2410c",
    yellow: "#eab308","yellow-100": "#fef9c3","yellow-500": "#eab308","yellow-700": "#a16207",
    green: "#22c55e", "green-100": "#dcfce7", "green-500": "#22c55e", "green-700": "#15803d",
    teal: "#14b8a6",  "teal-500": "#14b8a6",  "teal-700": "#0f766e",
    cyan: "#06b6d4",  "cyan-500": "#06b6d4",  "cyan-700": "#0e7490",
    blue: "#3b82f6",  "blue-100": "#dbeafe",  "blue-500": "#3b82f6",  "blue-700": "#1d4ed8", "blue-900": "#1e3a8a",
    indigo: "#6366f1","indigo-500": "#6366f1","indigo-700": "#4338ca",
    purple: "#a855f7","purple-100": "#f3e8ff","purple-500": "#a855f7","purple-700": "#7e22ce",
    pink: "#ec4899",  "pink-100": "#fce7f3",  "pink-500": "#ec4899",  "pink-700": "#be185d",
    amber: "#f59e0b", "amber-500": "#f59e0b", "amber-700": "#b45309",
    lime: "#84cc16",  "lime-500": "#84cc16",  "lime-700": "#4d7c0f",
    slate: "#64748b", "slate-100": "#f1f5f9", "slate-500": "#64748b", "slate-800": "#1e293b", "slate-900": "#0f172a",
  };

  function resolveColor(token) {
    if (PALETTE[token]) return PALETTE[token];
    // allow raw hex / rgb / hsl values too
    if (token.startsWith("#") || token.startsWith("rgb") || token.startsWith("hsl")) return token;
    return null;
  }

  function parseColors(parts) {
    if (parts.length < 3) return null;
    const [, key, ...rest] = parts;
    const color = resolveColor(rest.join("-"));
    if (!color) return null;
    if (key === "bg")   return { backgroundColor: color };
    if (key === "text") return { color };
    return null;
  }

  // --- typography ---
  const FONT_SIZES = {
    xs: "0.75rem", sm: "0.875rem", base: "1rem", lg: "1.125rem",
    xl: "1.25rem", "2xl": "1.5rem", "3xl": "1.875rem", "4xl": "2.25rem",
    "5xl": "3rem", "6xl": "3.75rem",
  };
  const FONT_WEIGHTS = {
    thin: "100", extralight: "200", light: "300", normal: "400",
    medium: "500", semibold: "600", bold: "700", extrabold: "800", black: "900",
  };
  const LINE_HEIGHTS  = { none: "1", tight: "1.25", snug: "1.375", normal: "1.5", relaxed: "1.625", loose: "2" };
  const LETTER_SPACING = { tighter: "-0.05em", tight: "-0.025em", normal: "0em", wide: "0.025em", wider: "0.05em", widest: "0.1em" };

  function parseTypography(parts) {
    if (parts.length < 2) return null;
    const [, key, ...rest] = parts;
    const value = rest.join("-");

    if (key === "text") {
      if (FONT_SIZES[value]) return { fontSize: FONT_SIZES[value] };
      if (["left","center","right","justify","start","end"].includes(value)) return { textAlign: value };
      if (value === "underline")    return { textDecoration: "underline" };
      if (value === "line-through") return { textDecoration: "line-through" };
      if (value === "no-underline") return { textDecoration: "none" };
      if (value === "uppercase")    return { textTransform: "uppercase" };
      if (value === "lowercase")    return { textTransform: "lowercase" };
      if (value === "capitalize")   return { textTransform: "capitalize" };
      if (value === "truncate")     return { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };
    }
    if (key === "font") {
      if (FONT_WEIGHTS[value]) return { fontWeight: FONT_WEIGHTS[value] };
      if (value === "italic")     return { fontStyle: "italic" };
      if (value === "not-italic") return { fontStyle: "normal" };
      if (value === "sans")  return { fontFamily: "ui-sans-serif, system-ui, sans-serif" };
      if (value === "serif") return { fontFamily: "ui-serif, Georgia, serif" };
      if (value === "mono")  return { fontFamily: "ui-monospace, SFMono-Regular, monospace" };
    }
    if (key === "italic" && rest.length === 0) return { fontStyle: "italic" };
    if (key === "leading"   && LINE_HEIGHTS[value])   return { lineHeight: LINE_HEIGHTS[value] };
    if (key === "tracking"  && LETTER_SPACING[value]) return { letterSpacing: LETTER_SPACING[value] };
    if (key === "whitespace") return { whiteSpace: value };
    return null;
  }

  // --- borders ---
  const RADII = {
    none: "0px", sm: "0.125rem", "": "0.25rem", md: "0.375rem",
    lg: "0.5rem", xl: "0.75rem", "2xl": "1rem", "3xl": "1.5rem", full: "9999px",
  };

  function parseBorders(parts) {
    if (parts.length < 2) return null;
    const [, key, ...rest] = parts;
    const value = rest.join("-");

    if (key === "border") {
      if (rest.length === 0)       return { borderWidth: "1px", borderStyle: "solid" };
      if (/^\d+$/.test(value))     return { borderWidth: `${value}px`, borderStyle: "solid" };
      if (["solid","dashed","dotted","double","none"].includes(value)) return { borderStyle: value };
      return { _borderColor: value }; // resolved by engine
    }
    if (key === "rounded") {
      const rk = rest.length === 0 ? "" : value;
      if (RADII[rk] !== undefined) return { borderRadius: RADII[rk] };
    }
    if (key === "outline") {
      if (rest.length === 0) return { outline: "2px solid currentColor" };
      if (value === "none")  return { outline: "none" };
    }
    if (key === "ring") {
      const w = rest.length === 0 ? 3 : parseInt(value, 10);
      return !isNaN(w) ? { boxShadow: `0 0 0 ${w}px rgba(59,130,246,0.5)` } : null;
    }
    return null;
  }

  // --- layout ---
  const SIZE_KW = {
    auto: "auto", full: "100%", screen: "100vw",
    min: "min-content", max: "max-content", fit: "fit-content",
    "1/2": "50%", "1/3": "33.333%", "2/3": "66.667%", "1/4": "25%", "3/4": "75%",
  };
  const SIZE_KW_H  = Object.assign({}, SIZE_KW, { screen: "100vh" });
  const MAX_WIDTHS = {
    none: "none", xs: "20rem", sm: "24rem", md: "28rem", lg: "32rem",
    xl: "36rem", "2xl": "42rem", "3xl": "48rem", "4xl": "56rem",
    "5xl": "64rem", "6xl": "72rem", "7xl": "80rem", full: "100%", prose: "65ch",
  };

  function resolveSize(val, kw) {
    kw = kw || SIZE_KW;
    if (kw[val]) return kw[val];
    var n = parseFloat(val);
    return isNaN(n) ? null : (n * 4) + "px";
  }

  function parseLayout(parts) {
    if (parts.length < 2) return null;
    var key   = parts[1];
    var rest  = parts.slice(2);
    var value = rest.join("-");

    var displayMap = {
      block: "block", inline: "inline", flex: "flex", grid: "grid", hidden: "none",
      "inline-block": "inline-block", "inline-flex": "inline-flex",
      "inline-grid": "inline-grid", "flow-root": "flow-root", contents: "contents",
    };
    if (displayMap[key] && rest.length === 0) return { display: displayMap[key] };
    if (["relative","absolute","fixed","sticky","static"].includes(key) && rest.length === 0)
      return { position: key };

    // inset
    var sides = { top: "top", bottom: "bottom", left: "left", right: "right" };
    if (sides[key]) { var sv = resolveSize(value); return sv ? { [sides[key]]: sv } : null; }

    // flex
    if (key === "flex") {
      var fm = {
        row: { flexDirection: "row" }, col: { flexDirection: "column" },
        "row-reverse": { flexDirection: "row-reverse" }, "col-reverse": { flexDirection: "column-reverse" },
        wrap: { flexWrap: "wrap" }, nowrap: { flexWrap: "nowrap" },
        "1": { flex: "1 1 0%" }, auto: { flex: "1 1 auto" }, none: { flex: "none" },
        grow: { flexGrow: "1" }, shrink: { flexShrink: "1" },
      };
      return fm[value] || null;
    }

    // align / justify
    if (key === "items") {
      var im = { center:"center", start:"flex-start", end:"flex-end", baseline:"baseline", stretch:"stretch" };
      return im[value] ? { alignItems: im[value] } : null;
    }
    if (key === "justify") {
      var jm = { center:"center", start:"flex-start", end:"flex-end", between:"space-between", around:"space-around", evenly:"space-evenly" };
      return jm[value] ? { justifyContent: jm[value] } : null;
    }
    if (key === "self") {
      var sm2 = { auto:"auto", start:"flex-start", end:"flex-end", center:"center", stretch:"stretch" };
      return sm2[value] ? { alignSelf: sm2[value] } : null;
    }

    // grid
    if (key === "grid") {
      if (rest[0] === "cols") { var n = parseInt(rest[1], 10); return isNaN(n) ? null : { gridTemplateColumns: "repeat("+n+",minmax(0,1fr))" }; }
      if (rest[0] === "rows") { var n2 = parseInt(rest[1], 10); return isNaN(n2) ? null : { gridTemplateRows: "repeat("+n2+",minmax(0,1fr))" }; }
      return null;
    }
    if (key === "col" && rest[0] === "span") {
      var cn = parseInt(rest[1], 10);
      return isNaN(cn) ? null : { gridColumn: "span "+cn+" / span "+cn };
    }

    // gap
    if (key === "gap") {
      if (rest[0] === "x") { var gv = resolveSize(rest.slice(1).join("-")); return gv ? { columnGap: gv } : null; }
      if (rest[0] === "y") { var gv2 = resolveSize(rest.slice(1).join("-")); return gv2 ? { rowGap: gv2 } : null; }
      var gv3 = resolveSize(value); return gv3 ? { gap: gv3 } : null;
    }

    // sizing
    if (key === "w")     { var v = resolveSize(value, SIZE_KW);   return v ? { width: v }     : null; }
    if (key === "h")     { var v2 = resolveSize(value, SIZE_KW_H); return v2 ? { height: v2 }  : null; }
    if (key === "min-w") { var v3 = resolveSize(value, SIZE_KW);  return v3 ? { minWidth: v3 } : null; }
    if (key === "min-h") { var v4 = resolveSize(value, SIZE_KW_H);return v4 ? { minHeight: v4}: null; }
    if (key === "max-w") { return MAX_WIDTHS[value] ? { maxWidth: MAX_WIDTHS[value] } : (resolveSize(value) ? { maxWidth: resolveSize(value) } : null); }
    if (key === "max-h") { var v5 = resolveSize(value, SIZE_KW_H);return v5 ? { maxHeight: v5}: null; }

    // overflow
    if (key === "overflow") {
      var ok = ["auto","hidden","visible","scroll","clip"];
      if (rest.length === 1 && ok.includes(value)) return { overflow: value };
      if (rest[0] === "x" && ok.includes(rest[1])) return { overflowX: rest[1] };
      if (rest[0] === "y" && ok.includes(rest[1])) return { overflowY: rest[1] };
      return null;
    }

    // z-index
    if (key === "z") {
      var zm = { auto:"auto","0":"0","10":"10","20":"20","30":"30","40":"40","50":"50" };
      return zm[value] !== undefined ? { zIndex: zm[value] } : null;
    }

    if (key === "visible")   return { visibility: "visible" };
    if (key === "invisible") return { visibility: "hidden" };

    if (key === "aspect") {
      if (value === "auto")   return { aspectRatio: "auto" };
      if (value === "square") return { aspectRatio: "1 / 1" };
      if (value === "video")  return { aspectRatio: "16 / 9" };
    }

    return null;
  }

  // --- effects ---
  var SHADOWS = {
    sm:    "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    "":    "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    md:    "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg:    "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl:    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
    none:  "none",
  };
  var TRANSITIONS = {
    "":        "color 150ms ease, background-color 150ms ease, border-color 150ms ease, opacity 150ms ease, box-shadow 150ms ease, transform 150ms ease",
    none:      "none",
    all:       "all 150ms ease",
    colors:    "color 150ms ease, background-color 150ms ease, border-color 150ms ease",
    opacity:   "opacity 150ms ease",
    shadow:    "box-shadow 150ms ease",
    transform: "transform 150ms ease",
  };
  var DURATIONS = { "75":"75ms","100":"100ms","150":"150ms","200":"200ms","300":"300ms","500":"500ms","700":"700ms","1000":"1000ms" };
  var BLURS     = { "":"8px", sm:"4px", md:"12px", lg:"16px", xl:"24px", "2xl":"40px", none:"0" };

  function parseEffects(parts) {
    if (parts.length < 2) return null;
    var key   = parts[1];
    var rest  = parts.slice(2);
    var value = rest.join("-");

    if (key === "opacity") {
      var n = parseFloat(value);
      return (!isNaN(n) && n >= 0 && n <= 100) ? { opacity: String(n / 100) } : null;
    }
    if (key === "shadow") {
      var sk = rest.length === 0 ? "" : value;
      return SHADOWS[sk] !== undefined ? { boxShadow: SHADOWS[sk] } : null;
    }
    if (key === "cursor")     return { cursor: value };
    if (key === "transition") {
      var tk = rest.length === 0 ? "" : value;
      return TRANSITIONS[tk] !== undefined ? { transition: TRANSITIONS[tk] } : null;
    }
    if (key === "duration")   return DURATIONS[value] ? { transitionDuration: DURATIONS[value] } : null;
    if (key === "scale") {
      var sn = parseFloat(value);
      return !isNaN(sn) ? { transform: "scale(" + sn / 100 + ")" } : null;
    }
    if (key === "rotate") {
      var rn = parseFloat(value);
      return !isNaN(rn) ? { transform: "rotate(" + rn + "deg)" } : null;
    }
    if (key === "translate") {
      var axis = rest[0];
      var amt  = parseFloat(rest.slice(1).join("-")) * 4;
      if (axis === "x" && !isNaN(amt)) return { transform: "translateX(" + amt + "px)" };
      if (axis === "y" && !isNaN(amt)) return { transform: "translateY(" + amt + "px)" };
      return null;
    }
    if (key === "blur") {
      var bk = rest.length === 0 ? "" : value;
      return BLURS[bk] !== undefined ? { filter: "blur(" + BLURS[bk] + ")" } : null;
    }
    if (key === "grayscale") {
      if (rest.length === 0) return { filter: "grayscale(100%)" };
      if (value === "0")     return { filter: "grayscale(0)" };
      return null;
    }
    if (key === "select") {
      return ["none","text","all","auto"].includes(value) ? { userSelect: value } : null;
    }
    return null;
  }

  // --- engine core ---
  var PARSERS = [parseSpacing, parseColors, parseTypography, parseBorders, parseLayout, parseEffects];

  function parseClass(className) {
    var parts = className.split("-");
    if (parts[0] !== "chai" || parts.length < 2) return {};

    for (var i = 0; i < PARSERS.length; i++) {
      var result = PARSERS[i](parts);
      if (!result) continue;

      // border color is resolved here so palette stays centralised
      if (result._borderColor) {
        var color = PALETTE[result._borderColor] || result._borderColor;
        return { borderColor: color };
      }

      return result;
    }
    return {};
  }

  function processElement(el) {
    var chaiClasses = Array.from(el.classList).filter(function(c) { return c.startsWith("chai-"); });
    if (!chaiClasses.length) return;

    var styles = {};
    chaiClasses.forEach(function(cls) { Object.assign(styles, parseClass(cls)); });

    Object.entries(styles).forEach(function(entry) { el.style[entry[0]] = entry[1]; });

    // clean up — remove the original chai-* classes after processing
    chaiClasses.forEach(function(cls) { el.classList.remove(cls); });
    if (el.classList.length === 0) el.removeAttribute("class");
  }

  function run(root) {
    root = root || document;
    Array.from(root.querySelectorAll("[class]"))
      .filter(function(el) { return Array.from(el.classList).some(function(c) { return c.startsWith("chai-"); }); })
      .forEach(processElement);
  }

  function watchDOM(root) {
    if (typeof MutationObserver === "undefined") return;
    new MutationObserver(function(mutations) {
      mutations.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          if (Array.from(node.classList || []).some(function(c) { return c.startsWith("chai-"); }))
            processElement(node);
          // also handle chai-* classes on any children of the new node
          (node.querySelectorAll || function() { return []; }).call(node, "[class]")
            .forEach(function(child) {
              if (Array.from(child.classList).some(function(c) { return c.startsWith("chai-"); }))
                processElement(child);
            });
        });
      });
    }).observe(root, { childList: true, subtree: true });
  }

  function init(opts) {
    opts = opts || {};
    run(opts.root || document);
    if (opts.observe !== false) watchDOM(opts.root || document.body);
  }

  // auto-boot
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { init(); });
  } else {
    init();
  }

  // expose public API
  global.ChaiTailwind = {
    run:     run,
    apply:   processElement,
    resolve: parseClass,
    init:    init,
  };

}(typeof window !== "undefined" ? window : this));
