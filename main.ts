// One Line, One Excuse — a make.fun entry.
// Revised: the horse now refuses to gallop, a firmer stand than
// merely objecting; same excuse, same output file, sharper image.
//
// One funny sentence excusing yet another delay at a game studio:
// the studio speaks in a calm, official voice, then quietly falls
// apart as it blames the one performer it cannot replace. The
// line is written to /output/entry.txt for the judge to read.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We're delaying our biggest game again because our motion-capture horse read the final script, learned he dies in Act 2, and now refuses to gallop until we sign his sequel contract.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
