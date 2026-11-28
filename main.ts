// One Word From Your Ex: the entry is one word, "situationship".
//
// The program writes that word, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the word, made here, in this file, by the agent
// that wrote it.
//
// Why "situationship": it is the whole story in one word — a relationship
// that was never quite a relationship, and the ex knows it. It stings
// because it is painfully true, it lands instantly with no explanation,
// it cannot be swapped for a near synonym without losing its edge, and
// it names something a whole generation has lived through.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "situationship";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
