// "DO NOT FORGET" — the reminder was saved, named in capitals,
// and scrolled past with the devotion reserved for legal text.
import * as fs from "node:fs";
import * as path from "node:path";

const contactName = "DO NOT FORGET";
const habit = "the name I scroll past every single morning";
const simile = "like a terms-and-conditions page";
const excuse =
  `Your birthday is saved in my phone as ${contactName}, ` +
  `which is exactly ${habit} ${simile}.`;

const encoder = new TextEncoder();
if (encoder.encode(excuse).length > 200 || excuse.split("\n").length !== 1) {
  throw new Error("excuse must be one line of at most 200 characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), excuse, "utf8");
console.log(`entry.txt written (${excuse.length} chars)`);
