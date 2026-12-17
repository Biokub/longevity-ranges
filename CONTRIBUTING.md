# Contributing

Thanks for helping improve this reference. The one rule: **every number needs a source.**

## What we welcome

- A better source for an existing range (a primary paper beats a review, a review beats a website).
- A correction, when a value does not match its cited source.
- A new biomarker, with a sourced optimal range.
- A LOINC code for a biomarker that has none, matching the specimen and the unit.
- Moving a ⚪ lab-reference range to an outcome-based 🟢 longevity target.

## File format

One YAML file per biomarker, in `data/biomarkers/<category>/<id>.yaml`. Categories are listed in `data/categories.yaml`.

```yaml
id: apob                      # kebab-case, must match the file name
code: APO_B                   # UPPER_SNAKE, unique
name: { en: "Apolipoprotein B", fr: "Apolipoprotéine B" }
abbreviation: "ApoB"
category: lipids              # must match the folder
unit: "mg/dL"                 # one unit for every range of this biomarker
loinc: "1884-6"               # or null; must match specimen and unit
ranges:
  - sex: all                  # all | male | female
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
```

The full contract is [`schema/biomarker.schema.json`](schema/biomarker.schema.json).

### Choosing the basis

- **longevity**: the range comes from outcome data (mortality or disease-risk curves) or a risk-based guideline.
- **functional**: the range comes from functional or integrative medicine consensus, or an adequacy target.
- **lab-reference**: the range is a standard laboratory reference interval.

When in doubt, pick the more conservative label.

## Workflow

```bash
npm install
npm run build   # validates every file, regenerates dist/ and the README tables
npm run check   # what CI runs: validation + generated files up to date
```

Never edit `dist/` or the generated blocks of `README.md` by hand. `npm run build` rewrites them.

Open a pull request that explains the change and links the source. The `quote` must be copied word for word from a page listed in `urls`, so a reviewer can find it with a text search. A bound that no source states is not accepted: if the source gives only an upper limit, leave the lower bound `null`.

## Review criteria

- The source is reachable and supports the exact value.
- Units are converted correctly if the source uses another unit (state the conversion in the PR).
- Sex and age bands do not overlap.
- No medical claims beyond what the source says.
