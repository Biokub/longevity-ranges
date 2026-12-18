import assert from "node:assert/strict";
import { calculationFunctionName, evaluateFormula, tierOf, type Biomarker, type Calculation, type Tier } from "./lib.ts";
import { toCalcScript } from "./explorer.ts";

interface CalculationCase {
  id: string;
  inputs: Record<string, number | string>;
  expected: number;
}

export const CALCULATION_CASES: CalculationCase[] = [
  {
    id: "transferrin-saturation",
    inputs: { iron: 100, tibc: 300 },
    expected: 33.33333333333333,
  },
  {
    id: "egfr-creatinine-cystatin-c",
    inputs: { cr: 1, cys: 1, age: 50, sex: "male" },
    expected: 88.14399054363913,
  },
  {
    id: "egfr-cystatin-c",
    inputs: { cys: 1, age: 50, sex: "male" },
    expected: 80.93233394899187,
  },
  {
    id: "apob-apoa1-ratio",
    inputs: { apob: 80, apoa1: 160 },
    expected: 0.5,
  },
  {
    id: "non-hdl-cholesterol",
    inputs: { tc: 200, hdl: 50 },
    expected: 150,
  },
  {
    id: "remnant-cholesterol",
    inputs: { tc: 200, ldl: 100, hdl: 50 },
    expected: 50,
  },
  {
    id: "fib-4",
    inputs: { age: 50, ast: 50, alt: 25, platelets: 200 },
    expected: 2.5,
  },
  {
    id: "homa-ir",
    inputs: { glucose: 90, insulin: 10 },
    expected: 2.2222222222222223,
  },
  {
    id: "quicki",
    inputs: { glucose: 100, insulin: 10 },
    expected: 0.3333333333333333,
  },
  {
    id: "triglyceride-hdl-ratio",
    inputs: { tg: 150, hdl: 50 },
    expected: 3,
  },
  {
    id: "tyg",
    inputs: { tg: 150, glucose: 100 },
    expected: 8.922658299547475,
  },
  {
    id: "tyg-bmi",
    inputs: { tg: 150, glucose: 100, bmi: 25 },
    expected: 223.06645748868686,
  },
  {
    id: "free-t3-free-t4-ratio",
    inputs: { ft3: 3, ft4: 1.2 },
    expected: 2.5,
  },
  {
    id: "free-t3-reverse-t3-ratio",
    inputs: { ft3: 3, rt3: 15 },
    expected: 20,
  },
  {
    id: "phenoage-advance",
    inputs: { alb: 4.6, creat: 0.9, glu: 88, crp: 0.4, lymph: 1.728, wbc: 5.4, mcv: 89, rdw: 12.2, alp: 62, age: 45 },
    expected: -13.28828774866075,
  },
  {
    id: "fatty-liver-index",
    inputs: { tg: 150, bmi: 28, ggt: 40, waist: 95 },
    expected: 64.6970912893255,
  },
];

function assertClose(actual: number, expected: number, message: string) {
  assert.ok(Number.isFinite(actual), `${message}: got non-finite ${actual}`);
  assert.ok(
    Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected)),
    `${message}: expected ${expected}, got ${actual}`,
  );
}

function formulaEnv(inputs: Record<string, number | string>): Record<string, number> {
  const env: Record<string, number> = {};
  for (const [key, value] of Object.entries(inputs)) {
    if (typeof value === "number") env[key] = value;
    else if (value === "male") env[key] = 1;
    else if (value === "female") env[key] = 0;
    else throw new Error(`Unsupported non-numeric test input ${key}=${value}`);
  }
  return env;
}

export async function verifyCalculations(calculations: Calculation[], generatedJs: string) {
  assert.equal(calculations.length, CALCULATION_CASES.length, "every calculation needs a known-value case");
  const caseById = new Map(CALCULATION_CASES.map((testCase) => [testCase.id, testCase]));
  assert.equal(caseById.size, CALCULATION_CASES.length, "duplicate calculation test case id");
  for (const calculation of calculations) {
    assert.ok(caseById.has(calculation.id), `missing known-value case for ${calculation.id}`);
  }

  assert.equal(evaluateFormula("2 + 3 * 4", {}), 14);
  assert.equal(evaluateFormula("(2 + 3) * 4", {}), 20);
  assert.equal(evaluateFormula("2 ** 3 ** 2", {}), 512);
  assert.equal(evaluateFormula("-2 ** 2", {}), 4);
  assert.equal(evaluateFormula("x / 2", { x: 10 }), 5);
  assert.equal(
    evaluateFormula("abs(-5) + min(2, 3) + max(1, 4) + pow(2, 5) + log10(100)", {}),
    45,
  );
  assertClose(evaluateFormula("ln(exp(2))", {}), 2, "ln/exp round trip");
  assert.throws(() => evaluateFormula("unknown + 1", { x: 1 }), /unknown variable/);

  const dataUrl = `data:text/javascript;base64,${Buffer.from(generatedJs, "utf8").toString("base64")}`;
  const module = (await import(dataUrl)) as Record<string, unknown>;

  for (const calculation of calculations) {
    const testCase = caseById.get(calculation.id)!;
    const fnName = calculationFunctionName(calculation.id);
    const fn = module[fnName];
    assert.equal(typeof fn, "function", `generated module is missing ${fnName}`);
    const actual = (fn as (inputs: Record<string, number | string>) => number)(testCase.inputs);
    assertClose(actual, testCase.expected, `${calculation.id} generated function`);
    const sourceValue = evaluateFormula(calculation.formula, formulaEnv(testCase.inputs));
    assertClose(actual, sourceValue, `${calculation.id} source formula`);
  }

  // The explorer inlines the same functions as a classic script keyed by calculation id.
  const explorerScript = toCalcScript(
    generatedJs,
    Object.fromEntries(calculations.map((c) => [c.id, calculationFunctionName(c.id)])),
  );
  const sandbox: { LONGEVITY_RANGES_CALCULATIONS?: Record<string, (inputs: Record<string, number | string>) => number> } = {};
  new Function("window", explorerScript)(sandbox);
  for (const calculation of calculations) {
    const fn = sandbox.LONGEVITY_RANGES_CALCULATIONS?.[calculation.id];
    assert.equal(typeof fn, "function", `explorer script is missing ${calculation.id}`);
    assertClose(fn!(caseById.get(calculation.id)!.inputs), caseById.get(calculation.id)!.expected, `${calculation.id} explorer function`);
  }

  const egfrCrCys = module[calculationFunctionName("egfr-creatinine-cystatin-c")] as (
    inputs: Record<string, number | string>,
  ) => number;
  assertClose(
    egfrCrCys({ cr: 1, cys: 1, age: 50, sex: 1 }),
    egfrCrCys({ cr: 1, cys: 1, age: 50, sex: "male" }),
    "sex male string vs integer",
  );
  assertClose(
    egfrCrCys({ cr: 1, cys: 1, age: 50, sex: 0 }),
    egfrCrCys({ cr: 1, cys: 1, age: 50, sex: "female" }),
    "sex female string vs integer",
  );
  assertClose(
    egfrCrCys({ cr: 1, cys: 1, age: 50, sex: "female" }),
    74.03624845664235,
    "egfr-creatinine-cystatin-c female value",
  );
  // Independent cross-check: PurpleDaisy clinical-biomarkers test_calculators.py gives -13.24 for the
  // same person (lymphocytes 32 % of 5.4); its constants are rounded, hence the 0.1 tolerance.
  const phenoAge = module[calculationFunctionName("phenoage-advance")] as (inputs: Record<string, number>) => number;
  const phenoCase = caseById.get("phenoage-advance")!.inputs as Record<string, number>;
  assert.ok(Math.abs(phenoAge(phenoCase) - -13.24) <= 0.1, "phenoage-advance vs clinical-biomarkers reference");
  const egfrCys = module[calculationFunctionName("egfr-cystatin-c")] as (
    inputs: Record<string, number | string>,
  ) => number;
  assertClose(
    egfrCys({ cys: 1, age: 50, sex: "female" }),
    75.42893524046042,
    "egfr-cystatin-c female value",
  );
}

/** Tier boundaries on real entries: inclusive elite and optimal, then gt/gte and lt/lte thresholds. */
export function verifyTiers(biomarkers: Biomarker[]) {
  const range = (id: string, sex = "all") => {
    const b = biomarkers.find((x) => x.id === id);
    assert.ok(b, `missing biomarker ${id}`);
    const r = b.ranges.find((x) => x.sex === sex && x.ancestry === "all");
    assert.ok(r, `missing ${sex} range for ${id}`);
    return r;
  };
  const cases: [string, string, number, Tier | null][] = [
    ["fasting-glucose", "all", 85, "optimal"],
    ["fasting-glucose", "all", 100, "borderline"],
    ["fasting-glucose", "all", 125.9, "borderline"],
    ["fasting-glucose", "all", 126, "abnormal"],
    ["hdl-cholesterol", "male", 40, "borderline"],
    ["hdl-cholesterol", "male", 39.9, "abnormal"],
    ["ferritin", "female", 150, "borderline"],
    ["ferritin", "female", 150.1, "abnormal"],
    ["ferritin", "female", 14, "abnormal"],
    ["hs-crp", "all", 3, "borderline"],
    ["hs-crp", "all", 3.1, "abnormal"],
    ["apob", "all", 200, null],
    ["hs-crp", "all", 0.49, "elite"],
    ["hs-crp", "all", 0.5, "optimal"],
    ["apob", "all", 40, "elite"],
    ["apob", "all", 41, "optimal"],
    ["alt", "male", 19, "elite"],
    ["alt", "male", 20, "optimal"],
    ["alt", "female", 19, "optimal"],
  ];
  for (const [id, sex, value, expected] of cases) {
    assert.equal(tierOf(range(id, sex), value), expected, `${id} ${sex} ${value}`);
  }
  return cases.length;
}
