// spacing.js — handles padding and margin utilities
// scale: 1 unit = 4px, so chai-p-4 = padding: 16px

const SCALE = 4;

// "auto" stays as-is, numbers get multiplied by scale
function toValue(token) {
  if (token === "auto") return "auto";
  const n = parseFloat(token);
  return isNaN(n) ? null : `${n * SCALE}px`;
}

export function parseSpacing(parts) {
  // need at least chai-{key}-{value}
  if (parts.length < 3) return null;

  const [, key, ...rest] = parts;
  const value = toValue(rest.join("-"));
  if (value === null) return null;

  // map shorthand keys to actual CSS properties
  const map = {
    p:  { padding: value },
    px: { paddingLeft: value, paddingRight: value },
    py: { paddingTop: value, paddingBottom: value },
    pt: { paddingTop: value },
    pb: { paddingBottom: value },
    pl: { paddingLeft: value },
    pr: { paddingRight: value },
    m:  { margin: value },
    mx: { marginLeft: value, marginRight: value },
    my: { marginTop: value, marginBottom: value },
    mt: { marginTop: value },
    mb: { marginBottom: value },
    ml: { marginLeft: value },
    mr: { marginRight: value },
  };

  return map[key] || null;
}
