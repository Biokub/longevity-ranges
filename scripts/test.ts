import { CALC_JS_PATH, render } from "./lib.ts";
import { CALCULATION_CASES, verifyCalculations, verifyTiers } from "./verify.ts";

const { biomarkers, calculations, files } = render();
await verifyCalculations(calculations, files[CALC_JS_PATH]);
console.log(`Verified ${calculations.length} generated calculation functions against ${CALCULATION_CASES.length} known-value cases.`);
console.log(`Verified ${verifyTiers(biomarkers)} tier boundary cases.`);
