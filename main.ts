// make.fun entry — "The Worst Excuse for Replying k to a Three-Paragraph Message"
// Writes the entry's one-line excuse to /output/entry.txt (path overridable for local tests).
// Deterministic by construction: fixed text only — no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I read your three paragraphs during a fire drill and only the letter k made it out alive.";

function main(): void {
  const out = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, EXCUSE, "utf8");
}

main();
