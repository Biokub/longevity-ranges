import { globSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { parse } from "yaml";

export type Sex = "all" | "male" | "female";
export type Basis = "longevity" | "functional" | "lab-reference";
type Bound = number | null;

export interface Range {
  sex: Sex;
  age: { min: Bound; max: Bound };
  optimal: { min: Bound; max: Bound };
  basis: Basis;
  source: { citation: string; urls: string[]; quote: string; accessed: string };
  note?: string;
}
export interface Biomarker {
  id: string;
  code: string;
  name: { en: string; fr: string };
  abbreviation: string;
  category: string;
  unit: string;
  loinc?: string | null;
  description?: string;
  ranges: Range[];
}
export interface Category {
  id: string;
  name: { en: string; fr: string };
}

export const REPO = "Biokub/longevity-ranges";
export const JSON_PATH = "dist/longevity-ranges.json";
export const CSV_PATH = "dist/longevity-ranges.csv";
export const README_PATH = "README.md";

// ─── Load & validate ──────────────────────────────────────────────────────

export function load(): { categories: Category[]; biomarkers: Biomarker[] } {
  const errors: string[] = [];
  const categories = parse(readFileSync("data/categories.yaml", "utf8")) as Category[];
  const catIds = new Set(categories.map((c) => c.id));

  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats.default(ajv);
  const validate = ajv.compile(JSON.parse(readFileSync("schema/biomarker.schema.json", "utf8")));

  const biomarkers: Biomarker[] = [];
  const seenId = new Map<string, string>();
  const seenCode = new Map<string, string>();
  const seenLoinc = new Map<string, string>();

  for (const file of globSync("data/biomarkers/*/*.yaml").sort()) {
    const b = parse(readFileSync(file, "utf8")) as Biomarker;
    const err = (msg: string) => errors.push(`${file}: ${msg}`);

    if (!validate(b)) {
      for (const e of validate.errors ?? []) err(`${e.instancePath || "/"} ${e.message}`);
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

    b.ranges.forEach((r, i) => {
      const at = `ranges[${i}]`;
      const { min, max } = r.optimal;
      if (min === null && max === null) err(`${at}: optimal needs at least one bound`);
      if (min !== null && max !== null && min > max) err(`${at}: optimal.min > optimal.max`);
      if (r.age.min !== null && r.age.max !== null && r.age.min > r.age.max) err(`${at}: age.min > age.max`);
    });

    // Age bands must not overlap for the same sex.
    for (const sex of ["all", "male", "female"] as const) {
      const bands = b.ranges.filter((r) => r.sex === sex).map((r) => [r.age.min ?? 0, r.age.max ?? Infinity]);
      bands.sort((x, y) => x[0] - y[0]);
      for (let i = 1; i < bands.length; i++) {
        if (bands[i][0] <= bands[i - 1][1]) err(`overlapping age bands for sex "${sex}"`);
      }
    }
    biomarkers.push(b);
  }

  if (errors.length) {
    console.error(`\n${errors.length} validation error(s):\n  ${errors.join("\n  ")}\n`);
    process.exit(1);
  }

  const order = new Map(categories.map((c, i) => [c.id, i]));
  biomarkers.sort((a, b) => order.get(a.category)! - order.get(b.category)! || a.abbreviation.localeCompare(b.abbreviation, "en", { sensitivity: "base" }));
  return { categories, biomarkers };
}

// ─── Outputs ──────────────────────────────────────────────────────────────

const pkgVersion = () => JSON.parse(readFileSync("package.json", "utf8")).version as string;

export function toJson(categories: Category[], biomarkers: Biomarker[]): string {
  const doc = {
    name: "longevity-ranges",
    version: pkgVersion(),
    homepage: `https://github.com/${REPO}`,
    license: "CC-BY-4.0",
    disclaimer: "Educational reference for adults. Not medical advice.",
    categories,
    biomarkers: biomarkers.map((b) => ({ ...b, loinc: b.loinc ?? null })),
  };
  return JSON.stringify(doc, null, 2) + "\n";
}

const csvCell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function toCsv(biomarkers: Biomarker[]): string {
  const header = [
    "id", "code", "name_en", "name_fr", "abbreviation", "category", "unit",
    "sex", "age_min", "age_max", "optimal_min", "optimal_max", "basis", "citation", "urls", "quote", "accessed",
  ];
  const lines = [header.join(",")];
  for (const b of biomarkers) {
    for (const r of b.ranges) {
      lines.push(
        [
          b.id, b.code, b.name.en, b.name.fr, b.abbreviation, b.category, b.unit,
          r.sex, r.age.min, r.age.max, r.optimal.min, r.optimal.max, r.basis,
          r.source.citation, r.source.urls.join(" "), r.source.quote ?? null, r.source.accessed ?? null,
        ].map(csvCell).join(","),
      );
    }
  }
  return lines.join("\n") + "\n";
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

export function formatAppliesTo(r: Range): string {
  const who = { all: "All adults", male: "Men", female: "Women" }[r.sex];
  const { min, max } = r.age;
  if (min === null && max === null) return who;
  const age = max === null ? `${min}+&nbsp;y` : min === null ? `≤&nbsp;${max}&nbsp;y` : `${min}–${max}&nbsp;y`;
  return `${r.sex === "all" ? "All" : who}, ${age}`;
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

function collectRefs(biomarkers: Biomarker[]): { refs: Ref[]; refOf: (r: Range) => number } {
  const byKey = new Map<string, Ref>();
  const key = (r: Range) => `${r.source.citation}|${r.source.urls.join(" ")}`;
  for (const b of biomarkers) {
    for (const r of b.ranges) {
      if (!byKey.has(key(r))) byKey.set(key(r), { n: byKey.size + 1, citation: r.source.citation, urls: r.source.urls });
    }
  }
  return { refs: [...byKey.values()], refOf: (r) => byKey.get(key(r))!.n };
}

export function readmeBlocks(categories: Category[], biomarkers: Biomarker[]): Record<string, string> {
  const rangeCount = biomarkers.reduce((n, b) => n + b.ranges.length, 0);
  const { refs, refOf } = collectRefs(biomarkers);
  const inCat = (c: Category) => biomarkers.filter((b) => b.category === c.id);
  const count = (basis: Basis) => biomarkers.flatMap((b) => b.ranges).filter((r) => r.basis === basis).length;

  const badges = [
    `[![Biomarkers](https://img.shields.io/badge/biomarkers-${biomarkers.length}-2f855a)](#the-ranges)`,
    `[![Ranges](https://img.shields.io/badge/ranges-${rangeCount}-2b6cb0)](#the-ranges)`,
    `[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)](LICENSE-DATA)`,
    `[![Code: MIT](https://img.shields.io/badge/code-MIT-lightgrey)](LICENSE)`,
    `[![CI](https://github.com/${REPO}/actions/workflows/ci.yml/badge.svg)](https://github.com/${REPO}/actions/workflows/ci.yml)`,
  ].join("\n");

  const index = [
    "| Category | Biomarkers | Ranges |",
    "| :-- | --: | --: |",
    ...categories
      .filter((c) => inCat(c).length)
      .map((c) => {
        const bs = inCat(c);
        return `| [${md(c.name.en)}](#${slug(c.name.en)}) | ${bs.length} | ${bs.reduce((n, b) => n + b.ranges.length, 0)} |`;
      }),
    `| **Total** | **${biomarkers.length}** | **${rangeCount}** |`,
  ].join("\n");

  const tables = categories
    .filter((c) => inCat(c).length)
    .map((c) => {
      const rows = inCat(c).flatMap((b) =>
        b.ranges.map((r, i) => {
          const loinc = b.loinc ? `<br><sub>[${b.loinc}](https://loinc.org/${b.loinc}/)</sub>` : "";
          const name = i === 0 ? `**${md(b.abbreviation)}**<br><sub>${md(b.name.en)}</sub>${loinc}` : "";
          return `| ${name} | **${formatOptimal(r.optimal)}** | ${md(b.unit)} | ${formatAppliesTo(r)} | ${BASIS_LABEL[r.basis]} | [${refOf(r)}](#ref-${refOf(r)}) |`;
        }),
      );
      return [
        `### ${c.name.en}`,
        "",
        "| Biomarker | Optimal | Unit | Applies to | Basis | Source |",
        "| :-- | :-: | :-- | :-- | :-- | :-: |",
        ...rows,
      ].join("\n");
    })
    .join("\n\n");

  const references = refs
    .map((r) => {
      const links = r.urls.map((u) => `[${urlLabel(u)}](${u})`).join(" · ");
      return `${r.n}. <a id="ref-${r.n}"></a>${md(r.citation)}${links ? ` · ${links}` : ""}`;
    })
    .join("\n");

  const noLink = biomarkers.filter((b) => b.ranges.some((r) => r.source.urls.length === 0));
  const noLinkRanges = biomarkers.flatMap((b) => b.ranges).filter((r) => r.source.urls.length === 0).length;
  const noLoinc = biomarkers.filter((b) => !b.loinc);
  const list = (bs: Biomarker[]) => bs.map((b) => `\`${b.id}\``).join(", ");
  const gaps = [
    `- **Basis mix:** ${count("longevity")} ranges 🟢 longevity, ${count("functional")} 🔵 functional, ${count("lab-reference")} ⚪ lab reference. Moving lab-reference rows to outcome-based targets is the main open work.`,
    noLinkRanges
      ? `- **Source links:** ${noLinkRanges} of ${rangeCount} ranges cite a source without a direct link yet: ${list(noLink)}.`
      : `- **Source links:** all ${rangeCount} ranges link to at least one source. Some publishers block automated link checkers, so a link that fails in a script may still open in a browser.`,
    `- **LOINC:** ${biomarkers.length - noLoinc.length} of ${biomarkers.length} biomarkers carry a LOINC code.${noLoinc.length ? ` Missing: ${list(noLoinc)}.` : ""}${noLoinc.some((b) => b.id === "ala" || b.id === "gla") ? " Alpha-linolenic and gamma-linolenic acid as % of total blood fatty acids have no matching LOINC term (LOINC only has entitic-substance RBC and serum/plasma molar terms)." : ""}`,
    `- **Units:** conventional US units only. SI conversions (mmol/L, nmol/L) are not included yet.`,
  ].join("\n");

  return { badges, index, tables, references, gaps };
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
  const { categories, biomarkers } = load();
  return {
    biomarkers,
    files: {
      [JSON_PATH]: toJson(categories, biomarkers),
      [CSV_PATH]: toCsv(biomarkers),
      [README_PATH]: applyBlocks(readFileSync(README_PATH, "utf8"), readmeBlocks(categories, biomarkers)),
    } as Record<string, string>,
  };
}
