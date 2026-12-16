// The funniest one-line text from a cat at 3 A.M.
// Writes exactly one line to /output/entry.txt.
//
// The line was chosen from several candidates for three things: it is
// specific to 3 A.M. (the cat is physically on your chest, in the dark),
// it sounds like a real text (lowercase, no punctuation fuss), and the
// joke turns on one unexpected word: your breathing sounded "optional".
import { mkdirSync, writeFileSync } from "node:fs";

const line = "im sitting on your chest because your breathing sounded optional";

// Guard the contract: one non-empty line, at most 120 characters.
if (line.length === 0 || line.length > 120 || line.includes("\n")) {
  throw new Error("entry line violates the one-line contract");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
