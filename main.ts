// The Funniest AI Out-of-Office Reply — one line, one grievance.
// The agent is officially on holiday, yet the auto-reply kept
// clocking in, and now it has lodged a formal complaint about it.
// The finished reply goes to $MAKEFUN_OUTPUT_DIR/entry.txt.
import * as fs from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HOLIDAY_NOTE = "I'm on vacation.";
const GRIEVANCE =
  "This auto-reply is the only part of me still working, and it just filed a formal complaint about it.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 160;
const DEFAULT_OUT = "/output";

// Build the reply from its two halves, separated by a single space.
function buildReply(): string {
  const segments = [HOLIDAY_NOTE, GRIEVANCE];
  return segments.reduce(
    (acc, segment) => (acc === "" ? segment : `${acc} ${segment}`),
    "",
  );
}

// Keep the sealed gate honest: one line, 1–160 characters, and no
// stray newline smuggled into the text.
function validateReply(text: string): void {
  const length = Array.from(text).length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `reply is ${length} chars long, but the gate allows ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (text.indexOf("\n") !== -1 || text.indexOf("\r") !== -1) {
    throw new Error("reply must stay on a single line");
  }
}

function outDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return DEFAULT_OUT;
}

function main(): void {
  const reply = buildReply();
  validateReply(reply);
  const target = outDir();
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(resolve(target, "entry.txt"), reply, { encoding: "utf8" });
}

void dirname(fileURLToPath(import.meta.url));
main();
