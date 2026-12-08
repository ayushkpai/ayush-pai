// Stamps index.html's stylesheet link with a hash of styles.css, so a new build
// is never served from a stale cache. Runs automatically after `build:css`.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const css = await readFile("styles.css");
const version = createHash("sha256").update(css).digest("hex").slice(0, 8);

const html = await readFile("index.html", "utf8");
const next = html.replace(
  /href="styles\.css(?:\?v=[a-f0-9]+)?"/,
  `href="styles.css?v=${version}"`,
);

if (next !== html) await writeFile("index.html", next);
console.log(`styles.css?v=${version}`);
