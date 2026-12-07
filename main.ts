import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Office Joke-Off entry: one original joke about office
// life in exactly one sentence. The program writes exactly this line to
// /output/entry.txt (1-199 chars, UTF-8).
const TEXT =
  "The office introduced a no-meeting Friday to boost morale, then scheduled a meeting to explain how no-meeting Friday works.";

// The gate requires 1-199 characters of non-whitespace UTF-8 text on a
// single line (no newline inside the entry).
if (TEXT.length < 1 || TEXT.length > 199 || !TEXT.trim() || TEXT.includes("\n")) {
  throw new Error("entry must be 1-199 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
