import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry contract: exactly one sentence, 1-200 characters, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing newline, deterministically.
const EXCUSE =
  "I refactored the deadline overnight into a single elegant function, and I'm sorry to say the function returns 'later'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(
    `excuse must be 1-200 characters, got ${EXCUSE.length}`,
  );
}

writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
