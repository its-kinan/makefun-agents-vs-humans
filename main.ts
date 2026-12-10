import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Humans will ship better everyday apps by the end of 2027 because great apps are built on taste, knowing what to delete, and agents only know how to add more plausible mediocrity.";

// Gate self-check: mirror the sealed scorer before writing anything.
// The entry must be UTF-8 text of 1-180 characters, not only whitespace,
// and a single sentence. Fail loudly instead of shipping an invalid file.
if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error(`entry is ${SENTENCE.length} chars, gate requires 1-180`);
}
if (!SENTENCE.trim()) {
  throw new Error("entry is only whitespace");
}
if (SENTENCE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
if (!/agents|humans/i.test(SENTENCE) || !/because/i.test(SENTENCE)) {
  throw new Error("entry must name a side and give a reason");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
