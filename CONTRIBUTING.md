# Contributing

Thanks for helping improve this reference. The one rule: **every number needs a source.**

## What we welcome

- A better source for an existing range (a primary paper beats a review, a review beats a website).
- A correction, when a value does not match its cited source.
- A new biomarker, with a sourced optimal range.
- A LOINC code for a biomarker that has none, matching the specimen and the unit.
- Moving a ⚪ lab-reference range to an outcome-based 🟢 longevity target.

## File format

One YAML file per biomarker, in `data/biomarkers/<category>/<id>.yaml`. Categories are listed in `data/categories.yaml`. Derived metrics use `data/calculations/<category>/<id>.yaml`; accepted population ids are in `data/populations.yaml`.

```yaml
id: apob                      # kebab-case, must match the file name
code: APO_B                   # UPPER_SNAKE, unique
name: { en: "Apolipoprotein B", fr: "Apolipoprotéine B" }
abbreviation: "ApoB"
category: lipids              # must match the folder
unit: "mg/dL"                 # one unit for every range of this biomarker
si:                           # optional: SI conversion, factor or named formula
  unit: "mmol/L"
  factor: 0.0259
  source:                     # citation required, same shape as range source
    citation: "Labcorp, SI Unit Conversion Table (Conventional to SI)"
    urls:
      - https://www.labcorp.com/test-menu/resources/si-unit-conversion-table
    quote: "Cholesterol mg/dL 0.0259 mmol/L 38.61"
    accessed: "2026-12-17"
loinc: "1884-6"               # or null; must match specimen and unit
aliases:                      # other names seen on lab reports; not the name or abbreviation again
  en: ["Apo B", "Apo B-100"]
  fr: ["Apo B", "Apolipoprotéine B100"]
specimen: ["serum", "plasma"] # lab biomarkers only; follows the System axis of the LOINC code
fasting:                      # optional, only when a source states it
  status: may-be-required     # required | may-be-required
  hours: { min: 9, max: 12 }  # optional; max null = "at least"
  source: ...                 # same shape as a range source
direction: lower_better       # lower_better | higher_better | in_range | u_shaped
ranges:
  - sex: all                  # all | male | female
    ancestry: all             # optional; id from data/populations.yaml (default all)
    age: { min: null, max: null }     # inclusive years, null = open
    optimal: { min: null, max: 60 }   # null = open-ended bound
    basis: longevity          # longevity | functional | lab-reference
    source:
      citation: "Author et al. Year, Journal (key finding)"
      urls:
        - https://pubmed.ncbi.nlm.nih.gov/00000000/
      quote: "Exact words from the source that state the number"   # required
      accessed: "2026-12-17"  # required: date you checked the source
    note: "Optional context, e.g. fasting sample, follicular phase."
    elite:                    # optional: stricter target nested inside optimal
      min: null               # same shape as optimal (null where optimal is open)
      max: 40                 # must sit inside optimal and be tighter on at least one side
      basis: longevity        # longevity | functional | lab-reference
      source: ...             # same shape as a range source
      note: "Optional context, e.g. expert target, not outcome data."
    abnormal:                 # optional: guideline cut-off beyond which a value is abnormal
      high: { gte: 130 }      # high: gt | gte; low: lt | lte; at least one
      source: ...             # a clinical guideline, same shape as a range source
      note: "Optional context, e.g. what the threshold diagnoses."
```

`abnormal` gives three tiers: inside `optimal` is optimal, past an `abnormal` threshold is abnormal, and anything between is borderline. Only add it when a clinical guideline or consensus states the threshold (diabetes, CKD, hypertension, dyslipidaemia). It must not overlap the optimal range, and `high` needs an optimal upper bound (`low` a lower bound).

`elite` adds a fourth tier above optimal: a stricter band for people aiming beyond optimal. It keeps the shape of the optimal range, every bound sits inside the optimal bounds, and at least one bound is strictly tighter. Only add it when a source states the stricter number, and say in `note` when it is an expert target rather than outcome data.

Every name, abbreviation and alias must point to one entry only: the build fails when a label is shared, so a lab report label always matches one biomarker. Abbreviations are compared case-sensitively with each other (`Se` selenium, `SE` sleep efficiency). `direction` must agree with the ranges: `lower_better` when every range has only an upper bound, `higher_better` when every range has only a lower bound, otherwise `in_range`. `u_shaped` needs a `direction_source` showing that risk rises on both sides.

An ancestry-specific range (`ancestry` other than `all`) overrides the default row and must carry a `note` explaining the population context. Only add a numeric ancestry-specific range when the cited source states that population's threshold explicitly.

Derived calculations use the same `ranges` block plus a formula and its inputs:

```yaml
id: homa-ir
code: HOMA_INDEX
name: { en: "Insulin resistance index", fr: "Indice d'insulinorésistance" }
abbreviation: "HOMA-IR"
category: metabolic
unit: "ratio"
inputs:
  - ref: fasting-glucose      # biomarker id
    as: glucose               # variable name used in the formula
    unit: "mg/dL"             # must match the biomarker's unit
  - ref: fasting-insulin
    as: insulin
    unit: "µIU/mL"
formula: "(glucose * insulin) / 405"
formula_source:
  citation: "Matthews et al. 1985, Diabetologia; Sama et al. 2021 (mg/dL formula)"
  urls:
    - https://pmc.ncbi.nlm.nih.gov/articles/PMC8693111/
  quote: "Exact words from the source that state the formula and constant"
  accessed: "2026-12-17"
ranges:
  - sex: all
    age: { min: null, max: null }
    optimal: { min: null, max: 1 }
    basis: functional
    source: ...               # same shape as a biomarker range source
```

The formulas accept numbers, input variable names, `age`/`sex` when listed in `demographics`, `+ - * / **`, parentheses, and `min`, `max`, `pow`, `abs`, `log10`, `ln`, `exp`. When an input unit differs from the formula's needs, convert explicitly in the formula and document the constant in `formula_source`.

The full contracts are [`schema/biomarker.schema.json`](schema/biomarker.schema.json), [`schema/calculation.schema.json`](schema/calculation.schema.json) and [`schema/defs.schema.json`](schema/defs.schema.json).

### Choosing the basis

- **longevity**: the range comes from outcome data (mortality or disease-risk curves) or a risk-based guideline.
- **functional**: the range comes from functional or integrative medicine consensus, or an adequacy target.
- **lab-reference**: the range is a standard laboratory reference interval.

When in doubt, pick the more conservative label.

## Workflow

```bash
npm install
npm run build   # validates every file, regenerates dist/, the calculation module, the explorer and README tables
npm run check   # what CI runs: validation + generated files up to date + formula verification
npm test        # known-value checks for the generated calculation functions
npm run gaps    # read-only freshness and gaps report (add -- --json for JSON; prefix npm run --silent when piping)
```

Never edit `dist/` or the generated blocks of `README.md` by hand. `npm run build` rewrites them.

Use `npm run gaps` to find work: it lists lab-reference ranges still to upgrade, missing descriptions, LOINC codes and SI conversions, missing calculation/metric metadata, and sources past the freshness threshold (`-- --months <n>`, default 12). It only reads data and prints a report; it never modifies files.

You can open an issue using the templates in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE): propose or verify a source, correct a bound, or add a biomarker. Each asks for the entry ID, proposed bounds, a source URL, a verbatim quote and the accessed date. Pull requests use [`.github/pull_request_template.md`](.github/pull_request_template.md), which mirrors the review criteria below.

Open a pull request that explains the change and links the source. The `quote` must be copied word for word from a page listed in `urls`, so a reviewer can find it with a text search. A bound that no source states is not accepted: if the source gives only an upper limit, leave the lower bound `null`.

## Review criteria

- The source is reachable and supports the exact value.
- Units are converted correctly if the source uses another unit (state the conversion in the PR).
- Sex and age bands do not overlap.
- No medical claims beyond what the source says.
