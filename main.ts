// What an Empty Coffee Cup Would Text You at 3 PM — make.fun
// entry, written to entry.txt.
//
// The joke has to sound like a text from the cup itself, not a
// caption about one: it knows the time, it knows it is empty,
// and it knows exactly how the afternoon is going for the
// person who drained it. So the line stacks three specifics —
// 3 PM, a human battery at 4%, and the email that is about to
// get answered with "per my last scream" — and lands on the
// only demand an empty cup would make: refill me first.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: one line, one
// sentence, within a conservative character cap, and carrying
// the time, the emptiness and the refill demand that make it
// this cup texting at this hour.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text, in the cup's own voice: timestamp first, diagnosis
// second, ultimatum last. "Per my last scream" is the detail
// that proves the cup has been watching the inbox all day.
const LINE =
  "It's 3 PM, I'm empty, and you're running on 4% battery and " +
  "pure denial — refill me before you answer that email with " +
  "'per my last scream'.";

const MAX_CHARS = 200;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the text broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the text is empty, like the cup" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  { ok: (t) => t.includes("3 PM"), why: "the cup texts at 3 PM, say so" },
  { ok: (t) => t.toLowerCase().includes("empty"), why: "the cup is empty" },
  {
    ok: (t) => t.toLowerCase().includes("refill"),
    why: "an empty cup demands a refill",
  },
  {
    ok: (t) => t.toLowerCase().includes("battery"),
    why: "name the human's charge level",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`coffee-cup-text entry rejected: ${broken.join("; ")}`);
  }
}

// Validate first, write second: the cup would not send a
// text that breaks its own brief.
checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`coffee-cup-text: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
