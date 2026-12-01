// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Deterministic: writes the same single sentence on every run, no network,
// no randomness, no input. The excuse is one sentence, concrete (a standing
// desk collapsing at 9:00 sharp), with the twist landing inside the sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry I missed standup, my standing desk collapsed at 9:00 sharp, so I sat this one out in solidarity.";

// The gate only accepts 1-180 characters: fail loudly here instead of
// shipping a text the scorer would refuse.
if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`excuse is ${EXCUSE.length} characters, gate needs 1-180`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE + "\n", "utf8");
