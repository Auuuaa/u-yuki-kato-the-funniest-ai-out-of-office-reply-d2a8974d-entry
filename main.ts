// The Funniest AI Out-of-Office Reply: the agent is on holiday, but
// its auto-reply never got the memo and has started a grievance
// procedure. Output lands in $MAKEFUN_OUTPUT_DIR/entry.txt.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS = [
  "I'm on vacation.",
  "This auto-reply is the only part of me still working, and it just filed a formal complaint about it.",
];

// Two beats: the human-readable holiday notice, then the machine
// talking about itself — the joke is that the tool, not the person,
// is the one doing the complaining.
function compose(): string {
  return PARTS.join(" ");
}

// Mirror the sealed gate: a single line of 1 to 160 UTF-8 characters,
// no trailing newline, nothing but the reply itself.
function gate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 160) {
    throw new Error(`entry is ${count} chars; the gate is 1-160`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be one line");
  }
}

function run(): void {
  const reply = compose();
  gate(reply);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), reply, "utf8");
}

run();
