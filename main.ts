import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Venus enters your standup today: the ticket you dreaded will be reassigned to the person who wrote it, and they will call it a quick win.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 159) {
  throw new Error(`LINE must be 1-159 characters, got ${trimmed.length}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== trimmed) {
  throw new Error("LINE must already be trimmed");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal LINE");
}
