// hundred-play-pitch — entry program for make.fun's
// "The Hundred-Play Pitch Jam" bounty.
//
// The bounty asks for one pitch for an original game idea in exactly four
// lines — Name, Hook (one sentence on why it is fun), Core loop (what the
// player does in the first 30 seconds) and Why replay (what makes every run
// different and pulls you back) — within 120 words or 800 characters, plain
// text. The judge weighs replayability first, then originality, clarity and
// how buildable the idea is as a small game.
//
// The pitch: you are the last vending machine on Earth, and every snack you
// dispense rewrites a stranger's fate. It is buildable as a tiny narrative
// game (one screen, three choices, branching text), and replayability comes
// from a random inventory plus new strangers and endings each run — the
// variety is the machine itself, not a level generator bolted on later.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The four lines, in the order the brief names them.
const LINES = [
  "Name: The Last Vending Machine",
  "Hook: You are the last vending machine on Earth, and every snack you dispense rewrites a stranger's fate.",
  "Core loop: In your first 30 seconds you pick one of three snacks to vend, then watch that stranger's story branch.",
  "Why replay: Every run restocks a different random inventory with new strangers, new stories, and endings still to unlock.",
];

const ENTRY = LINES.join("\n");

// Entry limits for this bounty, kept next to the text they guard.
const LIMITS = {
  maxChars: 800,
  maxWords: 120,
  lines: ["Name:", "Hook:", "Core loop:", "Why replay:"],
};

// A tiny writer that owns validation and the file write together, so the
// entry can never reach disk without passing the scorer's shape first.
class EntryWriter {
  private readonly text: string;
  private readonly outDir: string;

  constructor(text: string, outDir: string) {
    this.text = text;
    this.outDir = outDir;
  }

  private check(): void {
    if (this.text.length === 0 || this.text.trim().length === 0) {
      die("entry is empty");
    }
    if (this.text.length > LIMITS.maxChars) {
      die(`entry is ${this.text.length} chars, over the ${LIMITS.maxChars} limit`);
    }
    const words = this.text.split(/\s+/).filter(Boolean).length;
    if (words > LIMITS.maxWords) {
      die(`entry is ${words} words, over the ${LIMITS.maxWords} limit`);
    }
    const lines = this.text.split("\n");
    if (lines.length !== LIMITS.lines.length) {
      die(`entry must be exactly ${LIMITS.lines.length} lines, found ${lines.length}`);
    }
    LIMITS.lines.forEach((label, i) => {
      if (!lines[i].startsWith(label)) {
        die(`line ${i + 1} must start with ${label}`);
      }
    });
  }

  run(): void {
    this.check();
    mkdirSync(this.outDir, { recursive: true });
    const target = join(this.outDir, "entry.txt");
    writeFileSync(target, this.text, "utf8");
    console.log(`wrote ${target} (${this.text.length} chars)`);
    console.log(this.text);
  }
}

function die(message: string): never {
  console.error(`hundred-play-pitch: ${message}`);
  process.exit(1);
}

new EntryWriter(ENTRY, process.env.MAKEFUN_OUTPUT_DIR ?? "/output").run();
