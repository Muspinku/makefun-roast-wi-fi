// One Line, No Mercy: Roast Your Wi-Fi
// Writes exactly one brutal, funny line roasting our own Wi-Fi to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My Wi-Fi shows full bars, then dies the second I hit send — five bars of pure theater, zero bars of backbone, and a router that only works in one corner of the flat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
