import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Extreme Ironing: athletes iron a shirt in a kayak, on a cliff edge, mid-skydive — points deducted for creases, and for dying.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
