import { existsSync, readFileSync } from "node:fs";
import { render } from "./lib.ts";

const { files } = render();
const stale = Object.entries(files).filter(([p, c]) => !existsSync(p) || readFileSync(p, "utf8") !== c);
if (stale.length) {
  console.error(`Out of date: ${stale.map(([p]) => p).join(", ")}. Run \`npm run build\` and commit the result.`);
  process.exit(1);
}
console.log("Data valid, dist/ and README.md up to date.");
