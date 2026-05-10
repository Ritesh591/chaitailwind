# ☕ ChaiTailwind

**A lightweight utility-first CSS engine powered by JavaScript.**

Write `chai-*` class names in your HTML — the engine scans the DOM, parses the classes, and applies inline styles automatically. No build step, no configuration, no external dependencies.

---

## 🚀 Quick Start

### Option A — UMD Bundle (zero setup)

```html
<script src="dist/chai.umd.js"></script>

<div class="chai-flex chai-p-6 chai-bg-indigo chai-rounded-xl chai-shadow-lg">
  <h1 class="chai-text-2xl chai-font-bold chai-text-white">Hello, ChaiTailwind!</h1>
</div>
```

### Option B — ES Module

```html
<script type="module" src="src/chai.js"></script>
```

### Option C — JavaScript API

```js
import { init, apply, resolve } from './src/chai.js';

// Run over the whole document
init();

// Process a single dynamically created element
const el = document.createElement('div');
el.className = 'chai-p-4 chai-bg-blue-500 chai-rounded-lg';
document.body.appendChild(el);
apply(el); // styles applied immediately

// Inspect what a class resolves to (no DOM touch)
console.log(resolve('chai-p-4'));  // { padding: '16px' }
```

---

## 📁 Project Structure

```
chaitailwind/
├── dist/
│   └── chai.umd.js          # Self-contained UMD bundle (no imports)
├── src/
│   ├── chai.js              # Main engine — wires parsers + public API
│   ├── parsers/
│   │   ├── spacing.js       # padding, margin
│   │   ├── colors.js        # background-color, text color + palette
│   │   ├── typography.js    # font-size, weight, align, decoration …
│   │   ├── borders.js       # border, border-radius, ring, outline
│   │   ├── layout.js        # display, flex, grid, sizing, overflow …
│   │   └── effects.js       # opacity, shadow, cursor, transition …
│   └── utils/
│       └── dom.js           # DOM helpers + MutationObserver watcher
├── examples/
│   └── example.html         # Annotated usage example
├── index.html               # Interactive demo page
├── package.json
└── README.md
```

---

## 🛠 Supported Utilities

### Spacing
| Class | CSS |
|-------|-----|
| `chai-p-{n}` | `padding: {n×4}px` |
| `chai-px-{n}` | `padding-left/right: {n×4}px` |
| `chai-py-{n}` | `padding-top/bottom: {n×4}px` |
| `chai-pt/pb/pl/pr-{n}` | individual padding sides |
| `chai-m-{n}` | `margin: {n×4}px` |
| `chai-mx/my/mt/mb/ml/mr-{n}` | margin variants |
| `chai-mx-auto` | `margin-left/right: auto` |

> Scale: 1 unit = 4px (e.g. `chai-p-4` → `padding: 16px`)

---

### Colors
| Class | CSS |
|-------|-----|
| `chai-bg-{color}` | `background-color: …` |
| `chai-text-{color}` | `color: …` |
| `chai-border-{color}` | `border-color: …` |

**Built-in palette tokens:** `red`, `orange`, `yellow`, `green`, `teal`, `cyan`, `blue`, `indigo`, `purple`, `pink`, `amber`, `lime`, `slate`, `gray`, `white`, `black`, `transparent`

Shade variants: `blue-500`, `red-700`, `gray-100` … (50–900 where defined)

Pass any raw CSS color too: `chai-bg-#3b82f6`, `chai-text-rgb(99,102,241)`

---

### Typography
| Class | CSS |
|-------|-----|
| `chai-text-{xs\|sm\|base\|lg\|xl\|2xl…9xl}` | `font-size` |
| `chai-font-{thin\|light\|normal\|medium\|semibold\|bold\|extrabold\|black}` | `font-weight` |
| `chai-font-{sans\|serif\|mono}` | `font-family` |
| `chai-italic` / `chai-font-not-italic` | `font-style` |
| `chai-text-{left\|center\|right\|justify}` | `text-align` |
| `chai-text-{underline\|line-through\|no-underline}` | `text-decoration` |
| `chai-text-{uppercase\|lowercase\|capitalize}` | `text-transform` |
| `chai-text-truncate` | ellipsis overflow |
| `chai-leading-{none\|tight\|snug\|normal\|relaxed\|loose}` | `line-height` |
| `chai-tracking-{tighter\|tight\|normal\|wide\|wider\|widest}` | `letter-spacing` |
| `chai-whitespace-{nowrap\|pre\|pre-line…}` | `white-space` |

---

### Borders & Radius
| Class | CSS |
|-------|-----|
| `chai-border` | `border: 1px solid` |
| `chai-border-{n}` | `border-width: {n}px` |
| `chai-border-{color}` | `border-color` |
| `chai-border-{solid\|dashed\|dotted\|double\|none}` | `border-style` |
| `chai-rounded` | `border-radius: 0.25rem` |
| `chai-rounded-{sm\|md\|lg\|xl\|2xl\|3xl\|full\|none}` | `border-radius` |
| `chai-rounded-{t\|b\|l\|r\|tl\|tr\|bl\|br}-{size}` | directional radius |
| `chai-ring-{n}` | `box-shadow: 0 0 0 {n}px …` |
| `chai-outline-none` | `outline: none` |

---

### Layout
| Class | CSS |
|-------|-----|
| `chai-flex` / `chai-grid` / `chai-block` / `chai-hidden` | `display` |
| `chai-flex-{row\|col\|row-reverse\|col-reverse}` | `flex-direction` |
| `chai-flex-{wrap\|nowrap}` | `flex-wrap` |
| `chai-flex-{1\|auto\|none}` / `chai-flex-grow` / `chai-flex-shrink` | flex sizing |
| `chai-items-{center\|start\|end\|baseline\|stretch}` | `align-items` |
| `chai-justify-{center\|start\|end\|between\|around\|evenly}` | `justify-content` |
| `chai-self-{auto\|start\|end\|center\|stretch}` | `align-self` |
| `chai-gap-{n}` / `chai-gap-x-{n}` / `chai-gap-y-{n}` | gap utilities |
| `chai-grid-cols-{n}` / `chai-grid-rows-{n}` | grid template |
| `chai-col-span-{n}` | `grid-column` span |
| `chai-w-{n\|full\|screen\|auto\|1/2…}` | `width` |
| `chai-h-{n\|full\|screen\|auto}` | `height` |
| `chai-min-w/min-h/max-w/max-h-{…}` | min/max sizing |
| `chai-relative` / `chai-absolute` / `chai-fixed` / `chai-sticky` | `position` |
| `chai-top/bottom/left/right-{n}` | inset |
| `chai-z-{0\|10\|20\|30\|40\|50\|auto}` | `z-index` |
| `chai-overflow-{hidden\|auto\|scroll\|visible}` | overflow |
| `chai-aspect-{auto\|square\|video}` | `aspect-ratio` |
| `chai-visible` / `chai-invisible` | `visibility` |

---

### Effects
| Class | CSS |
|-------|-----|
| `chai-opacity-{0…100}` | `opacity` |
| `chai-shadow-{sm\|md\|lg\|xl\|2xl\|inner\|none}` | `box-shadow` |
| `chai-cursor-{pointer\|default\|not-allowed\|…}` | `cursor` |
| `chai-transition` / `chai-transition-{all\|colors\|opacity\|shadow\|transform\|none}` | `transition` |
| `chai-duration-{75\|100\|150\|200\|300\|500\|700\|1000}` | `transition-duration` |
| `chai-ease-{linear\|in\|out\|in-out}` | `transition-timing-function` |
| `chai-scale-{n}` | `transform: scale(n/100)` |
| `chai-rotate-{deg}` | `transform: rotate(deg)` |
| `chai-translate-x-{n}` / `chai-translate-y-{n}` | `transform: translate` |
| `chai-blur-{sm\|md\|lg\|xl\|none}` | `filter: blur(…)` |
| `chai-grayscale` / `chai-grayscale-0` | `filter: grayscale` |
| `chai-backdrop-blur-{size}` | `backdrop-filter: blur` |
| `chai-select-{none\|text\|all\|auto}` | `user-select` |

---

## ⚙️ Public API

```js
// Auto-runs on DOMContentLoaded + watches for mutations
ChaiTailwind.init({ observe: true });

// Re-scan the document (or a sub-tree)
ChaiTailwind.run(document);

// Apply to one element
ChaiTailwind.apply(el);

// Debug: resolve a class without touching the DOM
ChaiTailwind.resolve('chai-bg-blue-500');
// → { backgroundColor: '#3b82f6' }
```

---

## 🖥 Run the Demo Locally

```bash
npx serve . --port 3000 --open
# or
npm run dev
```

---

## 📜 License

MIT © ChaiTailwind Contributors
