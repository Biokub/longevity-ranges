import { globSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { parse } from "yaml";
import { toExplorer } from "./explorer.ts";

export type Sex = "all" | "male" | "female";
export type Basis = "longevity" | "functional" | "lab-reference";
type Bound = number | null;

export interface Source {
  citation: string;
  urls: string[];
  quote: string;
  accessed: string;
}
export interface Range {
  sex: Sex;
  ancestry: string;
  age: { min: Bound; max: Bound };
  optimal: { min: Bound; max: Bound };
  basis: Basis;
  source: Source;
  note?: string;
  elite?: Elite;
  abnormal?: Abnormal;
}
export interface Elite {
  min: Bound;
  max: Bound;
  basis: Basis;
  source: Source;
  note?: string;
}
export interface Abnormal {
  low?: { lt: number } | { lte: number };
  high?: { gt: number } | { gte: number };
  source: Source;
  note?: string;
}
export type Tier = "elite" | "optimal" | "borderline" | "abnormal";

const within = (b: { min: Bound; max: Bound }, value: number) =>
  (b.min === null || value >= b.min) && (b.max === null || value <= b.max);

/** Tier of a value for one range: elite (inside the stricter elite bounds), optimal, borderline (outside optimal, not abnormal) or abnormal. Null when the range has no abnormal thresholds and the value is outside optimal. */
export function tierOf(range: Pick<Range, "optimal" | "abnormal" | "elite">, value: number): Tier | null {
  if (within(range.optimal, value)) return range.elite && within(range.elite, value) ? "elite" : "optimal";
  const a = range.abnormal;
  if (!a) return null;
  if (a.low && ("lt" in a.low ? value < a.low.lt : value <= a.low.lte)) return "abnormal";
  if (a.high && ("gt" in a.high ? value > a.high.gt : value >= a.high.gte)) return "abnormal";
  return "borderline";
}

export function abnormalLabel(a: Abnormal): { low: string | null; high: string | null } {
  const low = a.low ? ("lt" in a.low ? `<${a.low.lt}` : `≤${a.low.lte}`) : null;
  const high = a.high ? ("gt" in a.high ? `>${a.high.gt}` : `≥${a.high.gte}`) : null;
  return { low, high };
}
export interface Si {
  unit: string;
  factor?: number;
  formula?: "hba1c-ngsp-to-ifcc";
  approximate?: boolean;
  note?: string;
  source: Source;
}
export type Direction = "lower_better" | "higher_better" | "in_range" | "u_shaped";
export type Specimen = "serum" | "plasma" | "whole-blood" | "red-blood-cells" | "urine" | "saliva" | "interstitial-fluid";
export interface Aliases {
  en: string[];
  fr: string[];
}
export interface Fasting {
  status: "required" | "may-be-required";
  hours?: { min: number; max: number | null };
  note?: string;
  source: Source;
}
export interface Biomarker {
  id: string;
  code: string;
  name: { en: string; fr: string };
  abbreviation: string;
  category: string;
  unit: string;
  si?: Si;
  loinc?: string | null;
  description?: string;
  aliases: Aliases;
  specimen?: Specimen[];
  fasting?: Fasting;
  direction: Direction;
  direction_source?: Source;
  ranges: Range[];
}
export interface CalculationInput {
  ref: string;
  as: string;
  unit: string;
}
export interface Calculation {
  id: string;
  code: string;
  name: { en: string; fr: string };
  abbreviation: string;
  category: string;
  unit: string;
  loinc?: string | null;
  description?: string;
  aliases: Aliases;
  direction: Direction;
  direction_source?: Source;
  inputs: CalculationInput[];
  demographics?: ("age" | "sex")[];
  formula: string;
  formula_source: Source;
  interpretation?: { en: string; fr: string };
  note?: string;
  ranges: Range[];
}
export interface Category {
  id: string;
  kind: "biomarker" | "metric";
  name: { en: string; fr: string };
}
export interface Population {
  id: string;
  name: { en: string; fr: string };
  definition: string;
}

export const REPO = "Biokub/longevity-ranges";
export const JSON_PATH = "dist/longevity-ranges.json";
export const CSV_PATH = "dist/longevity-ranges.csv";
export const CALC_CSV_PATH = "dist/longevity-ranges-calculations.csv";
export const FHIR_PATH = "dist/longevity-ranges.fhir.json";
export const CALC_JS_PATH = "dist/calculations.js";
export const CALC_DTS_PATH = "dist/calculations.d.ts";
export const EXPLORER_PATH = "dist/explorer.html";
export const README_PATH = "README.md";

const FHIR_BASE = `https://github.com/${REPO}/fhir/StructureDefinition`;
const DISCLAIMER = "Educational reference for adults. Not medical advice.";

// ─── SI conversions ───────────────────────────────────────────────────────

const SI_FORMULAS: Record<NonNullable<Si["formula"]>, (v: number) => number> = {
  "hba1c-ngsp-to-ifcc": (v) => (v - 2.15) * 10.929,
};

export function toSiValue(si: Si, value: Bound): Bound {
  if (value === null) return null;
  const raw = si.factor !== undefined ? value * si.factor : SI_FORMULAS[si.formula!](value);
  return Number(raw.toPrecision(3));
}

// ─── Formula engine ───────────────────────────────────────────────────────

type FormulaNode =
  | { type: "num"; value: number }
  | { type: "var"; name: string; pos: number }
  | { type: "unary"; op: "+" | "-"; arg: FormulaNode }
  | { type: "binary"; op: "+" | "-" | "*" | "/" | "**"; left: FormulaNode; right: FormulaNode }
  | { type: "call"; name: string; args: FormulaNode[]; pos: number };

const FORMULA_FUNCTIONS: Record<string, { arity: number; jsName: string; fn: (a: number[]) => number }> = {
  min: { arity: 2, jsName: "Math.min", fn: (a) => Math.min(a[0], a[1]) },
  max: { arity: 2, jsName: "Math.max", fn: (a) => Math.max(a[0], a[1]) },
  pow: { arity: 2, jsName: "Math.pow", fn: (a) => Math.pow(a[0], a[1]) },
  abs: { arity: 1, jsName: "Math.abs", fn: (a) => Math.abs(a[0]) },
  log10: { arity: 1, jsName: "Math.log10", fn: (a) => Math.log10(a[0]) },
  ln: { arity: 1, jsName: "Math.log", fn: (a) => Math.log(a[0]) },
  exp: { arity: 1, jsName: "Math.exp", fn: (a) => Math.exp(a[0]) },
};

function parseFormula(expr: string): FormulaNode {
  let i = 0;
  const skip = () => {
    while (i < expr.length && /\s/.test(expr[i])) i++;
  };
  const parseExpr = (): FormulaNode => {
    let left = parseTerm();
    for (;;) {
      skip();
      if (expr[i] === "+" || expr[i] === "-") {
        const op = expr[i++] as "+" | "-";
        left = { type: "binary", op, left, right: parseTerm() };
      } else return left;
    }
  };
  const parseTerm = (): FormulaNode => {
    let left = parsePower();
    for (;;) {
      skip();
      if (expr[i] === "/") {
        i++;
        left = { type: "binary", op: "/", left, right: parsePower() };
      } else if (expr[i] === "*" && expr[i + 1] !== "*") {
        i++;
        left = { type: "binary", op: "*", left, right: parsePower() };
      } else return left;
    }
  };
  const parsePower = (): FormulaNode => {
    const base = parseUnary();
    skip();
    if (expr[i] === "*" && expr[i + 1] === "*") {
      i += 2;
      return { type: "binary", op: "**", left: base, right: parsePower() };
    }
    return base;
  };
  const parseUnary = (): FormulaNode => {
    skip();
    if (expr[i] === "-" || expr[i] === "+") {
      const op = expr[i++] as "+" | "-";
      return { type: "unary", op, arg: parseUnary() };
    }
    return parsePrimary();
  };
  const parsePrimary = (): FormulaNode => {
    skip();
    if (expr[i] === "(") {
      i++;
      const node = parseExpr();
      skip();
      if (expr[i] !== ")") throw new Error(`expected ')' at position ${i}`);
      i++;
      return node;
    }
    const num = /^[0-9]+(?:\.[0-9]+)?/.exec(expr.slice(i));
    if (num) {
      i += num[0].length;
      return { type: "num", value: Number(num[0]) };
    }
    const id = /^[a-zA-Z][a-zA-Z0-9_]*/.exec(expr.slice(i));
    if (id) {
      const pos = i;
      i += id[0].length;
      const name = id[0];
      skip();
      if (expr[i] === "(") {
        i++;
        const args: FormulaNode[] = [];
        skip();
        if (expr[i] !== ")") {
          args.push(parseExpr());
          for (;;) {
            skip();
            if (expr[i] === ",") {
              i++;
              args.push(parseExpr());
            } else break;
          }
        }
        skip();
        if (expr[i] !== ")") throw new Error(`expected ')' after arguments at position ${i}`);
        i++;
        return { type: "call", name, args, pos };
      }
      return { type: "var", name, pos };
    }
    throw new Error(`unexpected token at position ${i}`);
  };
  const node = parseExpr();
  skip();
  if (i < expr.length) throw new Error(`unexpected trailing input at position ${i}`);
  return node;
}

function validateFormulaNode(node: FormulaNode, allowed: Set<string>): string | null {
  switch (node.type) {
    case "num":
      return null;
    case "var":
      return allowed.has(node.name) ? null : `unknown variable "${node.name}" at position ${node.pos}`;
    case "unary":
      return validateFormulaNode(node.arg, allowed);
    case "binary":
      return validateFormulaNode(node.left, allowed) ?? validateFormulaNode(node.right, allowed);
    case "call": {
      const fn = FORMULA_FUNCTIONS[node.name];
      if (!fn) return `unknown function "${node.name}" at position ${node.pos}`;
      if (node.args.length !== fn.arity) {
        return `"${node.name}" expects ${fn.arity} argument(s) at position ${node.pos}`;
      }
      for (const arg of node.args) {
        const err = validateFormulaNode(arg, allowed);
        if (err) return err;
      }
      return null;
    }
  }
}

function validateFormula(expr: string, allowed: Set<string>): string | null {
  try {
    return validateFormulaNode(parseFormula(expr), allowed);
  } catch (e) {
    return (e as Error).message;
  }
}

export function evaluateFormula(expr: string, env: Record<string, number>): number {
  const ast = parseFormula(expr);
  const error = validateFormulaNode(ast, new Set(Object.keys(env)));
  if (error) throw new Error(error);
  const evalNode = (node: FormulaNode): number => {
    switch (node.type) {
      case "num":
        return node.value;
      case "var":
        return env[node.name];
      case "unary":
        return node.op === "-" ? -evalNode(node.arg) : evalNode(node.arg);
      case "binary": {
        const left = evalNode(node.left);
        const right = evalNode(node.right);
        switch (node.op) {
          case "+":
            return left + right;
          case "-":
            return left - right;
          case "*":
            return left * right;
          case "/":
            return left / right;
          case "**":
            return left ** right;
        }
      }
      case "call":
        return FORMULA_FUNCTIONS[node.name].fn(node.args.map(evalNode));
    }
  };
  return evalNode(ast);
}

export function calculationFunctionName(id: string): string {
  return id.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}

function renderFormulaJs(node: FormulaNode): string {
  switch (node.type) {
    case "num":
      return String(node.value);
    case "var":
      return node.name;
    case "unary":
      return `(${node.op}${renderFormulaJs(node.arg)})`;
    case "binary":
      return `(${renderFormulaJs(node.left)} ${node.op} ${renderFormulaJs(node.right)})`;
    case "call":
      return `${FORMULA_FUNCTIONS[node.name].jsName}(${node.args.map(renderFormulaJs).join(", ")})`;
  }
}

export function toCalculationModule(calculations: Calculation[]): { js: string; dts: string } {
  const needsSex = calculations.some((c) => c.demographics?.includes("sex"));
  const js: string[] = ["// Generated by scripts/build.ts from data/calculations. Do not edit."];
  const dts: string[] = ["// Generated by scripts/build.ts from data/calculations. Do not edit."];
  if (needsSex) {
    js.push("", 'const toSexValue = (sex) => (sex === "male" ? 1 : sex === "female" ? 0 : sex);');
    dts.push("", 'export type SexInput = "male" | "female" | 1 | 0;');
  }
  for (const c of calculations) {
    const allowed = new Set<string>(c.demographics ?? []);
    for (const input of c.inputs) allowed.add(input.as);
    const ast = parseFormula(c.formula);
    const error = validateFormulaNode(ast, allowed);
    if (error) throw new Error(`calculation "${c.id}" has an invalid formula: ${error}`);
    const fnName = calculationFunctionName(c.id);
    const interfaceName = `${fnName[0].toUpperCase()}${fnName.slice(1)}Inputs`;
    const hasSex = c.demographics?.includes("sex") ?? false;
    const destructured = [
      ...new Set([...c.inputs.map((i) => i.as), ...(c.demographics ?? []).filter((d) => d !== "sex")]),
    ];
    js.push("", `export function ${fnName}(inputs) {`);
    if (destructured.length) js.push(`  const { ${destructured.join(", ")} } = inputs;`);
    if (hasSex) js.push("  const sex = toSexValue(inputs.sex);");
    js.push(`  return ${renderFormulaJs(ast)};`, "}");
    dts.push("", `export interface ${interfaceName} {`);
    for (const input of c.inputs) dts.push(`  ${input.as}: number;`);
    if (c.demographics?.includes("age")) dts.push("  age: number;");
    if (hasSex) dts.push("  sex: SexInput;");
    dts.push("}", `export function ${fnName}(inputs: ${interfaceName}): number;`);
  }
  return { js: js.join("\n") + "\n", dts: dts.join("\n") + "\n" };
}

// ─── Load & validate ──────────────────────────────────────────────────────

export function load(): {
  categories: Category[];
  populations: Population[];
  biomarkers: Biomarker[];
  calculations: Calculation[];
} {
  const errors: string[] = [];
  const categories = parse(readFileSync("data/categories.yaml", "utf8")) as Category[];
  const populations = parse(readFileSync("data/populations.yaml", "utf8")) as Population[];
  const catIds = new Set(categories.map((c) => c.id));
  const popIds = new Set(populations.map((p) => p.id));

  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats.default(ajv);
  ajv.addSchema(JSON.parse(readFileSync("schema/defs.schema.json", "utf8")));
  const validateBiomarker = ajv.compile(JSON.parse(readFileSync("schema/biomarker.schema.json", "utf8")));
  const validateCalculation = ajv.compile(JSON.parse(readFileSync("schema/calculation.schema.json", "utf8")));

  const biomarkers: Biomarker[] = [];
  const calculations: Calculation[] = [];
  const seenId = new Map<string, string>();
  const seenCode = new Map<string, string>();
  const seenLoinc = new Map<string, string>();
  const biomarkerById = new Map<string, Biomarker>();

  const normalizeName = (value: string) =>
    value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  // Every name and alias must point to one entry only, so a lab report label matches unambiguously.
  // Abbreviations are compared case-sensitively with each other ("Se" selenium, "SE" sleep efficiency),
  // and case-insensitively with names and aliases.
  const labels: { id: string; value: string; kind: "abbreviation" | "name" | "alias"; file: string }[] = [];
  const checkNamesAndDirection = (
    file: string,
    e: {
      id: string;
      name: { en: string; fr: string };
      abbreviation: string;
      aliases: Aliases;
      direction: Direction;
      direction_source?: Source;
      ranges: Range[];
    },
    err: (msg: string) => void,
  ) => {
    labels.push({ id: e.id, value: e.abbreviation, kind: "abbreviation", file });
    for (const value of [e.name.en, e.name.fr]) labels.push({ id: e.id, value, kind: "name", file });
    for (const value of [...e.aliases.en, ...e.aliases.fr]) labels.push({ id: e.id, value, kind: "alias", file });
    const own = new Set([e.name.en, e.name.fr, e.abbreviation].map(normalizeName));
    for (const lang of ["en", "fr"] as const) {
      for (const alias of e.aliases[lang]) {
        if (own.has(normalizeName(alias))) err(`aliases.${lang}: "${alias}" repeats the name or abbreviation`);
      }
    }
    if (e.direction === "u_shaped" && !e.direction_source) err(`direction "u_shaped" needs a direction_source`);
    if (e.direction !== "u_shaped" && e.direction_source) err(`direction_source only applies to direction "u_shaped"`);
    const shapes = e.ranges.map((r) => [r.optimal.min !== null, r.optimal.max !== null]);
    if (e.direction === "lower_better" && !shapes.every(([lo, hi]) => !lo && hi)) {
      err(`direction "lower_better" needs every range to have only an upper bound`);
    }
    if (e.direction === "higher_better" && !shapes.every(([lo, hi]) => lo && !hi)) {
      err(`direction "higher_better" needs every range to have only a lower bound`);
    }
  };
  const checkRanges = (ranges: Range[], err: (msg: string) => void) => {
    ranges.forEach((r, i) => {
      const at = `ranges[${i}]`;
      r.ancestry ??= "all";
      if (!popIds.has(r.ancestry)) err(`${at}: unknown ancestry "${r.ancestry}" (see data/populations.yaml)`);
      if (r.ancestry !== "all" && !r.note) err(`${at}: ancestry-specific range needs a note with context`);
      const { min, max } = r.optimal;
      if (min === null && max === null) err(`${at}: optimal needs at least one bound`);
      if (min !== null && max !== null && min > max) err(`${at}: optimal.min > optimal.max`);
      if (r.age.min !== null && r.age.max !== null && r.age.min > r.age.max) err(`${at}: age.min > age.max`);
      if (r.elite) {
        const e = r.elite;
        if (e.min === null && e.max === null) err(`${at}: elite needs at least one bound`);
        if (e.min !== null && e.max !== null && e.min > e.max) err(`${at}: elite.min > elite.max`);
        if (min !== null && (e.min === null || e.min < min)) err(`${at}: elite.min must sit inside the optimal range`);
        if (max !== null && (e.max === null || e.max > max)) err(`${at}: elite.max must sit inside the optimal range`);
        if (min === null && e.min !== null) err(`${at}: elite.min needs an optimal lower bound (keep the optimal shape)`);
        if (max === null && e.max !== null) err(`${at}: elite.max needs an optimal upper bound (keep the optimal shape)`);
        if (e.min === min && e.max === max) err(`${at}: elite must be stricter than optimal on at least one side`);
      }
      if (r.abnormal && !r.abnormal.low && !r.abnormal.high) err(`${at}: abnormal needs low or high`);
      if (r.abnormal?.low) {
        const low = r.abnormal.low;
        if (min === null) err(`${at}: abnormal.low needs an optimal lower bound`);
        else if ("lt" in low ? low.lt > min : low.lte >= min) err(`${at}: abnormal.low overlaps the optimal range`);
      }
      if (r.abnormal?.high) {
        const high = r.abnormal.high;
        if (max === null) err(`${at}: abnormal.high needs an optimal upper bound`);
        else if ("gt" in high ? high.gt < max : high.gte <= max) err(`${at}: abnormal.high overlaps the optimal range`);
      }
    });
    // Age bands must not overlap for the same ancestry and sex.
    for (const key of new Set(ranges.map((r) => `${r.ancestry ?? "all"}|${r.sex}`))) {
      const [ancestry, sex] = key.split("|");
      const bands = ranges
        .filter((r) => (r.ancestry ?? "all") === ancestry && r.sex === sex)
        .map((r) => [r.age.min ?? 0, r.age.max ?? Infinity]);
      bands.sort((x, y) => x[0] - y[0]);
      for (let i = 1; i < bands.length; i++) {
        if (bands[i][0] <= bands[i - 1][1]) err(`overlapping age bands for ancestry "${ancestry}", sex "${sex}"`);
      }
    }
  };

  for (const file of globSync("data/biomarkers/*/*.yaml").sort()) {
    const b = parse(readFileSync(file, "utf8")) as Biomarker;
    const err = (msg: string) => errors.push(`${file}: ${msg}`);

    if (!validateBiomarker(b)) {
      for (const e of validateBiomarker.errors ?? []) err(`${e.instancePath || "/"} ${e.message}`);
      continue;
    }
    if (basename(file, ".yaml") !== b.id) err(`id "${b.id}" must match the file name`);
    if (basename(dirname(file)) !== b.category) err(`category "${b.category}" must match the folder`);
    if (!catIds.has(b.category)) err(`unknown category "${b.category}" (see data/categories.yaml)`);
    if (seenId.has(b.id)) err(`duplicate id, also in ${seenId.get(b.id)}`);
    if (seenCode.has(b.code)) err(`duplicate code, also in ${seenCode.get(b.code)}`);
    seenId.set(b.id, file);
    seenCode.set(b.code, file);
    if (b.loinc) {
      if (seenLoinc.has(b.loinc)) err(`duplicate LOINC ${b.loinc}, also in ${seenLoinc.get(b.loinc)}`);
      seenLoinc.set(b.loinc, file);
    }
    if (b.si) {
      if (b.si.unit === b.unit) err(`si.unit must differ from unit "${b.unit}"`);
      if ((b.si.factor === undefined) === (b.si.formula === undefined)) {
        err(`si needs exactly one of factor or formula`);
      }
      if (b.si.formula === "hba1c-ngsp-to-ifcc" && (b.unit !== "%" || b.si.unit !== "mmol/mol")) {
        err(`formula "hba1c-ngsp-to-ifcc" requires unit "%" and si.unit "mmol/mol"`);
      }
    }
    const kind = categories.find((cat) => cat.id === b.category)?.kind;
    if (kind === "biomarker" && !b.specimen) err(`specimen is required for a laboratory biomarker`);
    if (kind === "metric" && b.specimen) err(`specimen does not apply to a non-blood longevity metric`);
    if (b.fasting?.hours && b.fasting.hours.max !== null && b.fasting.hours.min > b.fasting.hours.max) {
      err(`fasting.hours.min > fasting.hours.max`);
    }
    checkNamesAndDirection(file, b, err);
    checkRanges(b.ranges, err);
    biomarkers.push(b);
    biomarkerById.set(b.id, b);
  }

  for (const file of globSync("data/calculations/*/*.yaml").sort()) {
    const c = parse(readFileSync(file, "utf8")) as Calculation;
    const err = (msg: string) => errors.push(`${file}: ${msg}`);

    if (!validateCalculation(c)) {
      for (const e of validateCalculation.errors ?? []) err(`${e.instancePath || "/"} ${e.message}`);
      continue;
    }
    if (basename(file, ".yaml") !== c.id) err(`id "${c.id}" must match the file name`);
    if (basename(dirname(file)) !== c.category) err(`category "${c.category}" must match the folder`);
    if (!catIds.has(c.category)) err(`unknown category "${c.category}" (see data/categories.yaml)`);
    if (seenId.has(c.id)) err(`duplicate id, also in ${seenId.get(c.id)}`);
    if (seenCode.has(c.code)) err(`duplicate code, also in ${seenCode.get(c.code)}`);
    seenId.set(c.id, file);
    seenCode.set(c.code, file);
    if (c.loinc) {
      if (seenLoinc.has(c.loinc)) err(`duplicate LOINC ${c.loinc}, also in ${seenLoinc.get(c.loinc)}`);
      seenLoinc.set(c.loinc, file);
    }

    const vars = new Set<string>(c.demographics ?? []);
    const seenAs = new Set<string>();
    for (const input of c.inputs) {
      const source = biomarkerById.get(input.ref);
      if (!source) err(`inputs: unknown biomarker "${input.ref}"`);
      else if (source.unit !== input.unit) {
        err(`inputs: "${input.ref}" has unit "${source.unit}", not "${input.unit}"`);
      }
      if (seenAs.has(input.as)) err(`inputs: duplicate variable name "${input.as}"`);
      seenAs.add(input.as);
      vars.add(input.as);
    }
    const formulaError = validateFormula(c.formula, vars);
    if (formulaError) err(`formula: ${formulaError}`);
    checkNamesAndDirection(file, c, err);
    checkRanges(c.ranges, err);
    calculations.push(c);
  }

  const abbreviationOwner = new Map<string, string>();
  const labelOwner = new Map<string, string>();
  for (const l of labels.filter((x) => x.kind === "abbreviation")) {
    const owner = abbreviationOwner.get(l.value);
    if (owner && owner !== l.id) errors.push(`${l.file}: abbreviation "${l.value}" is also the abbreviation of "${owner}"`);
    abbreviationOwner.set(l.value, l.id);
  }
  for (const l of labels.filter((x) => x.kind !== "abbreviation")) {
    const key = normalizeName(l.value);
    const owner = labelOwner.get(key);
    if (owner && owner !== l.id) errors.push(`${l.file}: ${l.kind} "${l.value}" is also a name or alias of "${owner}"`);
    labelOwner.set(key, l.id);
  }
  for (const l of labels.filter((x) => x.kind !== "abbreviation")) {
    for (const [abbr, owner] of abbreviationOwner) {
      if (owner !== l.id && normalizeName(abbr) === normalizeName(l.value)) {
        errors.push(`${l.file}: ${l.kind} "${l.value}" matches the abbreviation of "${owner}"`);
      }
    }
  }

  if (errors.length) {
    console.error(`\n${errors.length} validation error(s):\n  ${errors.join("\n  ")}\n`);
    process.exit(1);
  }

  const order = new Map(categories.map((c, i) => [c.id, i]));
  biomarkers.sort(
    (a, b) =>
      order.get(a.category)! - order.get(b.category)! ||
      a.abbreviation.localeCompare(b.abbreviation, "en", { sensitivity: "base" }),
  );
  calculations.sort(
    (a, b) =>
      order.get(a.category)! - order.get(b.category)! ||
      a.abbreviation.localeCompare(b.abbreviation, "en", { sensitivity: "base" }),
  );
  return { categories, populations, biomarkers, calculations };
}

// ─── Outputs ──────────────────────────────────────────────────────────────

const pkgVersion = () => JSON.parse(readFileSync("package.json", "utf8")).version as string;

export function toJsonDoc(
  categories: Category[],
  populations: Population[],
  biomarkers: Biomarker[],
  calculations: Calculation[],
) {
  return {
    name: "longevity-ranges",
    version: pkgVersion(),
    homepage: `https://github.com/${REPO}`,
    license: "CC-BY-4.0",
    disclaimer: DISCLAIMER,
    categories,
    populations,
    biomarkers: biomarkers.map((b) => ({
      ...b,
      loinc: b.loinc ?? null,
      ranges: b.ranges.map((r) => ({
        ...r,
        ...(b.si
          ? { optimal_si: { min: toSiValue(b.si, r.optimal.min), max: toSiValue(b.si, r.optimal.max) } }
          : {}),
        ...(b.si && r.elite
          ? { elite_si: { min: toSiValue(b.si, r.elite.min), max: toSiValue(b.si, r.elite.max) } }
          : {}),
      })),
    })),
    calculations: calculations.map((c) => ({ ...c, loinc: c.loinc ?? null })),
  };
}

export function toJson(
  categories: Category[],
  populations: Population[],
  biomarkers: Biomarker[],
  calculations: Calculation[],
): string {
  return JSON.stringify(toJsonDoc(categories, populations, biomarkers, calculations), null, 2) + "\n";
}

const csvCell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const ABNORMAL_COLUMNS = ["abnormal_low", "abnormal_high", "abnormal_citation", "abnormal_urls", "abnormal_quote"];
const abnormalCells = (r: Range) => {
  if (!r.abnormal) return [null, null, null, null, null];
  const { low, high } = abnormalLabel(r.abnormal);
  return [low, high, r.abnormal.source.citation, r.abnormal.source.urls.join(" "), r.abnormal.source.quote];
};

const ELITE_COLUMNS = ["elite_min", "elite_max", "elite_basis", "elite_citation", "elite_urls", "elite_quote"];
const eliteCells = (r: Range) => {
  if (!r.elite) return [null, null, null, null, null, null];
  const e = r.elite;
  return [e.min, e.max, e.basis, e.source.citation, e.source.urls.join(" "), e.source.quote];
};

export function toCsv(biomarkers: Biomarker[]): string {
  const header = [
    "id", "code", "name_en", "name_fr", "abbreviation", "category", "unit", "si_unit",
    "sex", "ancestry", "age_min", "age_max", "optimal_min", "optimal_max", "optimal_si_min", "optimal_si_max",
    "basis", "citation", "urls", "quote", "accessed",
    "aliases_en", "aliases_fr", "specimen", "fasting", "fasting_hours_min", "fasting_hours_max", "direction",
    ...ABNORMAL_COLUMNS,
    ...ELITE_COLUMNS,
  ];
  const lines = [header.join(",")];
  for (const b of biomarkers) {
    for (const r of b.ranges) {
      lines.push(
        [
          b.id, b.code, b.name.en, b.name.fr, b.abbreviation, b.category, b.unit, b.si?.unit ?? null,
          r.sex, r.ancestry, r.age.min, r.age.max, r.optimal.min, r.optimal.max,
          b.si ? toSiValue(b.si, r.optimal.min) : null, b.si ? toSiValue(b.si, r.optimal.max) : null,
          r.basis, r.source.citation, r.source.urls.join(" "), r.source.quote ?? null, r.source.accessed ?? null,
          b.aliases.en.join(" | "), b.aliases.fr.join(" | "), b.specimen?.join(" ") ?? null,
          b.fasting?.status ?? null, b.fasting?.hours?.min ?? null, b.fasting?.hours?.max ?? null, b.direction,
          ...abnormalCells(r),
          ...eliteCells(r),
        ].map(csvCell).join(","),
      );
    }
  }
  return lines.join("\n") + "\n";
}

export function toCalculationsCsv(calculations: Calculation[]): string {
  const header = [
    "id", "code", "name_en", "name_fr", "abbreviation", "category", "unit", "inputs", "formula",
    "sex", "ancestry", "age_min", "age_max", "optimal_min", "optimal_max",
    "basis", "citation", "urls", "quote", "accessed",
    "formula_citation", "formula_urls", "formula_quote", "formula_accessed",
    "aliases_en", "aliases_fr", "direction",
    ...ABNORMAL_COLUMNS,
    ...ELITE_COLUMNS,
  ];
  const lines = [header.join(",")];
  for (const c of calculations) {
    for (const r of c.ranges) {
      lines.push(
        [
          c.id, c.code, c.name.en, c.name.fr, c.abbreviation, c.category, c.unit,
          c.inputs.map((i) => `${i.as}=${i.ref} (${i.unit})`).join("; "), c.formula,
          r.sex, r.ancestry, r.age.min, r.age.max, r.optimal.min, r.optimal.max,
          r.basis, r.source.citation, r.source.urls.join(" "), r.source.quote ?? null, r.source.accessed ?? null,
          c.formula_source.citation, c.formula_source.urls.join(" "), c.formula_source.quote, c.formula_source.accessed,
          c.aliases.en.join(" | "), c.aliases.fr.join(" | "), c.direction,
          ...abnormalCells(r),
          ...eliteCells(r),
        ].map(csvCell).join(","),
      );
    }
  }
  return lines.join("\n") + "\n";
}

// ─── FHIR R4 export ───────────────────────────────────────────────────────

const UCUM_MAP: Record<string, string> = {
  "mg/dL": "mg/dL",
  "mg/L": "mg/L",
  "g/dL": "g/dL",
  "g/L": "g/L",
  "pg/mL": "pg/mL",
  "ng/mL": "ng/mL",
  "ng/dL": "ng/dL",
  "µg/dL": "ug/dL",
  "µg/L": "ug/L",
  "µg/mL": "ug/mL",
  "mmol/L": "mmol/L",
  "µmol/L": "umol/L",
  "nmol/L": "nmol/L",
  "pmol/L": "pmol/L",
  "mIU/mL": "m[IU]/mL",
  "µIU/mL": "u[IU]/mL",
  "mIU/L": "m[IU]/L",
  "IU/L": "IU/L",
  "U/L": "U/L",
  "10^3/µL": "10*3/uL",
  "10^6/µL": "10*6/uL",
  "fL": "fL",
  "pg": "pg",
  "%": "%",
  "ratio": "1",
  "mL/min/1.73m²": "mL/min/{1.73_m2}",
};

function ucumQuantity(value: number, unit: string): Record<string, unknown> {
  const code = UCUM_MAP[unit];
  return code
    ? { value, unit, system: "http://unitsofmeasure.org", code }
    : { value, unit };
}

function sourceExtension(s: Source): Record<string, unknown> {
  return {
    url: `${FHIR_BASE}/source`,
    extension: [
      { url: "citation", valueString: s.citation },
      ...s.urls.map((u) => ({ url: "url", valueUrl: u })),
      { url: "quote", valueString: s.quote },
      { url: "accessed", valueDate: s.accessed },
    ],
  };
}

export function toFhir(biomarkers: Biomarker[], populations: Population[]): string {
  const popName = new Map(populations.map((p) => [p.id, p.name.en]));
  const version = pkgVersion();
  const bundle = {
    resourceType: "Bundle",
    type: "collection",
    meta: {
      tag: [
        {
          system: `https://github.com/${REPO}/dataset`,
          code: "longevity-ranges",
          display: `Longevity Ranges ${version}`,
        },
      ],
    },
    extension: [{ url: `${FHIR_BASE}/disclaimer`, valueString: DISCLAIMER }],
    entry: biomarkers.map((b) => {
      const coding = [] as Record<string, unknown>[];
      if (b.loinc) coding.push({ system: "http://loinc.org", code: b.loinc, display: b.name.en });
      coding.push({
        system: `https://github.com/${REPO}/CodeSystem/biomarkers`,
        code: b.code,
        display: b.name.en,
      });
      return {
        resource: {
          resourceType: "ObservationDefinition",
          id: b.id,
          status: "active",
          experimental: true,
          publisher: "Biokub",
          title: b.name.en,
          ...(b.description ? { description: b.description } : {}),
          code: { coding, text: b.name.en },
          qualifiedInterval: b.ranges.map((r) => {
            const range: Record<string, unknown> = {};
            if (r.optimal.min !== null) range.low = ucumQuantity(r.optimal.min, b.unit);
            if (r.optimal.max !== null) range.high = ucumQuantity(r.optimal.max, b.unit);
            const ageQty = (value: number) => ({
              value,
              unit: "years",
              system: "http://unitsofmeasure.org",
              code: "a",
            });
            const age: Record<string, unknown> = {};
            if (r.age.min !== null) age.low = ageQty(r.age.min);
            if (r.age.max !== null) age.high = ageQty(r.age.max);
            const extension = [sourceExtension(r.source)];
            if (r.note) extension.push({ url: `${FHIR_BASE}/note`, valueString: r.note });
            if (r.elite) {
              const valueRange: Record<string, unknown> = {};
              if (r.elite.min !== null) valueRange.low = ucumQuantity(r.elite.min, b.unit);
              if (r.elite.max !== null) valueRange.high = ucumQuantity(r.elite.max, b.unit);
              extension.push({
                url: `${FHIR_BASE}/elite`,
                extension: [{ url: "range", valueRange }, sourceExtension(r.elite.source)],
              });
            }
            return {
              category: {
                coding: [{ system: `https://github.com/${REPO}/CodeSystem/basis`, code: r.basis, display: r.basis }],
              },
              ...(r.sex !== "all" ? { gender: r.sex } : {}),
              ...(r.age.min !== null || r.age.max !== null ? { age } : {}),
              ...(r.ancestry !== "all"
                ? { appliesTo: [{ text: popName.get(r.ancestry) ?? r.ancestry }] }
                : {}),
              range,
              extension,
            };
          }),
        },
      };
    }),
  };
  return JSON.stringify(bundle, null, 2) + "\n";
}

// ─── README blocks ────────────────────────────────────────────────────────

export const BASIS_LABEL: Record<Basis, string> = {
  longevity: "🟢&nbsp;Longevity",
  functional: "🔵&nbsp;Functional",
  "lab-reference": "⚪&nbsp;Lab&nbsp;reference",
};

const md = (s: string) => s.replace(/\|/g, "\\|");

export function formatOptimal({ min, max }: Range["optimal"]): string {
  if ((min === null || min === 0) && max !== null) return `≤&nbsp;${max}`;
  if (max === null && min !== null) return `≥&nbsp;${min}`;
  return `${min}&nbsp;–&#8288;&nbsp;${max}`; // word joiner: no line break after the dash
}

export function formatAppliesTo(r: Range, populations?: Map<string, Population>): string {
  const who = { all: "All adults", male: "Men", female: "Women" }[r.sex];
  const { min, max } = r.age;
  let base: string;
  if (min === null && max === null) base = who;
  else {
    const age = max === null ? `${min}+&nbsp;y` : min === null ? `≤&nbsp;${max}&nbsp;y` : `${min}–${max}&nbsp;y`;
    base = `${r.sex === "all" ? "All" : who}, ${age}`;
  }
  const ancestry = r.ancestry && r.ancestry !== "all" ? populations?.get(r.ancestry)?.name.en ?? r.ancestry : null;
  return ancestry ? `${ancestry} · ${base}` : base;
}

function urlLabel(url: string): string {
  let m = url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/);
  if (m) return `PubMed ${m[1]}`;
  m = url.match(/\/pmc\/articles\/(PMC\d+)/);
  if (m) return m[1];
  return new URL(url).hostname.replace(/^www\./, "");
}

const slug = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");

interface Ref { n: number; citation: string; urls: string[] }

function collectRefs(biomarkers: Biomarker[], calculations: Calculation[]): { refs: Ref[]; refOf: (s: Source) => number } {
  const byKey = new Map<string, Ref>();
  const key = (s: Source) => `${s.citation}|${s.urls.join(" ")}`;
  const add = (s: Source) => {
    if (!byKey.has(key(s))) byKey.set(key(s), { n: byKey.size + 1, citation: s.citation, urls: s.urls });
  };
  for (const b of biomarkers) for (const r of b.ranges) add(r.source);
  for (const c of calculations) {
    add(c.formula_source);
    for (const r of c.ranges) add(r.source);
  }
  return { refs: [...byKey.values()], refOf: (s) => byKey.get(key(s))!.n };
}

export function readmeBlocks(
  categories: Category[],
  populations: Population[],
  biomarkers: Biomarker[],
  calculations: Calculation[],
): Record<string, string> {
  const popMap = new Map(populations.map((p) => [p.id, p]));
  const allRanges = [...biomarkers.flatMap((b) => b.ranges), ...calculations.flatMap((c) => c.ranges)];
  const rangeCount = allRanges.length;
  const { refs, refOf } = collectRefs(biomarkers, calculations);
  const inCat = (c: Category) => biomarkers.filter((b) => b.category === c.id);
  const count = (basis: Basis) => allRanges.filter((r) => r.basis === basis).length;
  const bioCats = categories.filter((c) => c.kind === "biomarker" && inCat(c).length);
  const metricCats = categories.filter((c) => c.kind === "metric" && inCat(c).length);
  const bloodBiomarkers = biomarkers.filter((b) => categories.find((c) => c.id === b.category)?.kind === "biomarker");
  const metrics = biomarkers.filter((b) => categories.find((c) => c.id === b.category)?.kind === "metric");
  const bioRanges = bloodBiomarkers.flatMap((b) => b.ranges);
  const metricRanges = metrics.flatMap((b) => b.ranges);
  const calcRangeCount = calculations.reduce((n, c) => n + c.ranges.length, 0);

  const badges = [
    `[![Biomarkers](https://img.shields.io/badge/biomarkers-${bloodBiomarkers.length}-2f855a)](#biomarkers)`,
    `[![Longevity metrics](https://img.shields.io/badge/longevity%20metrics-${metrics.length}-6b46c1)](#longevity-metrics)`,
    `[![Ranges](https://img.shields.io/badge/ranges-${rangeCount}-2b6cb0)](#the-ranges)`,
    ...(calculations.length
      ? [`[![Calculations](https://img.shields.io/badge/calculations-${calculations.length}-805ad5)](#derived-calculations)`]
      : []),
    `[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)](LICENSE-DATA)`,
    `[![Code: MIT](https://img.shields.io/badge/code-MIT-lightgrey)](LICENSE)`,
    `[![CI](https://github.com/${REPO}/actions/workflows/ci.yml/badge.svg)](https://github.com/${REPO}/actions/workflows/ci.yml)`,
  ].join("\n");

  const indexRows = (cats: Category[]) =>
    cats.map((c) => {
      const bs = inCat(c);
      return `| [${md(c.name.en)}](#${slug(c.name.en)}) | ${bs.length} | ${bs.reduce((n, b) => n + b.ranges.length, 0)} |`;
    });
  const index = [
    "**Biomarkers**",
    "",
    "| Category | Biomarkers | Ranges |",
    "| :-- | --: | --: |",
    ...indexRows(bioCats),
    `| **Subtotal biomarkers** | **${bloodBiomarkers.length}** | **${bioRanges.length}** |`,
    "",
    "**Longevity metrics**",
    "",
    "| Category | Longevity metrics | Ranges |",
    "| :-- | --: | --: |",
    ...indexRows(metricCats),
    `| **Subtotal longevity metrics** | **${metrics.length}** | **${metricRanges.length}** |`,
    ...(calculations.length
      ? [
          "",
          "**Derived calculations**",
          "",
          "| Calculation set | Ranges |",
          "| :-- | --: |",
          `| [Derived calculations](#derived-calculations) | ${calcRangeCount} |`,
        ]
      : []),
    "",
    `**Total: ${biomarkers.length} entries (${bloodBiomarkers.length} biomarkers, ${metrics.length} longevity metrics), ${rangeCount} ranges.**`,
  ].join("\n");

  const tableFor = (c: Category, label: "Biomarker" | "Metric") => {
    const rows = inCat(c).flatMap((b) =>
      b.ranges.map((r, i) => {
        const name =
          i === 0
            ? `[**${md(b.abbreviation)}**](https://github.com/${REPO}/blob/main/data/biomarkers/${b.category}/${b.id}.yaml)<br><sub>${md(b.name.en)}</sub>`
            : "";
        const unit = `${md(b.unit)}${b.si ? `<br><sub>SI: ${md(b.si.unit)}</sub>` : ""}`;
        return `| ${name} | **${formatOptimal(r.optimal)}** | ${unit} | ${formatAppliesTo(r, popMap)} | ${BASIS_LABEL[r.basis]} | [${refOf(r.source)}](#ref-${refOf(r.source)}) |`;
      }),
    );
    return [
      `#### ${c.name.en}`,
      "",
      `| ${label} | Optimal | Unit | Applies to | Basis | Source |`,
      "| :-- | :-: | :-- | :-- | :-- | :-: |",
      ...rows,
    ].join("\n");
  };

  const tables = [
    "### Biomarkers",
    "",
    bioCats.map((c) => tableFor(c, "Biomarker")).join("\n\n"),
    "",
    "### Longevity metrics",
    "",
    "Non-blood measures, not diagnostic laboratory tests.",
    "",
    metricCats.map((c) => tableFor(c, "Metric")).join("\n\n"),
  ].join("\n");

  const calculationsBlock = calculations.length
    ? [
        "### Derived calculations",
        "",
        "| Calculation | Formula | Optimal | Unit | Applies to | Basis | Source |",
        "| :-- | :-- | :-: | :-- | :-- | :-- | :-: |",
        ...calculations.flatMap((c) =>
          c.ranges.map((r, i) => {
            const name =
              i === 0
                ? `[**${md(c.abbreviation)}**](https://github.com/${REPO}/blob/main/data/calculations/${c.category}/${c.id}.yaml)<br><sub>${md(c.name.en)}</sub>`
                : "";
            const inputs = c.inputs.map((x) => `${x.as} ← \`${x.ref}\` (${x.unit})`).join(", ");
            const formula =
              i === 0
                ? `\`${md(c.formula)}\`<br><sub>${md(inputs)} · [${refOf(c.formula_source)}](#ref-${refOf(c.formula_source)})</sub>`
                : "";
            return `| ${name} | ${formula} | **${formatOptimal(r.optimal)}** | ${md(c.unit)} | ${formatAppliesTo(r, popMap)} | ${BASIS_LABEL[r.basis]} | [${refOf(r.source)}](#ref-${refOf(r.source)}) |`;
          }),
        ),
      ].join("\n")
    : "";

  const references = refs
    .map((r) => {
      const links = r.urls.map((u) => `[${urlLabel(u)}](${u})`).join(" · ");
      return `${r.n}. <a id="ref-${r.n}"></a>${md(r.citation)}${links ? ` · ${links}` : ""}`;
    })
    .join("\n");

  const noLinkRanges = allRanges.filter((r) => r.source.urls.length === 0).length;
  const noLoinc = biomarkers.filter((b) => !b.loinc);
  const bioNoLoinc = bloodBiomarkers.filter((b) => !b.loinc);
  const metricNoLoinc = metrics.filter((b) => !b.loinc);
  const withSi = bloodBiomarkers.filter((b) => b.si).length;
  const list = (bs: { id: string }[]) => bs.map((b) => `\`${b.id}\``).join(", ");
  const ancestryRows = allRanges.filter((r) => r.ancestry !== "all").length;
  const gaps = [
    `- **Basis mix:** ${count("longevity")} ranges 🟢 longevity, ${count("functional")} 🔵 functional, ${count("lab-reference")} ⚪ lab reference. Moving lab-reference rows to outcome-based targets is the main open work.`,
    noLinkRanges
      ? `- **Source links:** ${noLinkRanges} of ${rangeCount} ranges cite a source without a direct link yet.`
      : `- **Source links:** all ${rangeCount} ranges link to at least one source. Some publishers block automated link checkers, so a link that fails in a script may still open in a browser.`,
    `- **LOINC:** ${bloodBiomarkers.length - bioNoLoinc.length} of ${bloodBiomarkers.length} biomarkers and ${metrics.length - metricNoLoinc.length} of ${metrics.length} longevity metrics carry a LOINC code.${noLoinc.length ? ` Missing: ${list(noLoinc)}.` : ""}${noLoinc.some((b) => b.id === "ala" || b.id === "gla") ? " Alpha-linolenic and gamma-linolenic acid as % of total blood fatty acids have no matching LOINC term (LOINC only has entitic-substance RBC and serum/plasma molar terms)." : ""}`,
    `- **Units:** ${withSi} of ${bloodBiomarkers.length} biomarkers include a sourced SI conversion; the rest are reported in conventional US units only.`,
    `- **Calculations:** ${calculations.length} derived calculation${calculations.length === 1 ? "" : "s"} with a sourced formula.`,
    `- **Ancestry:** ${ancestryRows} ancestry-specific range${ancestryRows === 1 ? "" : "s"} among ${populations.length} declared populations (see data/populations.yaml).`,
  ].join("\n");

  return { badges, index, tables, calculations: calculationsBlock, references, gaps };
}

export function applyBlocks(readme: string, blocks: Record<string, string>): string {
  let out = readme;
  for (const [name, body] of Object.entries(blocks)) {
    const re = new RegExp(`(<!-- generated:${name}:start -->)[\\s\\S]*?(<!-- generated:${name}:end -->)`);
    if (!re.test(out)) throw new Error(`README is missing the generated:${name} markers`);
    out = out.replace(re, `$1\n${body}\n$2`);
  }
  return out;
}

export function render() {
  const { categories, populations, biomarkers, calculations } = load();
  const doc = toJsonDoc(categories, populations, biomarkers, calculations);
  const calcModule = toCalculationModule(calculations);
  return {
    biomarkers,
    calculations,
    files: {
      [JSON_PATH]: JSON.stringify(doc, null, 2) + "\n",
      [CSV_PATH]: toCsv(biomarkers),
      [CALC_CSV_PATH]: toCalculationsCsv(calculations),
      [FHIR_PATH]: toFhir(biomarkers, populations),
      [CALC_JS_PATH]: calcModule.js,
      [CALC_DTS_PATH]: calcModule.dts,
      [EXPLORER_PATH]: toExplorer(
        doc,
        calcModule.js,
        Object.fromEntries(calculations.map((c) => [c.id, calculationFunctionName(c.id)])),
      ),
      [README_PATH]: applyBlocks(
        readFileSync(README_PATH, "utf8"),
        readmeBlocks(categories, populations, biomarkers, calculations),
      ),
    } as Record<string, string>,
  };
}
