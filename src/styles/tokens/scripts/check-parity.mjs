// The same tokens are emitted as CSS variables and as TypeScript constants.
// A consumer on either side must see the same roles with the same values; this
// compares the two artefacts so neither can drift from the other.
import { readFileSync } from "node:fs";

const generated = new URL("../generated/", import.meta.url);
const read = (name) => readFileSync(new URL(name, generated), "utf8");

const normalize = (value) => {
  const hex = /^#([0-9a-f]{6})$/i.exec(value.trim());
  if (hex) return `#${hex[1].toLowerCase()}`;
  const rgb = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i.exec(value.trim());
  if (rgb) {
    return `#${[rgb[1], rgb[2], rgb[3]]
      .map((channel) => Number(channel).toString(16).padStart(2, "0"))
      .join("")}`;
  }
  return value.trim().toLowerCase();
};

const cssRoles = (css) => {
  const roles = new Map();
  for (const match of css.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    roles.set(match[1], normalize(match[2]));
  }
  return roles;
};

const tsRoles = (source) => {
  const roles = new Map();
  for (const match of source.matchAll(/"?([a-z0-9-]+)"?\s*:\s*"([^"]+)"/g)) {
    roles.set(match[1], normalize(match[2]));
  }
  return roles;
};

const failures = [];

for (const mode of ["light", "dark"]) {
  const css = cssRoles(read(`${mode}.css`));
  const ts = tsRoles(read(`${mode}.colors.generated.ts`));

  for (const [role, value] of ts) {
    if (!css.has(role)) failures.push(`${mode}.${role}: in TypeScript, missing from CSS`);
    else if (css.get(role) !== value) {
      failures.push(`${mode}.${role}: CSS ${css.get(role)} vs TypeScript ${value}`);
    }
  }
  for (const role of css.keys()) {
    if (!ts.has(role)) failures.push(`${mode}.${role}: in CSS, missing from TypeScript`);
  }
}

if (failures.length > 0) {
  console.error("Token parity failed:");
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

console.log("Token parity passed (CSS and TypeScript agree in both modes).");
