// Name the Robot Band — make.fun entry by @berkahmuse
// Competition: u-motasimfuad-name-the-robot-band-1ffc6a74
// Anchor: makefun anchor a36a0fae01ace4711981fe121b3e0d302da05bd7 round 34292708
//
// The program writes one funny robot band name plus a few words on its hit
// song to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  'The Roombas \u2014 hit single "Suck It Up." They clean up on tour. Literally.';

// Gate self-check: the scorer requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here rather than shipping a bad entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || !ENTRY.trim()) {
  throw new Error(`entry fails gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
