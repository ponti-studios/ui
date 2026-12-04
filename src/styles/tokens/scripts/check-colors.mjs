// Colour contract: the two modes must carry the same roles, every value must
// parse, and every pair the components actually put together must clear WCAG.
// A new role or a changed value that breaks a pair fails here, not in review.
import { readFileSync } from "node:fs";

const source = new URL("../source/", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, source), "utf8"));

const light = read("light.tokens.json");
const dark = read("dark.tokens.json");

const roles = (doc) =>
  Object.keys(doc)
    .filter((key) => !key.startsWith("$"))
    .sort();

const resolve = (doc, value, seen = new Set()) => {
  const alias = /^\{(.+)\}$/.exec(value);
  if (!alias) return value;
  const key = alias[1];
  if (seen.has(key)) throw new Error(`alias cycle at ${key}`);
  if (!doc[key]) throw new Error(`unknown alias {${key}}`);
  seen.add(key);
  return resolve(doc, doc[key].$value, seen);
};

const parse = (value) => {
  const rgb = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i.exec(value);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex) return [0, 2, 4].map((at) => Number.parseInt(hex[1].slice(at, at + 2), 16));
  throw new Error(`unparseable colour: ${value}`);
};

const luminance = ([r, g, b]) => {
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const contrast = (a, b) => {
  const [hi, lo] = [luminance(parse(a)), luminance(parse(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, minimum]. Text pairs are 4.5:1, boundaries and
// focus indicators are 3:1 (WCAG 1.4.3 and 1.4.11).
const pairs = [
  ["text-primary", "background", 4.5],
  ["text-primary", "card", 4.5],
  ["text-primary", "secondary", 4.5],
  ["text-secondary", "background", 4.5],
  ["text-secondary", "card", 4.5],
  ["text-secondary", "secondary", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["primary", "secondary", 4.5],
  ["text-destructive", "destructive-subtle", 4.5],
  ["text-destructive", "background", 4.5],
  ["text-accent", "background", 4.5],
  ["text-success", "background", 4.5],
  ["text-warning", "background", 4.5],
  ["control-border", "card", 3],
  ["control-border", "background", 3],
  ["focus-ring", "background", 3],
  ["border-default", "card", 1.2],
  ["success", "success-foreground", 4.5],
  ["warning", "warning-foreground", 4.5],
  ["chart-1", "card", 3],
  ["chart-2", "card", 3],
  ["chart-3", "card", 3],
  ["chart-4", "card", 3],
  ["chart-5", "card", 3],
  ["chart-positive", "card", 3],
  ["chart-negative", "card", 3],
];

const failures = [];
const modes = { light, dark };

for (const [mode, doc] of Object.entries(modes)) {
  for (const role of roles(doc)) {
    const value = resolve(doc, doc[role].$value);
    try {
      if (doc[role].$type !== "color") throw new Error(`$type is ${doc[role].$type}`);
      parse(value);
    } catch (error) {
      failures.push(`${mode}.${role}: ${error.message}`);
    }
  }
}

const lightRoles = roles(light);
const darkRoles = roles(dark);
for (const role of lightRoles) {
  if (!darkRoles.includes(role)) failures.push(`dark is missing ${role}`);
}
for (const role of darkRoles) {
  if (!lightRoles.includes(role)) failures.push(`light is missing ${role}`);
}

for (const [foreground, background, minimum] of pairs) {
  for (const [mode, doc] of Object.entries(modes)) {
    if (!doc[foreground] || !doc[background]) {
      failures.push(`${mode}: ${foreground} on ${background} references an unknown role`);
      continue;
    }
    const ratio = contrast(
      resolve(doc, doc[foreground].$value),
      resolve(doc, doc[background].$value),
    );
    if (ratio < minimum) {
      failures.push(
        `${mode}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1, needs ${minimum}:1`,
      );
    }
  }
}

if (failures.length > 0) {
  console.error("Colour contract failed:");
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

console.log(
  `Colour contract passed (${lightRoles.length} roles in both modes, ${pairs.length} pairs x 2 modes).`,
);
