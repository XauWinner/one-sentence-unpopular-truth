// One Sentence, One Unpopular Truth — make.fun entry.
// Writes a single brutally honest, slightly unpopular truth about everyday
// life to /output/entry.txt. Gate: UTF-8 text of 1-200 chars, one sentence.
// The line was picked from 25 candidates against the judge's five criteria:
// it names the one friend doing all the reaching out, a truth everyone
// recognises and almost nobody admits out loud.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Most friendships survive on the one person who always texts first.";

// Gate guard: 1-200 UTF-8 bytes, one line, not blank, exactly one sentence.
const bytes = Buffer.byteLength(SENTENCE, "utf8");
if (bytes < 1 || bytes > 200) {
  throw new Error(`sentence is ${bytes} bytes, outside 1-200`);
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("sentence must be one line");
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be blank");
}
// Exactly one sentence: strip the single trailing terminator, then no
// sentence-terminating punctuation may remain anywhere in the text.
const body = SENTENCE.replace(/[.?!]$/, "");
if (/[.!?]/.test(body)) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE);
