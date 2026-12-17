<div align="center">

# Longevity Ranges

**Optimal blood biomarker and longevity metric ranges, each one sourced.**<br>
An open, machine-readable reference for clinicians, coaches, researchers and developers.

<!-- generated:badges:start -->
[![Biomarkers](https://img.shields.io/badge/biomarkers-149-2f855a)](#the-ranges)
[![Ranges](https://img.shields.io/badge/ranges-246-2b6cb0)](#the-ranges)
[![Calculations](https://img.shields.io/badge/calculations-5-805ad5)](#derived-calculations)
[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)](LICENSE-DATA)
[![Code: MIT](https://img.shields.io/badge/code-MIT-lightgrey)](LICENSE)
[![CI](https://github.com/Biokub/longevity-ranges/actions/workflows/ci.yml/badge.svg)](https://github.com/Biokub/longevity-ranges/actions/workflows/ci.yml)
<!-- generated:badges:end -->

[How to read it](#how-to-read-a-range) · [The ranges](#the-ranges) · [Use the data](#use-the-data) · [Contribute](#contributing)

</div>

> [!WARNING]
> **Not medical advice.** These ranges are an educational reference for adults. A value outside an optimal range is not a diagnosis, and a value inside one does not rule anything out. Interpret results with a qualified health professional, in the context of the person's history, medications and the lab's own method.

## Why this exists

The reference interval printed on a lab report describes **what is common** in a population, usually the central 95 % of people tested, many of whom are not metabolically healthy. Longevity medicine asks a different question: **at what level is risk lowest?** For many markers that "optimal" band is much narrower than the lab interval. ApoB, fasting insulin and hs-CRP are good examples.

Optimal targets are scattered across papers, books and clinic handouts, often without a source. This repository collects them in one place, in a consistent format, with the evidence each number rests on.

## How to read a range

Every range carries a **basis**, so you can tell a longevity target from a plain lab interval. In the JSON and CSV, each range also carries a short verbatim `quote` from its source and the date the source was last checked (`accessed`), so anyone can verify the number:

| Basis | Meaning |
| :-- | :-- |
| 🟢 **Longevity** | Anchored on outcome data (all-cause or cardiovascular mortality curves, disease risk), on risk-based clinical guidelines, or on longevity medicine practice. |
| 🔵 **Functional** | Optimal range from functional or integrative medicine consensus, or an adequacy target. Narrower than the lab interval, with weaker outcome evidence. |
| ⚪ **Lab reference** | Standard laboratory reference interval. No longevity- or functional-specific target is established yet, so the *Optimal* column shows this interval for completeness. Read it as a normal-range flag, not as a target to optimise. |

**⚪ rows are not targets.** For a lab-reference marker the *Optimal* column holds the laboratory reference interval: the central 95 % of people tested, not the level linked to lowest risk. It is used where no outcome-based or functional target exists: diagnostic blood-count indices, cycle- and age-dependent hormones, screening PSA, enzyme assays, or toxic-metal exposure cutoffs. "Inside the range" therefore means "like most people tested", not "optimal"; and for toxic metals the cutoff is an exposure threshold, not a safe target, so lower is better. The basis label tells you which kind of number you are reading.

Most entries are blood biomarkers. A small number of non-blood longevity metrics (body mass index, blood pressure, handgrip strength and VO2max) are included with the same source and range structure; they are not diagnostic lab tests.

Each biomarker links to its **LOINC** code when one exists, the international identifier of the lab test, so results from any lab can be matched unambiguously.

Ranges are expressed in **conventional US units** (mg/dL, ng/mL, …), one primary unit per biomarker. Where a validated conversion exists, the SI unit (mmol/L, µmol/L, …) is shown under the unit in the tables and the converted bounds are included in JSON and CSV. Cycle-dependent female hormones use the phase named in the source (follicular or luteal). Fatty acids are percentages of total red blood cell fatty acids.

Where a source gives a distinct threshold for a defined population, a range carries an `ancestry` field (see [`data/populations.yaml`](data/populations.yaml)). An ancestry-specific row overrides the default `all` row; no ancestry-specific numeric range is added without a source that states it, and `note` fields carry context where distribution differs but the threshold does not (see Lp(a) and eGFR).

**Reading the tables.** `≤ 1` means 1 or below, `≥ 90` means 90 or above, `20 – 60` is inclusive. Where a sex-specific row exists, it overrides the "All adults" row for that sex. "y" means years of age.

## The ranges

<!-- generated:index:start -->
| Category | Biomarkers | Ranges |
| :-- | --: | --: |
| [Lipids & cardiovascular](#lipids--cardiovascular) | 16 | 18 |
| [Glucose & metabolic health](#glucose--metabolic-health) | 9 | 11 |
| [Inflammation](#inflammation) | 12 | 14 |
| [Longevity & aging](#longevity--aging) | 2 | 2 |
| [Body composition](#body-composition) | 1 | 1 |
| [Vital signs](#vital-signs) | 2 | 2 |
| [Physical function](#physical-function) | 2 | 50 |
| [Liver, pancreas & enzymes](#liver-pancreas--enzymes) | 12 | 13 |
| [Kidney](#kidney) | 5 | 6 |
| [Thyroid](#thyroid) | 7 | 7 |
| [Sex hormones](#sex-hormones) | 11 | 27 |
| [Adrenal & growth](#adrenal--growth) | 6 | 14 |
| [Vitamins, methylation & antioxidants](#vitamins-methylation--antioxidants) | 11 | 11 |
| [Minerals & electrolytes](#minerals--electrolytes) | 14 | 14 |
| [Iron status](#iron-status) | 4 | 5 |
| [Omega fatty acids](#omega-fatty-acids) | 12 | 12 |
| [Complete blood count](#complete-blood-count) | 15 | 20 |
| [Prostate](#prostate) | 3 | 9 |
| [Toxic metals](#toxic-metals) | 5 | 5 |
| [Derived calculations](#derived-calculations) | — | 5 |
| **Total** | **149** | **246** |
<!-- generated:index:end -->

<!-- generated:tables:start -->
### Lipids & cardiovascular

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **ApoA1**<br><sub>Apolipoprotein A1</sub><br><sub>[1869-7](https://loinc.org/1869-7/)</sub> | **140&nbsp;–&#8288;&nbsp;190** | mg/dL | All adults | 🟢&nbsp;Longevity | [1](#ref-1) |
| **ApoB**<br><sub>Apolipoprotein B</sub><br><sub>[1884-6](https://loinc.org/1884-6/)</sub> | **≤&nbsp;60** | mg/dL | All adults | 🟢&nbsp;Longevity | [2](#ref-2) |
| **Galectin-3**<br><sub>Galectin-3</sub><br><sub>[62419-7](https://loinc.org/62419-7/)</sub> | **≤&nbsp;17.8** | ng/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [3](#ref-3) |
| **HDL-C**<br><sub>HDL cholesterol</sub><br><sub>[2085-9](https://loinc.org/2085-9/)</sub> | **50&nbsp;–&#8288;&nbsp;80** | mg/dL<br><sub>SI: mmol/L</sub> | Men | 🟢&nbsp;Longevity | [4](#ref-4) |
|  | **58&nbsp;–&#8288;&nbsp;115** | mg/dL<br><sub>SI: mmol/L</sub> | Women | 🟢&nbsp;Longevity | [5](#ref-5) |
| **hs-cTnT**<br><sub>High-sensitivity cardiac troponin T</sub><br><sub>[67151-1](https://loinc.org/67151-1/)</sub> | **≤&nbsp;14** | ng/L | Women | ⚪&nbsp;Lab&nbsp;reference | [6](#ref-6) |
|  | **≤&nbsp;22** | ng/L | Men | ⚪&nbsp;Lab&nbsp;reference | [6](#ref-6) |
| **LDL-C**<br><sub>LDL cholesterol</sub><br><sub>[2089-1](https://loinc.org/2089-1/)</sub> | **≤&nbsp;70** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [7](#ref-7) |
| **LDL-P**<br><sub>LDL particle number</sub><br><sub>[54434-6](https://loinc.org/54434-6/)</sub> | **≤&nbsp;1000** | nmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [8](#ref-8) |
| **Lp-PLA2**<br><sub>Lipoprotein-associated phospholipase A2</sub><br><sub>[39804-0](https://loinc.org/39804-0/)</sub> | **≤&nbsp;100** | ng/mL | All adults | 🔵&nbsp;Functional | [9](#ref-9) |
| **Lp(a)**<br><sub>Lipoprotein(a)</sub><br><sub>[10835-7](https://loinc.org/10835-7/)</sub> | **≤&nbsp;30** | mg/dL | All adults | 🟢&nbsp;Longevity | [10](#ref-10) |
| **NT-proBNP**<br><sub>N-terminal pro-B-type natriuretic peptide</sub><br><sub>[33762-6](https://loinc.org/33762-6/)</sub> | **≤&nbsp;125** | pg/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [11](#ref-11) |
| **oxLDL**<br><sub>Oxidized LDL</sub><br><sub>[54238-1](https://loinc.org/54238-1/)</sub> | **≤&nbsp;40** | U/L | All adults | 🔵&nbsp;Functional | [12](#ref-12) |
| **sdLDL**<br><sub>Small dense LDL cholesterol</sub><br><sub>[90364-1](https://loinc.org/90364-1/)</sub> | **≤&nbsp;20** | mg/dL | All adults | 🔵&nbsp;Functional | [13](#ref-13) |
| **TC**<br><sub>Total cholesterol</sub><br><sub>[2093-3](https://loinc.org/2093-3/)</sub> | **≤&nbsp;200** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [14](#ref-14) |
| **TG**<br><sub>Triglycerides</sub><br><sub>[2571-8](https://loinc.org/2571-8/)</sub> | **≤&nbsp;80** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [15](#ref-15) |
| **TMAO**<br><sub>Trimethylamine N-oxide</sub><br><sub>[90360-9](https://loinc.org/90360-9/)</sub> | **≤&nbsp;6.2** | µmol/L | All adults | 🔵&nbsp;Functional | [16](#ref-16) |
| **VLDL-C**<br><sub>VLDL cholesterol</sub><br><sub>[13458-5](https://loinc.org/13458-5/)</sub> | **≤&nbsp;30** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [17](#ref-17) |

### Glucose & metabolic health

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Adiponectin**<br><sub>Adiponectin</sub><br><sub>[47828-9](https://loinc.org/47828-9/)</sub> | **≥&nbsp;10** | µg/mL | Men | 🔵&nbsp;Functional | [18](#ref-18) |
|  | **≥&nbsp;12** | µg/mL | Women | 🔵&nbsp;Functional | [18](#ref-18) |
| **C-peptide**<br><sub>C-peptide</sub><br><sub>[1986-9](https://loinc.org/1986-9/)</sub> | **1&nbsp;–&#8288;&nbsp;2.5** | ng/mL | All adults | 🔵&nbsp;Functional | [19](#ref-19) |
| **CGM**<br><sub>Glucose (continuous monitoring)</sub><br><sub>[99504-3](https://loinc.org/99504-3/)</sub> | **70&nbsp;–&#8288;&nbsp;140** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [20](#ref-20) |
| **FPG**<br><sub>Fasting glucose</sub><br><sub>[1558-6](https://loinc.org/1558-6/)</sub> | **72&nbsp;–&#8288;&nbsp;85** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [21](#ref-21) |
| **Fructosamine**<br><sub>Fructosamine</sub><br><sub>[33805-3](https://loinc.org/33805-3/)</sub> | **200&nbsp;–&#8288;&nbsp;285** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [22](#ref-22) |
| **HbA1c**<br><sub>Glycated hemoglobin</sub><br><sub>[4548-4](https://loinc.org/4548-4/)</sub> | **5&nbsp;–&#8288;&nbsp;5.4** | %<br><sub>SI: mmol/mol</sub> | All adults | 🔵&nbsp;Functional | [23](#ref-23) |
| **Insulin**<br><sub>Fasting insulin</sub><br><sub>[20448-7](https://loinc.org/20448-7/)</sub> | **2&nbsp;–&#8288;&nbsp;6** | µIU/mL<br><sub>SI: mIU/L</sub> | All adults | 🔵&nbsp;Functional | [24](#ref-24) |
| **Leptin**<br><sub>Leptin</sub><br><sub>[21365-2](https://loinc.org/21365-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;12.5** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [25](#ref-25) |
|  | **0.5&nbsp;–&#8288;&nbsp;15.2** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [25](#ref-25) |
| **UA**<br><sub>Uric acid</sub><br><sub>[3084-1](https://loinc.org/3084-1/)</sub> | **≤&nbsp;5.5** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [26](#ref-26) |

### Inflammation

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **ADMA**<br><sub>Asymmetric dimethylarginine</sub><br><sub>[80981-4](https://loinc.org/80981-4/)</sub> | **0.3&nbsp;–&#8288;&nbsp;1.03** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [27](#ref-27) |
| **CRP**<br><sub>C-reactive protein</sub><br><sub>[1988-5](https://loinc.org/1988-5/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [28](#ref-28) |
| **D-dimer**<br><sub>D-dimer</sub><br><sub>[48067-3](https://loinc.org/48067-3/)</sub> | **≤&nbsp;0.5** | µg/mL FEU | All adults | ⚪&nbsp;Lab&nbsp;reference | [29](#ref-29) |
| **ESR**<br><sub>Erythrocyte sedimentation rate</sub><br><sub>[4537-7](https://loinc.org/4537-7/)</sub> | **≤&nbsp;5** | mm/h | Men | 🔵&nbsp;Functional | [30](#ref-30) |
|  | **≤&nbsp;10** | mm/h | Women | 🔵&nbsp;Functional | [30](#ref-30) |
| **Fibrinogen**<br><sub>Fibrinogen</sub><br><sub>[3255-7](https://loinc.org/3255-7/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | mg/dL | All adults | 🔵&nbsp;Functional | [31](#ref-31) |
| **GlycA**<br><sub>GlycA</sub><br><sub>[82730-3](https://loinc.org/82730-3/)</sub> | **≤&nbsp;400** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [32](#ref-32) |
| **hs-CRP**<br><sub>High-sensitivity C-reactive protein</sub><br><sub>[30522-7](https://loinc.org/30522-7/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [33](#ref-33) |
| **IL-6**<br><sub>Interleukin-6</sub><br><sub>[26881-3](https://loinc.org/26881-3/)</sub> | **≤&nbsp;3.5** | pg/mL | All adults | 🔵&nbsp;Functional | [34](#ref-34) |
| **MMP-9**<br><sub>Matrix metalloproteinase-9</sub><br><sub>[60243-3](https://loinc.org/60243-3/)</sub> | **≤&nbsp;250** | ng/mL | All adults | 🔵&nbsp;Functional | [35](#ref-35) |
| **MPO**<br><sub>Myeloperoxidase</sub><br><sub>[99407-9](https://loinc.org/99407-9/)</sub> | **≤&nbsp;300** | pmol/L | All adults | 🔵&nbsp;Functional | [36](#ref-36) |
| **suPAR**<br><sub>Soluble urokinase plasminogen activator receptor</sub><br><sub>[101443-0](https://loinc.org/101443-0/)</sub> | **1.59&nbsp;–&#8288;&nbsp;4.65** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [37](#ref-37) |
|  | **1.56&nbsp;–&#8288;&nbsp;3.59** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [37](#ref-37) |
| **TNF-α**<br><sub>Tumor necrosis factor alpha</sub><br><sub>[3074-2](https://loinc.org/3074-2/)</sub> | **≤&nbsp;7.2** | pg/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [38](#ref-38) |

### Longevity & aging

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **GDF-15**<br><sub>Growth differentiation factor 15</sub><br><sub>[92665-9](https://loinc.org/92665-9/)</sub> | **≤&nbsp;600** | pg/mL | All adults | 🔵&nbsp;Functional | [39](#ref-39) |
| **Klotho**<br><sub>Soluble alpha-klotho</sub> | **≥&nbsp;700** | pg/mL | All adults | 🔵&nbsp;Functional | [40](#ref-40) |

### Body composition

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BMI**<br><sub>Body mass index</sub><br><sub>[39156-5](https://loinc.org/39156-5/)</sub> | **18.5&nbsp;–&#8288;&nbsp;24.9** | kg/m² | All, 18+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [41](#ref-41) |

### Vital signs

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **DBP**<br><sub>Diastolic blood pressure</sub><br><sub>[8462-4](https://loinc.org/8462-4/)</sub> | **≤&nbsp;80** | mmHg | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [42](#ref-42) |
| **SBP**<br><sub>Systolic blood pressure</sub><br><sub>[8480-6](https://loinc.org/8480-6/)</sub> | **≤&nbsp;120** | mmHg | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [42](#ref-42) |

### Physical function

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Grip**<br><sub>Handgrip strength</sub><br><sub>[52508-9](https://loinc.org/52508-9/)</sub> | **≥&nbsp;60.1** | kg | Men, 20–24&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;60.7** | kg | Men, 25–29&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;61.5** | kg | Men, 30–34&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;61.8** | kg | Men, 35–39&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;61.5** | kg | Men, 40–44&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;60.7** | kg | Men, 45–49&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;59.4** | kg | Men, 50–54&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;57.7** | kg | Men, 55–59&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;55.6** | kg | Men, 60–64&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;53.2** | kg | Men, 65–69&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;50.6** | kg | Men, 70–74&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;47.7** | kg | Men, 75–79&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;44.7** | kg | Men, 80–84&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;41.5** | kg | Men, 85–89&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;38.1** | kg | Men, 90–94&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;34.6** | kg | Men, 95–99&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;30.9** | kg | Men, 100+&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;36.6** | kg | Women, 20–24&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;37.4** | kg | Women, 25–29&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;38** | kg | Women, 30–34&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;38.4** | kg | Women, 35–39&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;38.3** | kg | Women, 40–44&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;37.9** | kg | Women, 45–49&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;37.1** | kg | Women, 50–54&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;36.1** | kg | Women, 55–59&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;34.9** | kg | Women, 60–64&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;33.4** | kg | Women, 65–69&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;31.8** | kg | Women, 70–74&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;29.9** | kg | Women, 75–79&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;28** | kg | Women, 80–84&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;25.9** | kg | Women, 85–89&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;23.6** | kg | Women, 90–94&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;21.2** | kg | Women, 95–99&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
|  | **≥&nbsp;18.7** | kg | Women, 100+&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
| **VO2max**<br><sub>VO2max</sub><br><sub>[94122-9](https://loinc.org/94122-9/)</sub> | **≥&nbsp;52.5** | mL/kg/min | Women, 18–19&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;50.05** | mL/kg/min | Women, 20–29&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;47.95** | mL/kg/min | Women, 30–39&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;46.55** | mL/kg/min | Women, 40–49&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;45.5** | mL/kg/min | Women, 50–59&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;38.85** | mL/kg/min | Women, 60–69&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;35** | mL/kg/min | Women, 70–79&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;29.4** | mL/kg/min | Women, 80+&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;57.05** | mL/kg/min | Men, 18–19&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;54.95** | mL/kg/min | Men, 20–29&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;52.5** | mL/kg/min | Men, 30–39&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;51.45** | mL/kg/min | Men, 40–49&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;49** | mL/kg/min | Men, 50–59&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;45.5** | mL/kg/min | Men, 60–69&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;40.25** | mL/kg/min | Men, 70–79&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≥&nbsp;35** | mL/kg/min | Men, 80+&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |

### Liver, pancreas & enzymes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **ALB**<br><sub>Albumin</sub><br><sub>[1751-7](https://loinc.org/1751-7/)</sub> | **4.5&nbsp;–&#8288;&nbsp;5** | g/dL<br><sub>SI: g/L</sub> | All adults | 🔵&nbsp;Functional | [45](#ref-45) |
| **ALP**<br><sub>Alkaline phosphatase</sub><br><sub>[6768-6](https://loinc.org/6768-6/)</sub> | **≤&nbsp;80** | U/L | All adults | 🔵&nbsp;Functional | [46](#ref-46) |
| **ALT**<br><sub>Alanine aminotransferase</sub><br><sub>[1742-6](https://loinc.org/1742-6/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [47](#ref-47) |
| **AST**<br><sub>Aspartate aminotransferase</sub><br><sub>[1920-8](https://loinc.org/1920-8/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [48](#ref-48) |
| **CK**<br><sub>Creatine kinase</sub><br><sub>[2157-6](https://loinc.org/2157-6/)</sub> | **39&nbsp;–&#8288;&nbsp;308** | U/L | Men | ⚪&nbsp;Lab&nbsp;reference | [49](#ref-49) |
|  | **26&nbsp;–&#8288;&nbsp;192** | U/L | Women | ⚪&nbsp;Lab&nbsp;reference | [49](#ref-49) |
| **DBIL**<br><sub>Direct bilirubin</sub><br><sub>[1968-7](https://loinc.org/1968-7/)</sub> | **≤&nbsp;0.3** | mg/dL<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [50](#ref-50) |
| **GGT**<br><sub>Gamma-glutamyl transferase</sub><br><sub>[2324-2](https://loinc.org/2324-2/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [51](#ref-51) |
| **Globulin**<br><sub>Globulin</sub><br><sub>[2336-6](https://loinc.org/2336-6/)</sub> | **2.4&nbsp;–&#8288;&nbsp;2.8** | g/dL | All adults | 🔵&nbsp;Functional | [52](#ref-52) |
| **LDH**<br><sub>Lactate dehydrogenase</sub><br><sub>[2532-0](https://loinc.org/2532-0/)</sub> | **140&nbsp;–&#8288;&nbsp;200** | U/L | All adults | 🔵&nbsp;Functional | [53](#ref-53) |
| **LPS**<br><sub>Lipase</sub><br><sub>[3040-3](https://loinc.org/3040-3/)</sub> | **13&nbsp;–&#8288;&nbsp;60** | U/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [54](#ref-54) |
| **TBIL**<br><sub>Total bilirubin</sub><br><sub>[1975-2](https://loinc.org/1975-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;1** | mg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [55](#ref-55) |
| **TP**<br><sub>Total protein</sub><br><sub>[2885-2](https://loinc.org/2885-2/)</sub> | **6.3&nbsp;–&#8288;&nbsp;7.9** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [56](#ref-56) |

### Kidney

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BUN**<br><sub>Blood urea nitrogen</sub><br><sub>[3094-0](https://loinc.org/3094-0/)</sub> | **10&nbsp;–&#8288;&nbsp;16** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [57](#ref-57) |
| **CREA**<br><sub>Creatinine</sub><br><sub>[2160-0](https://loinc.org/2160-0/)</sub> | **0.8&nbsp;–&#8288;&nbsp;1.1** | mg/dL<br><sub>SI: µmol/L</sub> | Men | 🔵&nbsp;Functional | [58](#ref-58) |
|  | **0.59&nbsp;–&#8288;&nbsp;1.04** | mg/dL<br><sub>SI: µmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [59](#ref-59) |
| **Cystatin C**<br><sub>Cystatin C</sub><br><sub>[33863-2](https://loinc.org/33863-2/)</sub> | **≤&nbsp;0.9** | mg/L | All adults | 🔵&nbsp;Functional | [60](#ref-60) |
| **eGFR**<br><sub>Estimated glomerular filtration rate</sub><br><sub>[98979-8](https://loinc.org/98979-8/)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [61](#ref-61) |
| **uACR**<br><sub>Urine albumin-to-creatinine ratio</sub><br><sub>[9318-7](https://loinc.org/9318-7/)</sub> | **≤&nbsp;30** | mg/g | All adults | ⚪&nbsp;Lab&nbsp;reference | [62](#ref-62) |

### Thyroid

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **FT3**<br><sub>Free triiodothyronine</sub><br><sub>[3051-0](https://loinc.org/3051-0/)</sub> | **3.2&nbsp;–&#8288;&nbsp;4.2** | pg/mL | All adults | 🔵&nbsp;Functional | [63](#ref-63) |
| **FT4**<br><sub>Free thyroxine</sub><br><sub>[3024-7](https://loinc.org/3024-7/)</sub> | **1.1&nbsp;–&#8288;&nbsp;1.8** | ng/dL<br><sub>SI: pmol/L</sub> | All adults | 🔵&nbsp;Functional | [64](#ref-64) |
| **rT3**<br><sub>Reverse triiodothyronine</sub><br><sub>[3052-8](https://loinc.org/3052-8/)</sub> | **≤&nbsp;15** | ng/dL | All adults | 🔵&nbsp;Functional | [65](#ref-65) |
| **TgAb**<br><sub>Thyroglobulin antibodies</sub><br><sub>[8098-6](https://loinc.org/8098-6/)</sub> | **≤&nbsp;2** | IU/mL | All adults | 🔵&nbsp;Functional | [66](#ref-66) |
| **TPO-Ab**<br><sub>Thyroid peroxidase antibodies</sub><br><sub>[8099-4](https://loinc.org/8099-4/)</sub> | **≤&nbsp;9** | IU/mL | All adults | 🔵&nbsp;Functional | [67](#ref-67) |
| **TRAb**<br><sub>TSH receptor antibodies</sub><br><sub>[5385-0](https://loinc.org/5385-0/)</sub> | **≤&nbsp;1.75** | IU/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [68](#ref-68) |
| **TSH**<br><sub>Thyroid-stimulating hormone</sub><br><sub>[3016-3](https://loinc.org/3016-3/)</sub> | **1&nbsp;–&#8288;&nbsp;2** | mIU/L | All adults | 🔵&nbsp;Functional | [69](#ref-69) |

### Sex hormones

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BAT**<br><sub>Bioavailable testosterone</sub><br><sub>[2990-0](https://loinc.org/2990-0/)</sub> | **83&nbsp;–&#8288;&nbsp;257** | ng/dL | Men, 20–29&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
|  | **72&nbsp;–&#8288;&nbsp;235** | ng/dL | Men, 30–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
|  | **61&nbsp;–&#8288;&nbsp;213** | ng/dL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
|  | **50&nbsp;–&#8288;&nbsp;190** | ng/dL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
|  | **40&nbsp;–&#8288;&nbsp;168** | ng/dL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
|  | **0.8&nbsp;–&#8288;&nbsp;10** | ng/dL | Women, 20–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
| **DHT**<br><sub>Dihydrotestosterone</sub><br><sub>[1848-1](https://loinc.org/1848-1/)</sub> | **30&nbsp;–&#8288;&nbsp;50** | ng/dL | Men | 🔵&nbsp;Functional | [71](#ref-71) |
|  | **≤&nbsp;19** | ng/dL | Women | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| **E1**<br><sub>Estrone</sub><br><sub>[2258-2](https://loinc.org/2258-2/)</sub> | **10&nbsp;–&#8288;&nbsp;60** | pg/mL<br><sub>SI: pmol/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [73](#ref-73) |
|  | **17&nbsp;–&#8288;&nbsp;200** | pg/mL<br><sub>SI: pmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [73](#ref-73) |
| **E2**<br><sub>Estradiol</sub><br><sub>[2243-4](https://loinc.org/2243-4/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | pg/mL<br><sub>SI: pmol/L</sub> | Men | 🔵&nbsp;Functional | [74](#ref-74) |
|  | **27&nbsp;–&#8288;&nbsp;161** | pg/mL<br><sub>SI: pmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [75](#ref-75) |
| **FSH**<br><sub>Follicle-stimulating hormone</sub><br><sub>[15067-2](https://loinc.org/15067-2/)</sub> | **1.2&nbsp;–&#8288;&nbsp;15.8** | mIU/mL<br><sub>SI: IU/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [76](#ref-76) |
|  | **2.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL<br><sub>SI: IU/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [76](#ref-76) |
| **FT**<br><sub>Free testosterone</sub><br><sub>[2991-8](https://loinc.org/2991-8/)</sub> | **46&nbsp;–&#8288;&nbsp;224** | pg/mL | Men, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [77](#ref-77) |
|  | **0.2&nbsp;–&#8288;&nbsp;5** | pg/mL | Women, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [77](#ref-77) |
| **LH**<br><sub>Luteinizing hormone</sub><br><sub>[10501-5](https://loinc.org/10501-5/)</sub> | **1.3&nbsp;–&#8288;&nbsp;9.6** | mIU/mL<br><sub>SI: IU/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [78](#ref-78) |
|  | **1.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL<br><sub>SI: IU/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [78](#ref-78) |
| **P4**<br><sub>Progesterone</sub><br><sub>[2839-9](https://loinc.org/2839-9/)</sub> | **≤&nbsp;0.2** | ng/mL<br><sub>SI: nmol/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [79](#ref-79) |
|  | **1.8&nbsp;–&#8288;&nbsp;24** | ng/mL<br><sub>SI: nmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [79](#ref-79) |
| **PRL**<br><sub>Prolactin</sub><br><sub>[2842-3](https://loinc.org/2842-3/)</sub> | **≤&nbsp;15** | ng/mL | Women | 🔵&nbsp;Functional | [80](#ref-80) |
|  | **≤&nbsp;10** | ng/mL | Men | 🔵&nbsp;Functional | [80](#ref-80) |
| **SHBG**<br><sub>Sex hormone-binding globulin</sub><br><sub>[13967-5](https://loinc.org/13967-5/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | nmol/L | Men | 🔵&nbsp;Functional | [81](#ref-81) |
|  | **40&nbsp;–&#8288;&nbsp;80** | nmol/L | Women | 🔵&nbsp;Functional | [81](#ref-81) |
| **TT**<br><sub>Total testosterone</sub><br><sub>[2986-8](https://loinc.org/2986-8/)</sub> | **500&nbsp;–&#8288;&nbsp;900** | ng/dL<br><sub>SI: nmol/L</sub> | Men | 🔵&nbsp;Functional | [82](#ref-82) |
|  | **8.4&nbsp;–&#8288;&nbsp;48.1** | ng/dL<br><sub>SI: nmol/L</sub> | Women, 17–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [83](#ref-83) |
|  | **2.9&nbsp;–&#8288;&nbsp;40.1** | ng/dL<br><sub>SI: nmol/L</sub> | Women, 51+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [83](#ref-83) |

### Adrenal & growth

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Aldosterone**<br><sub>Aldosterone</sub><br><sub>[1763-2](https://loinc.org/1763-2/)</sub> | **7&nbsp;–&#8288;&nbsp;15.3** | ng/dL | All adults | 🔵&nbsp;Functional | [84](#ref-84) |
| **Cortisol**<br><sub>Cortisol</sub><br><sub>[2143-6](https://loinc.org/2143-6/)</sub> | **12&nbsp;–&#8288;&nbsp;20** | µg/dL<br><sub>SI: nmol/L</sub> | All adults | 🔵&nbsp;Functional | [85](#ref-85) |
| **DHEA**<br><sub>Dehydroepiandrosterone</sub><br><sub>[2193-1](https://loinc.org/2193-1/)</sub> | **≤&nbsp;13** | ng/mL | All, 19–30&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
|  | **≤&nbsp;10** | ng/mL | All, 31–40&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
|  | **≤&nbsp;8** | ng/mL | All, 41–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
|  | **≤&nbsp;6** | ng/mL | All, 51–60&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
|  | **≤&nbsp;5** | ng/mL | All, 61+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
| **DHEA-S**<br><sub>DHEA sulfate</sub><br><sub>[2191-5](https://loinc.org/2191-5/)</sub> | **300&nbsp;–&#8288;&nbsp;450** | µg/dL<br><sub>SI: µmol/L</sub> | Men | 🔵&nbsp;Functional | [87](#ref-87) |
|  | **150&nbsp;–&#8288;&nbsp;300** | µg/dL<br><sub>SI: µmol/L</sub> | Women | 🔵&nbsp;Functional | [87](#ref-87) |
| **IGF-1**<br><sub>Insulin-like growth factor 1</sub><br><sub>[2484-4](https://loinc.org/2484-4/)</sub> | **120&nbsp;–&#8288;&nbsp;200** | ng/mL | All adults | 🔵&nbsp;Functional | [88](#ref-88) |
| **IGFBP-3**<br><sub>Insulin-like growth factor-binding protein 3</sub><br><sub>[2483-6](https://loinc.org/2483-6/)</sub> | **5&nbsp;–&#8288;&nbsp;7.8** | mg/L | All, 18–25&nbsp;y | 🔵&nbsp;Functional | [89](#ref-89) |
|  | **4.5&nbsp;–&#8288;&nbsp;7.5** | mg/L | All, 26–35&nbsp;y | 🔵&nbsp;Functional | [89](#ref-89) |
|  | **4&nbsp;–&#8288;&nbsp;7** | mg/L | All, 36–50&nbsp;y | 🔵&nbsp;Functional | [89](#ref-89) |
|  | **3.5&nbsp;–&#8288;&nbsp;5.9** | mg/L | All, 51–65&nbsp;y | 🔵&nbsp;Functional | [89](#ref-89) |

### Vitamins, methylation & antioxidants

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **25(OH)D**<br><sub>25-hydroxyvitamin D</sub><br><sub>[62292-8](https://loinc.org/62292-8/)</sub> | **40&nbsp;–&#8288;&nbsp;60** | ng/mL | All adults | 🟢&nbsp;Longevity | [90](#ref-90) |
| **B1**<br><sub>Vitamin B1</sub><br><sub>[2998-3](https://loinc.org/2998-3/)</sub> | **4&nbsp;–&#8288;&nbsp;7** | µg/dL | All adults | 🔵&nbsp;Functional | [91](#ref-91) |
| **B12**<br><sub>Vitamin B12</sub><br><sub>[2132-9](https://loinc.org/2132-9/)</sub> | **500&nbsp;–&#8288;&nbsp;900** | pg/mL | All adults | 🔵&nbsp;Functional | [92](#ref-92) |
| **B6**<br><sub>Vitamin B6</sub><br><sub>[30552-4](https://loinc.org/30552-4/)</sub> | **5&nbsp;–&#8288;&nbsp;50** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [93](#ref-93) |
| **CoQ10**<br><sub>Coenzyme Q10</sub><br><sub>[27923-2](https://loinc.org/27923-2/)</sub> | **≥&nbsp;1.5** | µg/mL | All adults | 🔵&nbsp;Functional | [94](#ref-94) |
| **Folate**<br><sub>Serum folate</sub><br><sub>[2284-8](https://loinc.org/2284-8/)</sub> | **≥&nbsp;10** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | 🔵&nbsp;Functional | [95](#ref-95) |
| **Hcy**<br><sub>Homocysteine</sub><br><sub>[13965-9](https://loinc.org/13965-9/)</sub> | **≤&nbsp;7** | µmol/L | All adults | 🔵&nbsp;Functional | [96](#ref-96) |
| **HoloTC**<br><sub>Holotranscobalamin (active vitamin B12)</sub><br><sub>[72160-5](https://loinc.org/72160-5/)</sub> | **≥&nbsp;70** | pmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
| **K2**<br><sub>Vitamin K2 (MK-7)</sub> | **≥&nbsp;1** | ng/mL | All adults | 🔵&nbsp;Functional | [98](#ref-98) |
| **MMA**<br><sub>Methylmalonic acid</sub><br><sub>[13964-2](https://loinc.org/13964-2/)</sub> | **≤&nbsp;0.2** | µmol/L | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| **RBC folate**<br><sub>Red blood cell folate</sub><br><sub>[2283-0](https://loinc.org/2283-0/)</sub> | **≥&nbsp;400** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | 🟢&nbsp;Longevity | [100](#ref-100) |

### Minerals & electrolytes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Ca**<br><sub>Calcium</sub><br><sub>[17861-6](https://loinc.org/17861-6/)</sub> | **8.6&nbsp;–&#8288;&nbsp;9.9** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [101](#ref-101) |
| **Ceruloplasmin**<br><sub>Ceruloplasmin</sub><br><sub>[2064-4](https://loinc.org/2064-4/)</sub> | **20&nbsp;–&#8288;&nbsp;30** | mg/dL | All adults | 🔵&nbsp;Functional | [102](#ref-102) |
| **Cl**<br><sub>Chloride</sub><br><sub>[2075-0](https://loinc.org/2075-0/)</sub> | **98&nbsp;–&#8288;&nbsp;107** | mmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [56](#ref-56) |
| **CO2**<br><sub>Carbon dioxide (bicarbonate)</sub><br><sub>[2028-9](https://loinc.org/2028-9/)</sub> | **23&nbsp;–&#8288;&nbsp;30** | mmol/L | All adults | 🔵&nbsp;Functional | [103](#ref-103) |
| **Cu**<br><sub>Copper</sub><br><sub>[5631-7](https://loinc.org/5631-7/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL | All adults | 🔵&nbsp;Functional | [104](#ref-104) |
| **I**<br><sub>Iodine</sub><br><sub>[2495-0](https://loinc.org/2495-0/)</sub> | **100&nbsp;–&#8288;&nbsp;199** | µg/L | All adults | 🔵&nbsp;Functional | [105](#ref-105) |
| **K**<br><sub>Potassium</sub><br><sub>[2823-3](https://loinc.org/2823-3/)</sub> | **4&nbsp;–&#8288;&nbsp;4.5** | mmol/L | All adults | 🟢&nbsp;Longevity | [106](#ref-106) |
| **Mg**<br><sub>Magnesium</sub><br><sub>[19123-9](https://loinc.org/19123-9/)</sub> | **2.07&nbsp;–&#8288;&nbsp;2.3** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [107](#ref-107) |
| **Na**<br><sub>Sodium</sub><br><sub>[2951-2](https://loinc.org/2951-2/)</sub> | **138&nbsp;–&#8288;&nbsp;142** | mmol/L | All adults | 🔵&nbsp;Functional | [84](#ref-84) |
| **P**<br><sub>Phosphorus</sub><br><sub>[2777-1](https://loinc.org/2777-1/)</sub> | **3.13&nbsp;–&#8288;&nbsp;3.87** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [108](#ref-108) |
| **PTH**<br><sub>Parathyroid hormone</sub><br><sub>[2731-8](https://loinc.org/2731-8/)</sub> | **27.9&nbsp;–&#8288;&nbsp;47** | pg/mL | All adults | 🔵&nbsp;Functional | [84](#ref-84) |
| **RBC Mg**<br><sub>Red blood cell magnesium</sub><br><sub>[26746-8](https://loinc.org/26746-8/)</sub> | **5.5&nbsp;–&#8288;&nbsp;6.4** | mg/dL | All adults | 🔵&nbsp;Functional | [109](#ref-109) |
| **Se**<br><sub>Selenium</sub><br><sub>[5724-0](https://loinc.org/5724-0/)</sub> | **11&nbsp;–&#8288;&nbsp;15** | µg/dL | All adults | 🔵&nbsp;Functional | [110](#ref-110) |
| **Zn**<br><sub>Zinc</sub><br><sub>[5763-8](https://loinc.org/5763-8/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [111](#ref-111) |

### Iron status

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Fe**<br><sub>Serum iron</sub><br><sub>[2498-4](https://loinc.org/2498-4/)</sub> | **70&nbsp;–&#8288;&nbsp;130** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [112](#ref-112) |
| **Ferritin**<br><sub>Ferritin</sub><br><sub>[2276-4](https://loinc.org/2276-4/)</sub> | **70&nbsp;–&#8288;&nbsp;150** | ng/mL<br><sub>SI: µg/L</sub> | Men | 🔵&nbsp;Functional | [113](#ref-113) |
|  | **50&nbsp;–&#8288;&nbsp;100** | ng/mL<br><sub>SI: µg/L</sub> | Women | 🔵&nbsp;Functional | [113](#ref-113) |
| **Tf**<br><sub>Transferrin</sub><br><sub>[3034-6](https://loinc.org/3034-6/)</sub> | **200&nbsp;–&#8288;&nbsp;360** | mg/dL<br><sub>SI: g/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [114](#ref-114) |
| **TIBC**<br><sub>Total iron-binding capacity</sub><br><sub>[2500-7](https://loinc.org/2500-7/)</sub> | **250&nbsp;–&#8288;&nbsp;370** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [115](#ref-115) |

### Omega fatty acids

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **AA**<br><sub>Arachidonic acid (RBC)</sub><br><sub>[90916-8](https://loinc.org/90916-8/)</sub> | **5&nbsp;–&#8288;&nbsp;14.8** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **ALA**<br><sub>Alpha-linolenic acid (RBC)</sub><br><sub>[75113-1](https://loinc.org/75113-1/)</sub> | **0.1&nbsp;–&#8288;&nbsp;1.9** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **DGLA**<br><sub>Dihomo-gamma-linolenic acid (RBC)</sub><br><sub>[79704-3](https://loinc.org/79704-3/)</sub> | **0.5&nbsp;–&#8288;&nbsp;2.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **DHA**<br><sub>Docosahexaenoic acid (RBC)</sub><br><sub>[90914-3](https://loinc.org/90914-3/)</sub> | **1&nbsp;–&#8288;&nbsp;6.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **DPA**<br><sub>Docosapentaenoic acid (RBC)</sub><br><sub>[78347-2](https://loinc.org/78347-2/)</sub> | **0.53&nbsp;–&#8288;&nbsp;2.81** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **EPA**<br><sub>Eicosapentaenoic acid (RBC)</sub><br><sub>[90912-7](https://loinc.org/90912-7/)</sub> | **0.14&nbsp;–&#8288;&nbsp;6.92** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **GLA**<br><sub>Gamma-linolenic acid (RBC)</sub><br><sub>[75119-8](https://loinc.org/75119-8/)</sub> | **0.05&nbsp;–&#8288;&nbsp;0.72** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **LA**<br><sub>Linoleic acid (RBC)</sub><br><sub>[90917-6](https://loinc.org/90917-6/)</sub> | **14&nbsp;–&#8288;&nbsp;31.3** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **n-6:n-3**<br><sub>Omega-6 to omega-3 ratio</sub><br><sub>[90910-1](https://loinc.org/90910-1/)</sub> | **≤&nbsp;4** | ratio | All adults | 🟢&nbsp;Longevity | [117](#ref-117) |
| **O3I**<br><sub>Omega-3 Index</sub><br><sub>[90911-9](https://loinc.org/90911-9/)</sub> | **8&nbsp;–&#8288;&nbsp;12** | % | All adults | 🟢&nbsp;Longevity | [118](#ref-118) |
| **Oleic**<br><sub>Oleic acid (RBC)</sub><br><sub>[75102-4](https://loinc.org/75102-4/)</sub> | **14.2&nbsp;–&#8288;&nbsp;29.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |
| **Palmitic**<br><sub>Palmitic acid (RBC)</sub><br><sub>[75115-6](https://loinc.org/75115-6/)</sub> | **17.5&nbsp;–&#8288;&nbsp;27.1** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [116](#ref-116) |

### Complete blood count

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BASO**<br><sub>Basophils</sub><br><sub>[704-7](https://loinc.org/704-7/)</sub> | **0.01&nbsp;–&#8288;&nbsp;0.08** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **EOS**<br><sub>Eosinophils</sub><br><sub>[711-2](https://loinc.org/711-2/)</sub> | **0.03&nbsp;–&#8288;&nbsp;0.48** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **Hb**<br><sub>Hemoglobin</sub><br><sub>[718-7](https://loinc.org/718-7/)</sub> | **13.2&nbsp;–&#8288;&nbsp;16.6** | g/dL | Men, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
|  | **≥&nbsp;14** | g/dL | Men, 65+&nbsp;y | 🟢&nbsp;Longevity | [120](#ref-120) |
|  | **11.6&nbsp;–&#8288;&nbsp;15** | g/dL | Women, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
|  | **12&nbsp;–&#8288;&nbsp;14.9** | g/dL | Women, 65+&nbsp;y | 🟢&nbsp;Longevity | [120](#ref-120) |
| **Hct**<br><sub>Hematocrit</sub><br><sub>[4544-3](https://loinc.org/4544-3/)</sub> | **38.3&nbsp;–&#8288;&nbsp;48.6** | % | Men | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
|  | **35.5&nbsp;–&#8288;&nbsp;44.9** | % | Women | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **LYMPH**<br><sub>Lymphocytes</sub><br><sub>[731-0](https://loinc.org/731-0/)</sub> | **0.95&nbsp;–&#8288;&nbsp;3.07** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **MCH**<br><sub>Mean corpuscular hemoglobin</sub><br><sub>[785-6](https://loinc.org/785-6/)</sub> | **27&nbsp;–&#8288;&nbsp;32** | pg | All adults | ⚪&nbsp;Lab&nbsp;reference | [121](#ref-121) |
| **MCHC**<br><sub>Mean corpuscular hemoglobin concentration</sub><br><sub>[786-4](https://loinc.org/786-4/)</sub> | **32&nbsp;–&#8288;&nbsp;36** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [121](#ref-121) |
| **MCV**<br><sub>Mean corpuscular volume</sub><br><sub>[787-2](https://loinc.org/787-2/)</sub> | **78.2&nbsp;–&#8288;&nbsp;97.9** | fL | All adults | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **MONO**<br><sub>Monocytes</sub><br><sub>[742-7](https://loinc.org/742-7/)</sub> | **0.26&nbsp;–&#8288;&nbsp;0.81** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **MPV**<br><sub>Mean platelet volume</sub><br><sub>[32623-1](https://loinc.org/32623-1/)</sub> | **7.67&nbsp;–&#8288;&nbsp;8.1** | fL | All adults | 🔵&nbsp;Functional | [84](#ref-84) |
| **NEUT**<br><sub>Neutrophils</sub><br><sub>[751-8](https://loinc.org/751-8/)</sub> | **1.56&nbsp;–&#8288;&nbsp;6.45** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **PLT**<br><sub>Platelets</sub><br><sub>[777-3](https://loinc.org/777-3/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | 10^3/µL | All adults | 🔵&nbsp;Functional | [84](#ref-84) |
| **RBC**<br><sub>Red blood cells</sub><br><sub>[789-8](https://loinc.org/789-8/)</sub> | **4.35&nbsp;–&#8288;&nbsp;5.65** | 10^6/µL | Men | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
|  | **3.92&nbsp;–&#8288;&nbsp;5.13** | 10^6/µL | Women | ⚪&nbsp;Lab&nbsp;reference | [119](#ref-119) |
| **RDW**<br><sub>Red cell distribution width</sub><br><sub>[788-0](https://loinc.org/788-0/)</sub> | **≤&nbsp;13.6** | % | All adults | 🟢&nbsp;Longevity | [122](#ref-122) |
| **WBC**<br><sub>White blood cells</sub><br><sub>[6690-2](https://loinc.org/6690-2/)</sub> | **3.5&nbsp;–&#8288;&nbsp;6** | 10^3/µL | All adults | 🟢&nbsp;Longevity | [123](#ref-123) |

### Prostate

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **%fPSA**<br><sub>Free-to-total PSA ratio</sub><br><sub>[12841-3](https://loinc.org/12841-3/)</sub> | **≥&nbsp;25** | % | Men | 🟢&nbsp;Longevity | [124](#ref-124) |
| **fPSA**<br><sub>Free PSA</sub><br><sub>[10886-0](https://loinc.org/10886-0/)</sub> | **≤&nbsp;0.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [125](#ref-125) |
|  | **≤&nbsp;0.7** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [125](#ref-125) |
|  | **≤&nbsp;1** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [125](#ref-125) |
|  | **≤&nbsp;1.2** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [125](#ref-125) |
| **PSA**<br><sub>Total prostate-specific antigen</sub><br><sub>[2857-1](https://loinc.org/2857-1/)</sub> | **≤&nbsp;2.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [126](#ref-126) |
|  | **≤&nbsp;3.5** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [126](#ref-126) |
|  | **≤&nbsp;4.5** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [126](#ref-126) |
|  | **≤&nbsp;6.5** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [126](#ref-126) |

### Toxic metals

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Al**<br><sub>Aluminum (serum)</sub><br><sub>[5574-9](https://loinc.org/5574-9/)</sub> | **≤&nbsp;15** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **As**<br><sub>Arsenic (whole blood)</sub><br><sub>[5583-0](https://loinc.org/5583-0/)</sub> | **≤&nbsp;13** | µg/L<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [128](#ref-128) |
| **Hg**<br><sub>Mercury (whole blood)</sub><br><sub>[5685-3](https://loinc.org/5685-3/)</sub> | **≤&nbsp;10** | µg/L<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [128](#ref-128) |
| **Ni**<br><sub>Nickel (blood)</sub><br><sub>[5702-6](https://loinc.org/5702-6/)</sub> | **≤&nbsp;2** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [129](#ref-129) |
| **Pb**<br><sub>Lead (whole blood)</sub><br><sub>[77307-7](https://loinc.org/77307-7/)</sub> | **≤&nbsp;35** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
<!-- generated:tables:end -->

<!-- generated:calculations:start -->
### Derived calculations

| Calculation | Formula | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-- | :-: | :-- | :-- | :-- | :-: |
| **non-HDL-C**<br><sub>Non-HDL cholesterol</sub><br><sub>[43396-1](https://loinc.org/43396-1/)</sub> | `tc - hdl`<br><sub>tc ← `total-cholesterol` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [131](#ref-131)</sub> | **70&nbsp;–&#8288;&nbsp;99** | mg/dL | All adults | 🔵&nbsp;Functional | [132](#ref-132) |
| **HOMA-IR**<br><sub>Insulin resistance index</sub><br><sub>[47214-2](https://loinc.org/47214-2/)</sub> | `(glucose * insulin) / 405`<br><sub>glucose ← `fasting-glucose` (mg/dL), insulin ← `fasting-insulin` (µIU/mL) · [133](#ref-133)</sub> | **≤&nbsp;1** | ratio | All adults | 🔵&nbsp;Functional | [134](#ref-134) |
| **TG/HDL**<br><sub>Triglyceride/HDL cholesterol ratio</sub> | `tg / hdl`<br><sub>tg ← `triglycerides` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [135](#ref-135)</sub> | **≤&nbsp;2** | ratio | All adults | 🔵&nbsp;Functional | [136](#ref-136) |
| **FIB-4**<br><sub>Fibrosis-4 index</sub><br><sub>[98488-0](https://loinc.org/98488-0/)</sub> | `(age * ast) / (platelets * pow(alt, 0.5))`<br><sub>ast ← `ast` (U/L), alt ← `alt` (U/L), platelets ← `platelets` (10^3/µL) · [137](#ref-137)</sub> | **≤&nbsp;1.3** | index | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [138](#ref-138) |
| **TSAT**<br><sub>Transferrin saturation</sub><br><sub>[2502-3](https://loinc.org/2502-3/)</sub> | `(iron / tibc) * 100`<br><sub>iron ← `serum-iron` (µg/dL), tibc ← `tibc` (µg/dL) · [139](#ref-139)</sub> | **25&nbsp;–&#8288;&nbsp;40** | % | All adults | 🔵&nbsp;Functional | [140](#ref-140) |
<!-- generated:calculations:end -->

## Use the data

The data is published as JSON, CSV and an experimental FHIR R4 export, regenerated from the YAML sources on every change:

| Format | URL |
| :-- | :-- |
| JSON | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.json` |
| JSON (CDN) | `https://cdn.jsdelivr.net/gh/Biokub/longevity-ranges@main/dist/longevity-ranges.json` |
| CSV (biomarkers) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.csv` |
| CSV (calculations) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges-calculations.csv` |
| FHIR R4 (experimental) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.fhir.json` |

The JSON carries `biomarkers`, derived `calculations`, and the declared `populations`. The FHIR export is a lossy convenience mapping (`ObservationDefinition.qualifiedInterval`): `optimal` is not a laboratory reference interval, open bounds and the sex/ancestry override rules are not native FHIR concepts, and sources sit in custom extensions.

Pin a release tag instead of `main` (for example `@v1.0.0`) if you need stable values.

The same files are published on npm as [`longevity-ranges`](https://www.npmjs.com/package/longevity-ranges):

```bash
npm install longevity-ranges
```

```js
import data from "longevity-ranges/json" with { type: "json" };
const { biomarkers } = data;
// or: const { biomarkers } = require("longevity-ranges");
// other files: "longevity-ranges/csv", "longevity-ranges/calculations.csv", "longevity-ranges/fhir.json"
```

Or fetch the JSON directly:

```js
const url = "https://cdn.jsdelivr.net/gh/Biokub/longevity-ranges@main/dist/longevity-ranges.json";
const { biomarkers } = await fetch(url).then((r) => r.json());

/** Optimal range for a biomarker, given sex ("male" | "female") and age. */
function optimalRange(id, sex, age) {
  const b = biomarkers.find((x) => x.id === id);
  const fits = (r) => (r.age.min ?? 0) <= age && age <= (r.age.max ?? Infinity);
  const range =
    b.ranges.find((r) => r.sex === sex && fits(r)) ?? b.ranges.find((r) => r.sex === "all" && fits(r));
  return range && { ...range.optimal, unit: b.unit };
}

optimalRange("apob", "male", 42); // { min: 20, max: 60, unit: "mg/dL" }
```

Each biomarker looks like this:

```json
{
  "id": "apob",
  "code": "APO_B",
  "name": { "en": "Apolipoprotein B", "fr": "Apolipoprotéine B" },
  "abbreviation": "ApoB",
  "category": "lipids",
  "unit": "mg/dL",
  "loinc": "1884-6",
  "ranges": [
    {
      "sex": "all",
      "ancestry": "all",
      "age": { "min": null, "max": null },
      "optimal": { "min": 20, "max": 60 },
      "basis": "longevity",
      "source": { "citation": "Peter Attia (Outlive / AMA #43) 2022 (...)", "urls": ["https://..."] }
    }
  ]
}
```

`null` bounds are open-ended. `ancestry` defaults to `all`; a specific row overrides it. When a biomarker has a sourced `si` conversion, its ranges also carry `optimal_si`. `loinc` is the [LOINC](https://loinc.org) code of the test, the international standard used by labs and health records, so you can match the data to lab results. The full contracts are in [`schema/biomarker.schema.json`](schema/biomarker.schema.json), [`schema/calculation.schema.json`](schema/calculation.schema.json) and [`schema/defs.schema.json`](schema/defs.schema.json).

## Related projects

Other open resources that overlap with, or complement, this repository:

| Project | What it offers | How it differs |
| :-- | :-- | :-- |
| [markwk/awesome-biomarkers](https://github.com/markwk/awesome-biomarkers) | Curated list of biomarkers and blood tests, a JSON database (392 tests) and a Google Sheets tracker. | Broad scope, including urine, microbiology, pregnancy, STIs and blood typing; descriptive rather than longevity-target focused. |
| [jackmis610/longevity-biomarker-heatmap](https://github.com/jackmis610/longevity-biomarker-heatmap) | 135 longevity markers mapped to mortality, CVD, cancer, dementia and frailty through 519 citation-backed, per-SD-standardised hazard ratios, with risk-optimal ranges. | An evidence and hazard-ratio map rather than a sourced optimal-range reference; includes non-blood measures (VO₂max, DEXA, blood pressure, sleep, cognition, epigenetic clocks). |
| [SeanZoR/bio-optimals](https://github.com/SeanZoR/bio-optimals) | JSON dataset of 57 biomarkers, 27 derived calculations and 7 multi-marker interpreters, with optimal, borderline and abnormal thresholds. | Closest dataset in scope, but thresholds are aggregated from longevity-tools.com without a verbatim source quote per bound. |
| [purpledaisy-studio/clinical-biomarkers](https://github.com/purpledaisy-studio/clinical-biomarkers) | Machine-readable encyclopedia of 500 blood analytes: standard and optimal ranges, mechanisms, differential diagnoses, citations, plus PhenoAge and CKD-EPI calculators. | Broader clinical scope with less per-bound sourcing; CC BY 4.0 data and MIT code, the same split-licence model. |
| [maccman/awesome-health-stack](https://github.com/maccman/awesome-health-stack) | Directory of US services for blood testing, body scans, wearables and at-home draws, with prices. | Points to testing services rather than reference ranges. |

## Methodology and known gaps

Each range was checked against the page it cites. Where the source did not state the number, the range was aligned to the source or given a source that does. The rule is strict: **every bound appears, word for word, in a cited source**, and each range carries that quote and the date it was checked. If a source gives only an upper limit, the lower bound is left open rather than invented. Where several sources disagree, the range follows the one it cites, not an average. Derived calculations follow the same rule for their formula and constants: the formula cites a source with a verbatim quote, and its optimal range cites its own source. SI conversion factors are cited per biomarker.

<!-- generated:gaps:start -->
- **Basis mix:** 76 ranges 🟢 longevity, 79 🔵 functional, 91 ⚪ lab reference. Moving lab-reference rows to outcome-based targets is the main open work.
- **Source links:** all 246 ranges link to at least one source. Some publishers block automated link checkers, so a link that fails in a script may still open in a browser.
- **LOINC:** 147 of 149 biomarkers carry a LOINC code. Missing: `klotho`, `vitamin-k2`.
- **Units:** 36 of 149 biomarkers include a sourced SI conversion; the rest are reported in conventional US units only.
- **Calculations:** 5 derived calculations with a sourced formula.
- **Ancestry:** 0 ancestry-specific ranges among 4 declared populations (see data/populations.yaml).
<!-- generated:gaps:end -->

Help closing these gaps is the most valuable contribution you can make.

## References

<!-- generated:references:start -->
1. <a id="ref-1"></a>Faaborg-Andersen et al. 2023, Eur J Prev Cardiol: U-shaped ApoA1 mortality in UK Biobank (upper bound); Lamkin Clinic functional optimal range (lower bound) · [academic.oup.com](https://academic.oup.com/eurjpc/article-abstract/30/4/293/6815667) · [lamkinclinic.com](https://lamkinclinic.com/apolipoprotein-a1/)
2. <a id="ref-2"></a>Peter Attia (Outlive / AMA #43) 2022 (ceiling ~60 mg/dL, target 30-40; lower is better, no biological floor) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/) · [peterattiamd.com](https://peterattiamd.com/ama43/)
3. <a id="ref-3"></a>ARUP Laboratories Test Directory, Galectin-3, Serum (test 2007138) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/2007138)
4. <a id="ref-4"></a>U-shaped HDL-C mortality curve (nadir ~50-60 mg/dL men, risk inflection ~80; PubMed 37971636, 41284745, 28419274) · [PubMed 37971636](https://pubmed.ncbi.nlm.nih.gov/37971636/) · [PubMed 41284745](https://pubmed.ncbi.nlm.nih.gov/41284745/) · [PubMed 28419274](https://pubmed.ncbi.nlm.nih.gov/28419274/)
5. <a id="ref-5"></a>U-shaped HDL-C mortality curve: lowest death risk at 58-74 mg/dL in women; excess mortality from 116 mg/dL in women (Madsen et al. 2017, Eur Heart J) · [PubMed 37971636](https://pubmed.ncbi.nlm.nih.gov/37971636/) · [PubMed 41284745](https://pubmed.ncbi.nlm.nih.gov/41284745/) · [PubMed 28419274](https://pubmed.ncbi.nlm.nih.gov/28419274/)
6. <a id="ref-6"></a>Vanderbilt University Medical Center, High Sensitivity Troponin Fact Sheet and Suspected ACS Evaluation Pathway (2024) · [testmenu.com](https://www.testmenu.com/vanderbiltmedicallabs/TestDirectory/SiteFile?fileName=sidebar%5CHighSensTroponinFactSheetSuspectedACSEvalPath.pdf)
7. <a id="ref-7"></a>AHA/ACC 2018 (LDL <70 mg/dL for very high risk); Attia (LDL <30 associated with very low ASCVD risk) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/CIR.0000000000000625) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/)
8. <a id="ref-8"></a>Labcorp, LDL-P Information (test 123828, NMR risk categories) · [labcorp.com](https://www.labcorp.com/tests/123828/ldl-p)
9. <a id="ref-9"></a>Lamkin Clinic, Lab Reference Library: Lp-PLA2 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/lp-pla2/)
10. <a id="ref-10"></a>Kronenberg et al. 2022, European Atherosclerosis Society consensus statement on lipoprotein(a), Eur Heart J · [PubMed 36036785](https://pubmed.ncbi.nlm.nih.gov/36036785/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9639807/)
11. <a id="ref-11"></a>Echouffo-Tcheugui et al., Am J Med 2022 (ARIC study; citing ESC heart failure guidelines) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10208080/)
12. <a id="ref-12"></a>Lamkin Clinic, Lab Reference Library: Oxidized LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/oxidized-ldl/)
13. <a id="ref-13"></a>Lamkin Clinic, Lab Reference Library: Small Dense LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/small-dense-ldl/)
14. <a id="ref-14"></a>NCEP Adult Treatment Panel III (NHLBI), At-a-Glance Quick Desk Reference, 2001 · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/files/docs/guidelines/atglance.pdf)
15. <a id="ref-15"></a>Lamkin Clinic, Lab Reference Library: Triglycerides (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglycerides/)
16. <a id="ref-16"></a>FMP Essentials, TMAO and Cardiovascular Risk: A Clinician's Guide (interpretation ranges) · [fmpessentials.com](https://www.fmpessentials.com/blog/tmao-gut-heart-connection)
17. <a id="ref-17"></a>Ascension HealthHub, VLDL Cholesterol (reviewed 2025) · [cmhl.ascension.org](https://cmhl.ascension.org/hematology/diagnosis/vldl-cholesterol)
18. <a id="ref-18"></a>Lamkin Clinic, Lab Reference Library: Adiponectin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/adiponectin/)
19. <a id="ref-19"></a>Lamkin Clinic, Lab Reference Library: C-Peptide (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/c-peptide/)
20. <a id="ref-20"></a>Time in Tight Range consensus 70-140 mg/dL (International Consensus on Time in Range, Diabetes Care 2019; TITR review Dom 2024) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6467165/) · [onlinelibrary.wiley.com](https://onlinelibrary.wiley.com/doi/10.1111/dom.16033)
21. <a id="ref-21"></a>Lamkin Clinic, Lab Reference Library: Fasting Glucose (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-glucose/)
22. <a id="ref-22"></a>Lilium Diagnostics, Fructosamine Blood Test (laboratory reference range) · [liliumdiagnostics.ca](https://www.liliumdiagnostics.ca/products/fructosamine)
23. <a id="ref-23"></a>Rupa Health, Optimal Ranges (Labcorp column) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
24. <a id="ref-24"></a>Lamkin Clinic, Lab Reference Library: Fasting Insulin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-insulin/)
25. <a id="ref-25"></a>Lamkin Clinic, Lab Reference Library: Leptin (standard range for normal BMI) · [lamkinclinic.com](https://lamkinclinic.com/leptin/)
26. <a id="ref-26"></a>Lamkin Clinic, Lab Reference Library: Uric Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/uric-acid/)
27. <a id="ref-27"></a>Németh et al., PLoS One 2017; systematic review and meta-analysis of plasma ADMA reference ranges · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5426758/)
28. <a id="ref-28"></a>Pearson et al. 2003, AHA/CDC scientific statement on markers of inflammation and cardiovascular disease, Circulation · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
29. <a id="ref-29"></a>University of Washington Department of Laboratory Medicine, D-Dimer Quantitative Test Guide · [dlmp.uw.edu](https://dlmp.uw.edu/test-guide/view/DDI)
30. <a id="ref-30"></a>OptimalDX, Biomarkers of Inflammation and Oxidation: ESR (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/biomarkers-of-inflammation-and-oxidation-esr)
31. <a id="ref-31"></a>Lamkin Clinic, Lab Reference Library: Fibrinogen (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fibrinogen/)
32. <a id="ref-32"></a>Labcorp, GlycA Information (test 123850, NMR assay) · [labcorp.com](https://www.labcorp.com/tests/123850/glyca)
33. <a id="ref-33"></a>AHA/CDC consensus (Pearson 2003) (<1.0) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
34. <a id="ref-34"></a>Lamkin Clinic, Lab Reference Library: Interleukin-6 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/interleukin-6/)
35. <a id="ref-35"></a>Lamkin Clinic Lab Reference Library, MMP-9 (Matrix Metalloproteinase 9) · [lamkinclinic.com](https://lamkinclinic.com/mmp-9/)
36. <a id="ref-36"></a>Lamkin Clinic, Lab Reference Library: Myeloperoxidase (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/myeloperoxidase/)
37. <a id="ref-37"></a>Bruun et al., Pract Lab Med 2024; establishing suPAR reference intervals in Northern European adults · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10884968/)
38. <a id="ref-38"></a>OptimalDX, Inflammation Part 7: Establishing Cytokine Ranges (Mayo Clinic cytokine panel reference values) · [optimaldx.com](https://www.optimaldx.com/research-blog/inflammation-cytokines-part-5)
39. <a id="ref-39"></a>Lamkin Clinic, Lab Reference Library: GDF-15 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/gdf-15/)
40. <a id="ref-40"></a>Lamkin Clinic, Lab Reference Library: Klotho (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/klotho/)
41. <a id="ref-41"></a>NHLBI, Calculate Your BMI: Standard BMI Calculator (BMI categories) · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)
42. <a id="ref-42"></a>American Heart Association, Understanding Blood Pressure Readings (blood pressure categories) · [heart.org](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings)
43. <a id="ref-43"></a>Tomkinson et al. 2025, Journal of Sport and Health Science: International norms for adult handgrip strength (P90); Leong et al. 2015, The Lancet (PURE): grip strength and mortality · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11863340/) · [PubMed 25982160](https://pubmed.ncbi.nlm.nih.gov/25982160/)
44. <a id="ref-44"></a>Mandsager et al. 2018, JAMA Network Open: cardiorespiratory fitness and long-term mortality (elite ≥97.7th percentile estimated METs) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6324439/)
45. <a id="ref-45"></a>OptimalDX, Protein Biomarkers: Albumin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-albumin)
46. <a id="ref-46"></a>Lamkin Clinic, Lab Reference Library: ALP (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/alp/)
47. <a id="ref-47"></a>Lamkin Clinic, Lab Reference Library: ALT (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/alt/)
48. <a id="ref-48"></a>Lamkin Clinic, Lab Reference Library: AST (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ast/)
49. <a id="ref-49"></a>Mayo Clinic Laboratories, Creatine Kinase (CK), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8336)
50. <a id="ref-50"></a>Mayo Clinic Laboratories, Bilirubin, Direct, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81787/bilirubin-direct-serum)
51. <a id="ref-51"></a>Lamkin Clinic, Lab Reference Library: GGT (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ggt/)
52. <a id="ref-52"></a>OptimalDX, Protein Biomarkers: Total Globulin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-total-globulin)
53. <a id="ref-53"></a>OptimalDX, Biomarkers of Liver and Gallbladder Function: LDH (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/biomarkers-of-liver-and-gallbladder-function-ldh)
54. <a id="ref-54"></a>Mayo Clinic Laboratories, Lipase, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8328)
55. <a id="ref-55"></a>Lamkin Clinic, Lab Reference Library: Total Bilirubin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-bilirubin/)
56. <a id="ref-56"></a>Mayo Clinic Laboratories, Comprehensive Metabolic Panel, Serum (CMAMA) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/113631)
57. <a id="ref-57"></a>Lamkin Clinic, Lab Reference Library: BUN (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/bun/)
58. <a id="ref-58"></a>Lamkin Clinic, Lab Reference Library: Creatinine (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/creatinine/)
59. <a id="ref-59"></a>Mayo Clinic Laboratories, Creatinine with eGFR, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/48216/creatinine-with-estimated-glomerular-filtration-rate-egfr-serum)
60. <a id="ref-60"></a>Lamkin Clinic, Lab Reference Library: Cystatin C (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cystatin-c/)
61. <a id="ref-61"></a>KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD (GFR category G1) · [kdigo.org](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf)
62. <a id="ref-62"></a>National Kidney Foundation, Urine Albumin-Creatinine Ratio (uACR) · [kidney.org](https://www.kidney.org/kidney-failure-risk-factor-urine-albumin-creatinine-ratio-uacr)
63. <a id="ref-63"></a>Lamkin Clinic, Lab Reference Library: Free T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/free-t3/)
64. <a id="ref-64"></a>Lamkin Clinic, Lab Reference Library: Free T4 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/free-t4/)
65. <a id="ref-65"></a>Lamkin Clinic, Lab Reference Library: Reverse T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/reverse-t3/)
66. <a id="ref-66"></a>Lamkin Clinic, Lab Reference Library: Thyroglobulin Antibodies (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/thyroglobulin-antibodies/)
67. <a id="ref-67"></a>Lamkin Clinic, Lab Reference Library: Thyroid Peroxidase Antibodies (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/tpo-antibodies/)
68. <a id="ref-68"></a>Cleveland Clinic, Thyroid Antibodies: What They Are, Types, Levels & Tests (2025) · [my.clevelandclinic.org](https://my.clevelandclinic.org/health/diagnostics/thyroid-antibodies)
69. <a id="ref-69"></a>Lamkin Clinic, Lab Reference Library: TSH (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/tsh/)
70. <a id="ref-70"></a>Mayo Clinic Laboratories, Testosterone, Total and Bioavailable, Serum (TTBS) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/80065)
71. <a id="ref-71"></a>Lamkin Clinic, Lab Reference Library: Dihydrotestosterone (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dht/)
72. <a id="ref-72"></a>Lamkin Clinic, Lab Reference Library: Dihydrotestosterone (female reference range) · [lamkinclinic.com](https://lamkinclinic.com/dht/)
73. <a id="ref-73"></a>Mayo Clinic Laboratories, Estrone, Serum (adult reference values), Tanner stage V · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81418/estrone-serum)
74. <a id="ref-74"></a>Lamkin Clinic, Lab Reference Library: Estradiol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
75. <a id="ref-75"></a>Lamkin Clinic, Lab Reference Library: Estradiol (standard range, follicular phase) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
76. <a id="ref-76"></a>Mayo Clinic Laboratories, Follicle-Stimulating Hormone (FSH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602753)
77. <a id="ref-77"></a>Quest Diagnostics, Testosterone Free, Calculation (adult reference range, 18-69 years) · [testdirectory.questdiagnostics.com](https://testdirectory.questdiagnostics.com/test/test-detail/18944/testosterone-free?cc=MASTER)
78. <a id="ref-78"></a>Mayo Clinic Laboratories, Luteinizing Hormone (LH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602752)
79. <a id="ref-79"></a>Mayo Clinic Laboratories, Progesterone, Serum (adult reference values) · [mayocliniclabs.com](https://mayocliniclabs.com/test-catalog/overview/8141/progesterone-serum)
80. <a id="ref-80"></a>Lamkin Clinic, Lab Reference Library: Prolactin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/prolactin/)
81. <a id="ref-81"></a>Lamkin Clinic, Lab Reference Library: SHBG (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/shbg/)
82. <a id="ref-82"></a>Lamkin Clinic, Lab Reference Library: Total Testosterone (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-testosterone/)
83. <a id="ref-83"></a>MedlinePlus (US National Library of Medicine), Testosterone test · [medlineplus.gov](https://medlineplus.gov/ency/article/003707.htm)
84. <a id="ref-84"></a>Rupa Health, Optimal Ranges (Labcorp column; Access Medical Labs and Boston Heart agree) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
85. <a id="ref-85"></a>Lamkin Clinic, Lab Reference Library: Cortisol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cortisol/)
86. <a id="ref-86"></a>Mayo Clinic Laboratories, Dehydroepiandrosterone (DHEA), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81405/dehydroepiandrosterone-dhea-serum)
87. <a id="ref-87"></a>Lamkin Clinic, Lab Reference Library: DHEA-S (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dhea-s/)
88. <a id="ref-88"></a>Lamkin Clinic, Lab Reference Library: IGF-1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/igf-1/)
89. <a id="ref-89"></a>Lamkin Clinic, Lab Reference Library: IGFBP-3 (functional medicine age-specific target) · [lamkinclinic.com](https://lamkinclinic.com/igfbp-3/)
90. <a id="ref-90"></a>Holick 2011/2024 Endocrine Society (preferred 40-60 ng/mL); SBEM/SPBC 2020 (ideal 30-60, do not exceed 60); Quest (40-60 optimal) · [doi.org](https://doi.org/10.1210/jc.2011-0385) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10522078/) · [questdiagnostics.com](https://www.questdiagnostics.com/content/dam/corporate/unrestricted/documents/other/coverage-and-coding/Clinical_Focus_Vitamin_D_Aid_(002).pdf)
91. <a id="ref-91"></a>Lamkin Clinic, Lab Reference Library: Vitamin B1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitb1/)
92. <a id="ref-92"></a>Lamkin Clinic, Lab Reference Library: Vitamin B12 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitamin-b12/)
93. <a id="ref-93"></a>Mayo Clinic Laboratories, Vitamin B6 Profile, Plasma (pyridoxal 5-phosphate) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/42360)
94. <a id="ref-94"></a>Lamkin Clinic, Lab Reference Library: CoQ10 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/coq10/)
95. <a id="ref-95"></a>Lamkin Clinic, Lab Reference Library: Folate (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/folate/)
96. <a id="ref-96"></a>Lamkin Clinic, Lab Reference Library: Homocysteine (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/homocysteine/)
97. <a id="ref-97"></a>North West London Pathology, Vitamin B12 (active) test information (interpretation per NICE NG239) · [nwlpathology.nhs.uk](https://www.nwlpathology.nhs.uk/test/vitamin-b12/)
98. <a id="ref-98"></a>Lamkin Clinic, Lab Reference Library: Vitamin K2 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitk2/)
99. <a id="ref-99"></a>Lamkin Clinic, Lab Reference Library: Methylmalonic Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/methylmalonic-acid/)
100. <a id="ref-100"></a>WHO red blood cell folate threshold for neural tube defect prevention, as applied in Am J Clin Nutr 2019;109(5):1452-1461 · [PubMed 31005964](https://pubmed.ncbi.nlm.nih.gov/31005964/)
101. <a id="ref-101"></a>Rupa Health, Optimal Ranges (Access Medical Labs column) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
102. <a id="ref-102"></a>Lamkin Clinic, Lab Reference Library: Ceruloplasmin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ceruloplasmin/)
103. <a id="ref-103"></a>Rupa Health, Optimal Ranges (Access Medical Labs column; Labcorp and Boston Heart list only the lower bound) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
104. <a id="ref-104"></a>Lamkin Clinic, Lab Reference Library: Copper (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/copper/)
105. <a id="ref-105"></a>WHO 2013, urinary iodine concentration criteria for assessing iodine nutrition · [who.int](https://who.int/data/nutrition/nlis/info/iodine-deficiency) · [who.int](https://who.int/publications/i/item/WHO-NMH-NHD-EPG-13.1)
106. <a id="ref-106"></a>CKD Prognosis Consortium meta-analysis (lowest all-cause mortality 4.0-4.5 mmol/L; PMC5930249) · [PMC5930249](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5930249/)
107. <a id="ref-107"></a>MaGNet 2022 (0.85-0.95 mmol/L = 2.07-2.31 mg/dL; Rosanoff et al., Eur J Nutr); Rotterdam Study (lowest risk 1.97-2.14 mg/dL; Kieboom 2016 JAHA) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9186275/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4859391/)
108. <a id="ref-108"></a>Hayward et al. 2017, PLoS One: U-shaped relationship between serum phosphate and cardiovascular risk (lowest event frequency at phosphate 1.01-1.25 mmol/L) · [journals.plos.org](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0184774)
109. <a id="ref-109"></a>Lamkin Clinic, Lab Reference Library: RBC Magnesium (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/rbc-magnesium/)
110. <a id="ref-110"></a>Lamkin Clinic, Lab Reference Library: Selenium (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/selenium/)
111. <a id="ref-111"></a>Lamkin Clinic, Lab Reference Library: Zinc (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/zinc/)
112. <a id="ref-112"></a>Lamkin Clinic, Lab Reference Library: Iron (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron/)
113. <a id="ref-113"></a>Lamkin Clinic, Lab Reference Library: Ferritin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ferritin/)
114. <a id="ref-114"></a>Mayo Clinic Laboratories, Transferrin, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/34623)
115. <a id="ref-115"></a>Lamkin Clinic, Lab Reference Library: TIBC (standard range) · [lamkinclinic.com](https://lamkinclinic.com/tibc/)
116. <a id="ref-116"></a>OmegaQuant Analytics, Omega-3 Index Complete report (reference ranges cover about 99% of US adults) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
117. <a id="ref-117"></a>Simopoulos 2002 (Omega-6:3 ratio) (<4:1 optimal) · [PubMed 12442909](https://pubmed.ncbi.nlm.nih.gov/12442909/)
118. <a id="ref-118"></a>Harris & von Schacky (Omega-3 Index risk zones); OmegaQuant Analytics desirable range · [PubMed 18541601](https://pubmed.ncbi.nlm.nih.gov/18541601/) · [PubMed 15208005](https://pubmed.ncbi.nlm.nih.gov/15208005/) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
119. <a id="ref-119"></a>Mayo Clinic Laboratories, Complete Blood Cell Count (CBC) with Differential, Blood (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/9109)
120. <a id="ref-120"></a>Ni et al. 2024, Front Public Health: hemoglobin levels and cause-specific and all-cause mortality among older adults (Shenzhen Healthy Ageing Research) · [frontiersin.org](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2024.1435283/full)
121. <a id="ref-121"></a>MedlinePlus (US National Library of Medicine), Complete blood count · [medlineplus.gov](https://medlineplus.gov/ency/article/003642.htm)
122. <a id="ref-122"></a>Tonelli et al. 2019, PLoS One: red cell distribution width and clinical outcomes in 3.16 million Alberta adults · [PubMed 30865651](https://pubmed.ncbi.nlm.nih.gov/30865651/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6415845/)
123. <a id="ref-123"></a>Baltimore Longitudinal Study of Aging (lowest mortality 3.5-6.0 x10^3/uL; PMC2646088) · [PMC2646088](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2646088/)
124. <a id="ref-124"></a>Catalona et al. 1998, JAMA: use of the percentage of free PSA to enhance differentiation of prostate cancer from benign disease · [PubMed 9605898](https://pubmed.ncbi.nlm.nih.gov/9605898/)
125. <a id="ref-125"></a>Oesterling et al. 1995, J Urol: age-specific reference ranges for free, complexed and total PSA (95th percentile) · [PubMed 7543605](https://pubmed.ncbi.nlm.nih.gov/7543605/)
126. <a id="ref-126"></a>Oesterling et al. 1993, JAMA: age-specific reference ranges for serum PSA (Olmsted County, 95th percentile) · [PubMed 7688054](https://pubmed.ncbi.nlm.nih.gov/7688054/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11060750/)
127. <a id="ref-127"></a>ARUP Laboratories, Aluminum, Serum (reference interval) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/0099266)
128. <a id="ref-128"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183)
129. <a id="ref-129"></a>Mayo Clinic Laboratories, Nickel, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8622)
130. <a id="ref-130"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB); Lanphear et al. 2018, Lancet Public Health · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183) · [PubMed 29544878](https://pubmed.ncbi.nlm.nih.gov/29544878/)
131. <a id="ref-131"></a>OptimalDX, Lipid Biomarkers: Non-HDL Cholesterol · [optimaldx.com](https://www.optimaldx.com/research-blog/lipid-biomarkers-non-hdl-cholesterol)
132. <a id="ref-132"></a>OptimalDX, Lipid Biomarkers: Non-HDL Cholesterol (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/lipid-biomarkers-non-hdl-cholesterol)
133. <a id="ref-133"></a>Matthews et al. 1985, Diabetologia (HOMA model); Sama et al. 2021, PMC8693111 (mg/dL formula) · [PubMed 3899825](https://pubmed.ncbi.nlm.nih.gov/3899825/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC8693111/)
134. <a id="ref-134"></a>Lamkin Clinic, Lab Reference Library: HOMA-IR (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/homa-ir/)
135. <a id="ref-135"></a>Lamkin Clinic, Lab Reference Library: Triglyceride/HDL Ratio · [lamkinclinic.com](https://lamkinclinic.com/triglyceride-hdl-ratio/)
136. <a id="ref-136"></a>Lamkin Clinic, Lab Reference Library: Triglyceride/HDL Ratio (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglyceride-hdl-ratio/)
137. <a id="ref-137"></a>University of Washington, Hepatitis C Online: Fibrosis-4 (FIB-4) Calculator · [hepatitisc.uw.edu](https://www.hepatitisc.uw.edu/page/clinical-calculators/fib-4)
138. <a id="ref-138"></a>AASLD Liver Fellow Network, Why are non-invasive risk scores such as FIB-4 used in clinical practice? · [aasld.org](https://www.aasld.org/liver-fellow-network/core-series/why-series/why-are-non-invasive-risk-scores-such-fib-4-used)
139. <a id="ref-139"></a>Lamkin Clinic, Lab Reference Library: Transferrin Saturation · [lamkinclinic.com](https://lamkinclinic.com/iron-saturation/)
140. <a id="ref-140"></a>Lamkin Clinic, Lab Reference Library: Transferrin Saturation (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron-saturation/)
<!-- generated:references:end -->

## Contributing

Corrections and new biomarkers are welcome, as long as **every number comes with a source**.

1. Edit or add a file in [`data/biomarkers/<category>/<id>.yaml`](data/biomarkers), or a derived metric in [`data/calculations/<category>/<id>.yaml`](data/calculations).
2. Run `npm install` once, then `npm run build`. It validates every file and regenerates `dist/` and this README.
3. Open a pull request explaining the change and linking the source.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the file format and review criteria.

## Citation

If you use this dataset in a publication or product, please credit it:

> Biokub. *Longevity Ranges: an open reference of optimal biomarker ranges for longevity.* 2026. https://github.com/Biokub/longevity-ranges

A machine-readable [`CITATION.cff`](CITATION.cff) is included, so GitHub's "Cite this repository" button works.

## License

- **Data** (`data/`, `dist/`): [CC BY 4.0](LICENSE-DATA). Free to use, including commercially, with attribution.
- **Code** (`scripts/`, `schema/`): [MIT](LICENSE).

This material contains content from LOINC (https://loinc.org). LOINC is copyright © Regenstrief Institute, Inc. and the Logical Observation Identifiers Names and Codes (LOINC) Committee and is available at no cost under the license at https://loinc.org/license.

---

<div align="center">
<sub>Maintained by <a href="https://biokub.com">Biokub</a>, physiological intelligence for health coaches.</sub>
</div>
