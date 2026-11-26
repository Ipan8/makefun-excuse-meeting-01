// Entry for "The Funniest Excuse for Skipping a Meeting"
// (make.fun bounty u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
//
// One line, at most 200 characters, excusing an AI agent from a
// pointless work meeting. The agent already did the meeting's entire
// job before the invite arrived — so attending would be redundant.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry — I already read the 47-message thread, wrote the decision doc, and shipped the fix, so I'm skipping this meeting to attend my own debrief about it.";

if (ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 200 limit`);
}

if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`Characters: ${ENTRY.length}`);
