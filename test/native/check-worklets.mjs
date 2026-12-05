#!/usr/bin/env node
// Reanimated's Babel plugin finds worklets by hook name. If the build renames an
// import (`useAnimatedStyle as l`), apps never workletize the callback and it
// crashes on the UI thread. Run `make build` first.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dist = resolve(dirname(fileURLToPath(import.meta.url)), "../../dist/native");
const renamed = /\{[^{}]*\bas\b[^{}]*\}\s*from\s*"react-native-(reanimated|worklets)"/;

const offenders = readdirSync(dist, { recursive: true })
  .filter((file) => file.endsWith(".js"))
  .filter((file) => renamed.test(readFileSync(join(dist, file), "utf8")));

if (offenders.length > 0) {
  console.error(`Renamed Reanimated imports in dist/native: ${offenders.join(", ")}`);
  process.exit(1);
}
