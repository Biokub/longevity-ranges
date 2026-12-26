# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.3.1] - 2026-12-26

### Changed

- Explorer: the Explore tab is now a dark context graph. Entries are points grouped in their category bubble, laid out so that categories joined by a derived calculation sit side by side, and links join each calculation to its inputs. Hover shows the optimal range for the profile; click opens the full card with sources and connected entries. Search, kind, category, basis and the sex, age and ancestry profile filter the graph; a Graph/List toggle keeps the card list, which is also used for printing.
- Explorer: compact one-line header with the Biokub logo, icon links to GitHub and npm, and the dataset version next to the medical notice.
- README: animated preview of the explorer (`docs/explorer-graph.gif`).
- ALT: basis is now functional (was longevity), bounds unchanged. The cited study uses these thresholds to define steatotic liver disease; it does not derive them from outcome data.
- Ferritin in women and VO₂max: notes now give the sex-specific results. Mortality in women was not significantly higher above 115 ng/mL, and the advantage of elite over high fitness was not significant in men or women taken separately. Bounds unchanged.
- Free-to-total PSA ratio: a note now states that the 25 % cutoff applies only to a total PSA of 4 to 10 ng/mL, and that the cited study recommends a biopsy at 25 % or below. Bound unchanged.

### Fixed

- GGT in women: optimal is now ≤ 20 U/L (was ≤ 13). In the cited cohort (Cho 2023), all-cause mortality in women was not higher at 14 to 20 U/L (HR 0.98) and rose from 21 U/L (HR 1.13); the previous bound relied on the hazard ratios for both sexes combined. The bound for men is unchanged (≤ 24 U/L), with its note corrected to the men-specific hazard ratios.

## [1.3.0] - 2026-12-18

### Added

- `docs/API.md`: reference for the public, read-only MCP server and REST API that serve the dataset at `https://api.biokub.com/api/longevity-ranges` (endpoints, profile resolution, classification statuses, errors, rate limits).
- Explorer: "MCP & API" tab (also opened with `#api`) with the MCP endpoint, client configuration and tools, the REST endpoints and an example request, each with a copy button.
- Elite tier: optional `elite` on a range, a stricter band nested inside the optimal range with its own source and basis. Validated at build (inside optimal, same shape, stricter on at least one side), exported in JSON (`elite`, `elite_si`), CSV (`elite_*` columns, appended at the end), FHIR (`elite` extension) and shown in the explorer, where a value inside it gets an "Elite" badge.
- Elite targets for ApoB (≤ 40 mg/dL, Attia), LDL-C (≤ 54 mg/dL, 2019 ESC/EAS very-high-risk goal), hs-CRP (≤ 0.49 mg/L, Ridker 2003 bottom quintile), RDW (≤ 12.5 %, Tonelli 2019 bottom quartile), uric acid in men (4.0 to 4.9 mg/dL, Konta 2020 lowest-mortality group) and ALT in men (≤ 19 U/L, Attia).
- Lipoprotein(a) in nmol/L (`lipoprotein-a-molar`, LOINC 43583-4): optimal < 75 nmol/L, abnormal > 125 nmol/L (EAS 2022), so a molar result is matched without an assay-dependent conversion from mg/dL.
- Visceral adipose tissue mass by DXA (`visceral-adipose-tissue-mass`, grams): men < 1859 g, women < 1134 g from age 40, the metabolic-syndrome thresholds of the Tromsø Study (Lundblad 2021), next to the existing CT/MRI area entry.

### Changed

- README: short "Public longevity-ranges MCP and API" section linking to `docs/API.md`; removed the closing sentence of the known-gaps section.
- Fasting glucose: the 85 mg/dL upper bound is now sourced to outcome data (Bjørnholt 1999, cardiovascular death above 85 mg/dL; consistent with Tirosh 2005) instead of a clinic web page; range unchanged.
- GGT: replaced the coronary-patient source (Emdin 2009) with a general-population cohort (Cho 2023, 9.7 million adults); now sex-specific, lowest-risk tertile: men ≤ 24 U/L, women ≤ 13 U/L.
- Ferritin: men 45 to 193 ng/mL (was 70 to 150), women 45 to 115 ng/mL (was 50 to 100), from the AGA 2020 iron-deficiency cut-off and ELSA mortality quartiles (Kadoglou 2017) instead of a clinic web page.
- Triglycerides: < 89 mg/dL (was < 80), the lowest-mortality group of the Copenhagen City Heart Study (Thomsen 2014) instead of a clinic web page.
- Uric acid: now sex-specific with a lower bound (J-shaped mortality, Konta 2020, 500,511 adults): men 3.0 to 6.9 mg/dL, women 3.0 to 4.9 mg/dL (was < 5.5 for all, from a clinic web page).
- Cystatin C: < 0.94 mg/L (was < 0.90), the NHANES mortality threshold (Foley 2011) instead of a clinic web page.
- DHEA-S: sex- and 5-year age-specific bands from 35 (women) or 40 (men) to 64, the lowest-mortality middle quintile of EPIC-Heidelberg (Mukama 2023, J-shaped association), for example men 262 to 330 µg/dL at 40-44 and 125 to 151 µg/dL at 60-64. The clinic-page range now applies only below those ages; from 65, and without an age, DHEA-S is not evaluated.
- IGF-1: 120 to 160 ng/mL (was 120 to 200), the lowest-mortality range of a 2022 meta-analysis (Rahmani, Aging Cell) instead of a clinic web page.

## [1.2.0] - 2026-12-18

### Added

- `longevity-ranges/calculations`: generated, typed functions for every derived calculation, checked against known-value cases (`npm test`).
- PhenoAge advance (Levine 2018 phenotypic age minus chronological age) and fatty liver index (Bedogni 2006) calculations; the formula engine gains `ln` and `exp`.
- `aliases` (English and French names seen on lab reports), `specimen`, `fasting` (only where a source states it) and `direction` on entries, with matching CSV columns. The build fails when a name, abbreviation or alias points to two entries.
- Salivary cortisol (morning and late night), IgG, IgM, IgA, complement C3 and C4, rheumatoid factor, CA-125, calcitonin and vitamin A, with new "immune" and "tumor-markers" categories.
- Explorer (`longevity-ranges/explorer.html`, also on https://explorer.biokub.com/): a self-contained page to search every entry, set a sex, age and ancestry profile, and track personal values in "My results", with derived calculations computed from the values entered. Nothing leaves the browser.
- Explorer: EN/FR switch for the interface and bilingual labels (browser language by default, `?lang=` override, remembered locally).
- Explorer: PhenoAge tab with a form for the 9 blood tests that shows phenotypic age and its gap with chronological age.
- GitHub issue templates, a pull request checklist and `npm run gaps`, a freshness and gaps report with Markdown and `--json` output.

### Changed

- Total testosterone (men) uses age bands instead of a single row: 5-year bands for 20-39 y (Zhu et al. 2022) and decades for 40-79 y (Mohr et al. 2005).
- Selenium lower bound 13 -> 11.8 µg/dL (Hurst et al. 2010) and calcium lower bound 8.6 -> 9.2 mg/dL (Hou et al. 2023).
- NT-proBNP and hs-cTnT ranges use mortality data.
- README: biomarker names link to their YAML files; LOINC links removed from the tables.

## [1.1.0] - 2026-12-17

### Added

- Non-blood longevity metrics for body composition, vascular, bone and sleep (batch 3).
- Derived calculations for lipids, metabolic, liver, kidney, thyroid and iron (batch 1).
- Additional blood biomarkers with sourced ranges (batch 2).
- Age- and sex-specific handgrip strength ranges.
- Age- and sex-specific VO2max longevity ranges.
- Population ancestry support, with context notes on Lp(a) and eGFR.
- Experimental FHIR R4 export.
- Sourced SI unit conversion metadata and derived `optimal_si` bounds.

### Changed

- Separate biomarkers from non-blood longevity metrics in README.
- Improve ranges and sources for key biomarkers, selenium, ALT, NT-proBNP and hs-cTnT.
- Link biomarker names to their detailed YAML files in README.

## [1.0.0] - 2026-12-17

### Added

- Initial release: 95 biomarkers, 130 sourced optimal ranges.
- Derived calculations with schema and formula validation, starting with HOMA-IR.
- Publish the dataset on npm.

[Unreleased]: https://github.com/Biokub/longevity-ranges/compare/v1.3.1...HEAD
[1.3.1]: https://github.com/Biokub/longevity-ranges/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/Biokub/longevity-ranges/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Biokub/longevity-ranges/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Biokub/longevity-ranges/releases/tag/v1.1.0
[1.0.0]: https://github.com/Biokub/longevity-ranges/releases/tag/v1.0.0
