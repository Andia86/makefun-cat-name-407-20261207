import { mkdirSync, writeFileSync } from "node:fs";

// One line: the cat's name and why, 4:07 every morning at the hallway wall.
// She keeps her side of the bargain, and so does the rent.
const ENTRY = `She's called 4:07 because that is when she screams, every morning for 6 years, at the hallway wall. Not at me. At the wall. The last tenant died in this flat. I don't ask her about it and she doesn't ask about my rent.`;

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
