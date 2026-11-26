import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = resolve(join(here, "entry.txt"));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = resolve(join(outputDir, "entry.txt"));

let text;
try {
  const raw = readFileSync(entryPath);
  text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
} catch (err) {
  console.error(`entry file is not valid UTF-8 text: ${entryPath}`);
  process.exit(1);
}

// Gate (RULES.txt): UTF-8 text of 1 to 140 characters, not only white space,
// one single line of plain text, nothing else.
const chars = [...text];
if (chars.length < 1 || chars.length > 140) {
  console.error(`entry must be 1 to 140 characters, got ${chars.length}`);
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}
if (text.includes("\n") || text.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (/[\u0000-\u001F\u007F\u200B\u200C\u200D\uFEFF]/.test(text)) {
  console.error("entry must not contain control or invisible characters");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, text, "utf8");
console.log(`wrote ${chars.length} characters to ${outputPath}`);
