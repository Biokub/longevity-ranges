import { load, type Biomarker, type Calculation, type Category, type Range, type Source } from "./lib.ts";

interface Flags {
  json: boolean;
  months: number;
  today: string;
}

interface RangeItem {
  kind: "biomarker" | "calculation";
  id: string;
  name: string;
  abbreviation: string;
  category: string;
  categoryName: string;
  file: string;
  rangeIndex: number;
  sex: Range["sex"];
  ancestry: string;
  age: string;
  bounds: string;
  unit: string;
  citation: string;
  urls: string[];
}

interface MissingItem {
  kind: "biomarker" | "metric" | "calculation";
  id: string;
  name: string;
  abbreviation: string;
  category: string;
  categoryName: string;
  file: string;
  issues?: string[];
}

interface StaleItem {
  kind: "biomarker" | "calculation";
  id: string;
  name: string;
  abbreviation: string;
  category: string;
  categoryName: string;
  file: string;
  sourceKind: "range" | "si" | "formula";
  rangeIndex?: number;
  accessed: string;
  ageDays: number;
  citation: string;
  urls: string[];
}

interface Report {
  generatedFor: string;
  staleMonths: number;
  staleCutoff: string;
  totals: Record<string, number>;
  labReference: RangeItem[];
  missingBiomarkerDescriptions: MissingItem[];
  missingLoinc: MissingItem[];
  missingSi: MissingItem[];
  calculationAndMetricInfo: MissingItem[];
  staleSources: StaleItem[];
}

function usage(): string {
  return [
    "Usage: npm run gaps -- [options]",
    "",
    "Options:",
    "  --json               Print the report as JSON instead of Markdown",
    "  --months <n>         Flag sources accessed more than n months ago (default: 12)",
    "  --today <YYYY-MM-DD> Override today's date for deterministic reports",
    "  -h, --help           Show this help",
  ].join("\n");
}

function parseFlags(argv: string[]): Flags | null {
  const flags: Flags = { json: false, months: 12, today: new Date().toISOString().slice(0, 10) };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") flags.json = true;
    else if (arg === "-h" || arg === "--help") return null;
    else if (arg === "--months" || arg.startsWith("--months=")) {
      const raw = arg.includes("=") ? arg.slice("--months=".length) : argv[++i];
      const value = Number(raw);
      if (!raw || !Number.isInteger(value) || value < 0) {
        throw new Error(`--months expects a non-negative integer, got "${raw ?? ""}"`);
      }
      flags.months = value;
    } else if (arg === "--today" || arg.startsWith("--today=")) {
      const raw = arg.includes("=") ? arg.slice("--today=".length) : argv[++i];
      if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw) || Number.isNaN(Date.parse(`${raw}T00:00:00Z`))) {
        throw new Error(`--today expects YYYY-MM-DD, got "${raw ?? ""}"`);
      }
      flags.today = raw;
    } else {
      throw new Error(`Unknown option "${arg}"\n\n${usage()}`);
    }
  }
  return flags;
}

function parseIsoDate(date: string): [number, number, number] {
  const [y, m, d] = date.split("-").map(Number);
  return [y, m, d];
}

function formatIsoDate(y: number, m: number, d: number): string {
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function subtractMonths(date: string, months: number): string {
  const [y, m, d] = parseIsoDate(date);
  const total = y * 12 + (m - 1) - months;
  const ny = Math.floor(total / 12);
  const nm = ((total % 12) + 12) % 12 + 1;
  const lastDay = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
  return formatIsoDate(ny, nm, Math.min(d, lastDay));
}

function daysBetween(earlier: string, later: string): number {
  const [ay, am, ad] = parseIsoDate(earlier);
  const [by, bm, bd] = parseIsoDate(later);
  return Math.floor((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

function ageLabel(r: Range): string {
  const { min, max } = r.age;
  if (min === null && max === null) return "all ages";
  if (min === null) return `≤${max} y`;
  if (max === null) return `${min}+ y`;
  return `${min}–${max} y`;
}

function boundsLabel(r: Range): string {
  const { min, max } = r.optimal;
  if (min === null) return `≤${max}`;
  if (max === null) return `≥${min}`;
  return `${min}–${max}`;
}

const bioFile = (b: Biomarker) => `data/biomarkers/${b.category}/${b.id}.yaml`;
const calcFile = (c: Calculation) => `data/calculations/${c.category}/${c.id}.yaml`;

function buildReport(flags: Flags): Report {
  const { categories, biomarkers, calculations } = load();
  const catById = new Map(categories.map((c) => [c.id, c]));
  const cutoff = subtractMonths(flags.today, flags.months);
  const categoryName = (id: string) => catById.get(id)?.name.en ?? id;

  const labReference: RangeItem[] = [];
  const missingBiomarkerDescriptions: MissingItem[] = [];
  const missingLoinc: MissingItem[] = [];
  const missingSi: MissingItem[] = [];
  const calculationAndMetricInfo: MissingItem[] = [];
  const staleSources: StaleItem[] = [];

  const collectRanges = (
    kind: "biomarker" | "calculation",
    entry: Biomarker | Calculation,
    file: string,
  ) => {
    entry.ranges.forEach((r, rangeIndex) => {
      if (r.basis === "lab-reference") {
        labReference.push({
          kind,
          id: entry.id,
          name: entry.name.en,
          abbreviation: entry.abbreviation,
          category: entry.category,
          categoryName: categoryName(entry.category),
          file,
          rangeIndex,
          sex: r.sex,
          ancestry: r.ancestry,
          age: ageLabel(r),
          bounds: `${boundsLabel(r)} ${entry.unit}`,
          unit: entry.unit,
          citation: r.source.citation,
          urls: r.source.urls,
        });
      }
      collectStale(kind, entry, file, "range", r.source, rangeIndex);
    });
  };

  const collectStale = (
    kind: "biomarker" | "calculation",
    entry: Biomarker | Calculation,
    file: string,
    sourceKind: StaleItem["sourceKind"],
    source: Source,
    rangeIndex?: number,
  ) => {
    if (source.accessed >= cutoff) return;
    staleSources.push({
      kind,
      id: entry.id,
      name: entry.name.en,
      abbreviation: entry.abbreviation,
      category: entry.category,
      categoryName: categoryName(entry.category),
      file,
      sourceKind,
      ...(rangeIndex !== undefined ? { rangeIndex } : {}),
      accessed: source.accessed,
      ageDays: daysBetween(source.accessed, flags.today),
      citation: source.citation,
      urls: source.urls,
    });
  };

  for (const b of biomarkers) {
    const cat = catById.get(b.category);
    const file = bioFile(b);
    const isMetric = cat?.kind === "metric";
    const kind: MissingItem["kind"] = isMetric ? "metric" : "biomarker";
    const base: MissingItem = {
      kind,
      id: b.id,
      name: b.name.en,
      abbreviation: b.abbreviation,
      category: b.category,
      categoryName: categoryName(b.category),
      file,
    };

    collectRanges("biomarker", b, file);
    if (b.si) collectStale("biomarker", b, file, "si", b.si.source);

    const hasDescription = Boolean(b.description?.trim());
    if (isMetric) {
      const issues: string[] = [];
      if (!hasDescription) issues.push("description");
      if (issues.length) calculationAndMetricInfo.push({ ...base, issues });
    } else if (!hasDescription) {
      missingBiomarkerDescriptions.push(base);
    }

    if (!b.loinc) missingLoinc.push(base);
    if (!isMetric && !b.si) missingSi.push(base);
  }

  for (const c of calculations) {
    const file = calcFile(c);
    const base: MissingItem = {
      kind: "calculation",
      id: c.id,
      name: c.name.en,
      abbreviation: c.abbreviation,
      category: c.category,
      categoryName: categoryName(c.category),
      file,
    };

    collectRanges("calculation", c, file);
    collectStale("calculation", c, file, "formula", c.formula_source);

    const issues: string[] = [];
    if (!c.description?.trim()) issues.push("description");
    if (!c.interpretation?.en?.trim() || !c.interpretation?.fr?.trim()) issues.push("interpretation");
    if (issues.length) calculationAndMetricInfo.push({ ...base, issues });

    if (!c.loinc) missingLoinc.push(base);
  }

  const counts = {
    labReference: labReference.length,
    missingBiomarkerDescriptions: missingBiomarkerDescriptions.length,
    missingLoinc: missingLoinc.length,
    missingSi: missingSi.length,
    calculationAndMetricInfo: calculationAndMetricInfo.length,
    staleSources: staleSources.length,
  };
  const totals = {
    ...counts,
    total: Object.values(counts).reduce((a, b) => a + b, 0),
  };

  return {
    generatedFor: flags.today,
    staleMonths: flags.months,
    staleCutoff: cutoff,
    totals,
    labReference,
    missingBiomarkerDescriptions,
    missingLoinc,
    missingSi,
    calculationAndMetricInfo,
    staleSources,
  };
}

function groupByCategory<T extends { category: string; categoryName: string }>(items: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = item.category;
    const list = groups.get(key);
    if (list) list.push(item);
    else groups.set(key, [item]);
  }
  return groups;
}

function renderMarkdown(report: Report): string {
  const lines: string[] = [];
  lines.push("# Freshness & gaps report");
  lines.push("");
  lines.push(
    `Generated for **${report.generatedFor}** · stale threshold: sources accessed before **${report.staleCutoff}** (more than ${report.staleMonths} month${report.staleMonths === 1 ? "" : "s"} ago).`,
  );
  lines.push("");
  lines.push("Read-only report. It does not modify `dist/`, `README.md`, or any data file.");
  lines.push("");
  lines.push("## Summary");
  lines.push("");
  lines.push("| Area | Open items |");
  lines.push("| :-- | --: |");
  lines.push(`| Lab-reference ranges to upgrade | ${report.labReference.length} |`);
  lines.push(`| Blood biomarkers without description | ${report.missingBiomarkerDescriptions.length} |`);
  lines.push(`| Entries without LOINC | ${report.missingLoinc.length} |`);
  lines.push(`| Blood biomarkers without SI conversion | ${report.missingSi.length} |`);
  lines.push(`| Calculations/metrics missing info | ${report.calculationAndMetricInfo.length} |`);
  lines.push(`| Sources past the freshness threshold | ${report.staleSources.length} |`);
  lines.push(`| **Total** | **${report.totals.total}** |`);
  lines.push("");

  const section = (title: string, items: string[], empty = "_None._") => {
    lines.push(`## ${title}`);
    lines.push("");
    if (!items.length) lines.push(empty);
    else lines.push(...items);
    lines.push("");
  };

  const grouped = <T extends { category: string; categoryName: string }>(
    items: T[],
    renderItem: (item: T) => string,
  ): string[] => {
    if (!items.length) return [];
    const out: string[] = [];
    for (const [category, list] of groupByCategory(items)) {
      out.push(`### ${list[0].categoryName}`);
      out.push("");
      for (const item of list) out.push(`- [ ] ${renderItem(item)}`);
      out.push("");
    }
    while (out.length && out[out.length - 1] === "") out.pop();
    return out;
  };

  const person = (item: { id: string; abbreviation: string; name: string }) =>
    `\`${item.id}\` **${item.abbreviation}** — ${item.name}`;

  const labReferenceItems = grouped(report.labReference, (item) => {
    const r = item.rangeIndex;
    return `${person(item)} · ranges[${r}] (${item.sex}, ${item.age}) ${item.bounds} · \`${item.file}\` · source: ${item.citation}`;
  });
  section("1. Lab-reference ranges to upgrade", labReferenceItems);

  const descriptionItems = grouped(report.missingBiomarkerDescriptions, (item) => `${person(item)} · \`${item.file}\``);
  section("2. Blood biomarkers without description", descriptionItems);

  const loincKind = { biomarker: "biomarker", metric: "metric", calculation: "calculation" } as const;
  const loincItems = grouped(report.missingLoinc, (item) => `${person(item)} (${loincKind[item.kind]}) · \`${item.file}\``);
  section("3. Entries without LOINC", loincItems);

  const siItems = grouped(report.missingSi, (item) => `${person(item)} · \`${item.file}\``);
  section("4. Blood biomarkers without SI conversion", siItems);

  const infoItems = grouped(report.calculationAndMetricInfo, (item) => {
    const kind = item.kind === "calculation" ? "calculation" : "metric";
    return `${person(item)} (${kind}) · \`${item.file}\` · missing: ${item.issues?.join(", ") ?? ""}`;
  });
  section("5. Calculations and metrics missing info", infoItems);

  const staleItems = grouped(report.staleSources, (item) => {
    const where =
      item.sourceKind === "range"
        ? `ranges[${item.rangeIndex}]`
        : item.sourceKind === "si"
          ? "SI conversion"
          : "formula";
    return `${person(item)} · ${where} · accessed ${item.accessed} (${item.ageDays} days old) · \`${item.file}\` · source: ${item.citation}`;
  });
  section("6. Sources past the freshness threshold", staleItems);

  return lines.join("\n").replace(/\n+$/, "\n");
}

function main() {
  let flags: Flags | null;
  try {
    flags = parseFlags(process.argv.slice(2));
  } catch (e) {
    console.error((e as Error).message);
    process.exit(1);
  }
  if (!flags) {
    console.log(usage());
    return;
  }
  const report = buildReport(flags);
  if (flags.json) process.stdout.write(JSON.stringify(report, null, 2) + "\n");
  else process.stdout.write(renderMarkdown(report));
}

main();
