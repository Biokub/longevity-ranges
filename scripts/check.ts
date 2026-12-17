import { existsSync, readFileSync } from "node:fs";
import { CALC_JS_PATH, render } from "./lib.ts";
import { verifyCalculations } from "./verify.ts";

const { calculations, files } = render();
const stale = Object.entries(files).filter(([p, c]) => !existsSync(p) || readFileSync(p, "utf8") !== c);
if (stale.length) {
  console.error(`Out of date: ${stale.map(([p]) => p).join(", ")}. Run \`npm run build\` and commit the result.`);
  process.exit(1);
}
await verifyCalculations(calculations, files[CALC_JS_PATH]);
console.log("Data valid, dist/ and README.md up to date; calculation formulas verified.");
