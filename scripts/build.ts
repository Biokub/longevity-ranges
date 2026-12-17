import { mkdirSync, writeFileSync } from "node:fs";
import { render } from "./lib.ts";

const { biomarkers, calculations, files } = render();
mkdirSync("dist", { recursive: true });
for (const [path, content] of Object.entries(files)) writeFileSync(path, content);
const ranges = biomarkers.reduce((n, b) => n + b.ranges.length, 0);
const calcRanges = calculations.reduce((n, c) => n + c.ranges.length, 0);
console.log(
  `Built ${biomarkers.length} biomarkers, ${calculations.length} calculations, ${ranges + calcRanges} ranges -> ${Object.keys(files).join(", ")}`,
);
