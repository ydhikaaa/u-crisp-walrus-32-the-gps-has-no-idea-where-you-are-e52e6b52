// The GPS Has No Idea Where You Are — entry program.
// Writes exactly one line, in the calm chirpy voice of a GPS unit
// speaking to a completely lost driver, to /output/entry.txt. The
// gate accepts UTF-8 text of 1 to 200 characters, so the line is
// written with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Recalculating... and between us, I stopped knowing where we were three exits ago, but your confidence is genuinely inspiring, so I kept my voice calm.";

// Fail loudly rather than write an entry the gate would refuse: the
// line must be 1 to 200 characters and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
