# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- GitHub issue templates for proposing or verifying a source, correcting a bound, and adding a biomarker, plus a pull request checklist.
- `npm run gaps` freshness and gaps report script with Markdown and `--json` output.
- Changelog and contributing pointers to the templates and gaps report.
- Explorer: EN/FR language switch for the interface and bilingual labels (browser language by default, `?lang=` override, remembered locally).
- Explorer: PhenoAge tab with a form for the 9 blood tests that shows phenotypic age and its gap with chronological age; values are shared with the "My results" tab.
- Explorer: calculation cards list their inputs by name and offer "Add with its inputs"; the formula and source move into a collapsible section.

### Changed

- Explorer: the lab panel tab is renamed "My results" ("Mes résultats" in French).
- Explorer: restyled to the Biokub brand (dark header band with the Biokub wordmark, League Spartan inlined under the SIL Open Font License, single burnt-orange accent).

### Removed

- Explorer: the Report tab and its "Print report" button.
- Explorer: panel share links. Panel data from an old `#panel=` link is ignored and removed from the address bar.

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

[Unreleased]: https://github.com/Biokub/longevity-ranges/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/Biokub/longevity-ranges/releases/tag/v1.1.0
[1.0.0]: https://github.com/Biokub/longevity-ranges/releases/tag/v1.0.0
