<div align="center">

# Longevity Ranges

**Optimal blood biomarker and longevity metric ranges, each one sourced.**<br>
An open, machine-readable reference for clinicians, coaches, researchers and developers.

<!-- generated:badges:start -->
[![Biomarkers](https://img.shields.io/badge/biomarkers-144-2f855a)](#biomarkers)
[![Longevity metrics](https://img.shields.io/badge/longevity%20metrics-17-6b46c1)](#longevity-metrics)
[![Ranges](https://img.shields.io/badge/ranges-277-2b6cb0)](#the-ranges)
[![Calculations](https://img.shields.io/badge/calculations-14-805ad5)](#derived-calculations)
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

Blood biomarkers and non-blood longevity metrics are shown in separate sections. Blood biomarkers are laboratory tests; longevity metrics (body composition, bone health, vital signs, vascular and cardiac imaging, physical function and sleep) are non-blood measures included with the same source and range structure; they are not diagnostic lab tests.

Each lab biomarker links to its **LOINC** code when one exists, the international identifier of the lab test, so results from any lab can be matched unambiguously.

Ranges are expressed in **conventional US units** (mg/dL, ng/mL, …), one primary unit per entry. Where a validated conversion exists, the SI unit (mmol/L, µmol/L, …) is shown under the unit in the tables and the converted bounds are included in JSON and CSV. Cycle-dependent female hormones use the phase named in the source (follicular or luteal). Fatty acids are percentages of total red blood cell fatty acids.

Where a source gives a distinct threshold for a defined population, a range carries an `ancestry` field (see [`data/populations.yaml`](data/populations.yaml)). An ancestry-specific row overrides the default `all` row; no ancestry-specific numeric range is added without a source that states it, and `note` fields carry context where distribution differs but the threshold does not (see Lp(a) and eGFR).

**Reading the tables.** `≤ 1` means 1 or below, `≥ 90` means 90 or above, `20 – 60` is inclusive. Where a sex-specific row exists, it overrides the "All adults" row for that sex. "y" means years of age.

## The ranges

<!-- generated:index:start -->
**Biomarkers**

| Category | Biomarkers | Ranges |
| :-- | --: | --: |
| [Lipids & cardiovascular](#lipids--cardiovascular) | 16 | 18 |
| [Glucose & metabolic health](#glucose--metabolic-health) | 9 | 11 |
| [Inflammation](#inflammation) | 12 | 14 |
| [Longevity & aging](#longevity--aging) | 2 | 2 |
| [Liver, pancreas & enzymes](#liver-pancreas--enzymes) | 12 | 14 |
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
| **Subtotal biomarkers** | **144** | **189** |

**Longevity metrics**

| Category | Longevity metrics | Ranges |
| :-- | --: | --: |
| [Body composition](#body-composition) | 6 | 15 |
| [Bone health](#bone-health) | 1 | 1 |
| [Vital signs](#vital-signs) | 3 | 3 |
| [Vascular & cardiac imaging](#vascular--cardiac-imaging) | 2 | 2 |
| [Physical function](#physical-function) | 2 | 50 |
| [Sleep](#sleep) | 3 | 3 |
| **Subtotal longevity metrics** | **17** | **74** |

**Derived calculations**

| Calculation set | Ranges |
| :-- | --: |
| [Derived calculations](#derived-calculations) | 14 |

**Total: 161 entries (144 biomarkers, 17 longevity metrics), 277 ranges.**
<!-- generated:index:end -->

<!-- generated:tables:start -->
### Biomarkers

#### Lipids & cardiovascular

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **ApoA1**<br><sub>Apolipoprotein A1</sub><br><sub>[1869-7](https://loinc.org/1869-7/)</sub> | **140&nbsp;–&#8288;&nbsp;190** | mg/dL | All adults | 🟢&nbsp;Longevity | [1](#ref-1) |
| **ApoB**<br><sub>Apolipoprotein B</sub><br><sub>[1884-6](https://loinc.org/1884-6/)</sub> | **≤&nbsp;60** | mg/dL | All adults | 🟢&nbsp;Longevity | [2](#ref-2) |
| **Galectin-3**<br><sub>Galectin-3</sub><br><sub>[62419-7](https://loinc.org/62419-7/)</sub> | **≤&nbsp;17.8** | ng/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [3](#ref-3) |
| **HDL-C**<br><sub>HDL cholesterol</sub><br><sub>[2085-9](https://loinc.org/2085-9/)</sub> | **54&nbsp;–&#8288;&nbsp;77** | mg/dL<br><sub>SI: mmol/L</sub> | Men | 🟢&nbsp;Longevity | [4](#ref-4) |
|  | **69&nbsp;–&#8288;&nbsp;97** | mg/dL<br><sub>SI: mmol/L</sub> | Women | 🟢&nbsp;Longevity | [4](#ref-4) |
| **hs-cTnT**<br><sub>High-sensitivity cardiac troponin T</sub><br><sub>[67151-1](https://loinc.org/67151-1/)</sub> | **≤&nbsp;14** | ng/L | Women | ⚪&nbsp;Lab&nbsp;reference | [5](#ref-5) |
|  | **≤&nbsp;22** | ng/L | Men | ⚪&nbsp;Lab&nbsp;reference | [5](#ref-5) |
| **LDL-C**<br><sub>LDL cholesterol</sub><br><sub>[2089-1](https://loinc.org/2089-1/)</sub> | **≤&nbsp;70** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [6](#ref-6) |
| **LDL-P**<br><sub>LDL particle number</sub><br><sub>[54434-6](https://loinc.org/54434-6/)</sub> | **≤&nbsp;1000** | nmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [7](#ref-7) |
| **Lp-PLA2**<br><sub>Lipoprotein-associated phospholipase A2</sub><br><sub>[39804-0](https://loinc.org/39804-0/)</sub> | **≤&nbsp;100** | ng/mL | All adults | 🔵&nbsp;Functional | [8](#ref-8) |
| **Lp(a)**<br><sub>Lipoprotein(a)</sub><br><sub>[10835-7](https://loinc.org/10835-7/)</sub> | **≤&nbsp;30** | mg/dL | All adults | 🟢&nbsp;Longevity | [9](#ref-9) |
| **NT-proBNP**<br><sub>N-terminal pro-B-type natriuretic peptide</sub><br><sub>[33762-6](https://loinc.org/33762-6/)</sub> | **≤&nbsp;125** | pg/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [10](#ref-10) |
| **oxLDL**<br><sub>Oxidized LDL</sub><br><sub>[54238-1](https://loinc.org/54238-1/)</sub> | **≤&nbsp;40** | U/L | All adults | 🔵&nbsp;Functional | [11](#ref-11) |
| **sdLDL**<br><sub>Small dense LDL cholesterol</sub><br><sub>[90364-1](https://loinc.org/90364-1/)</sub> | **≤&nbsp;20** | mg/dL | All adults | 🔵&nbsp;Functional | [12](#ref-12) |
| **TC**<br><sub>Total cholesterol</sub><br><sub>[2093-3](https://loinc.org/2093-3/)</sub> | **≤&nbsp;200** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [13](#ref-13) |
| **TG**<br><sub>Triglycerides</sub><br><sub>[2571-8](https://loinc.org/2571-8/)</sub> | **≤&nbsp;80** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [14](#ref-14) |
| **TMAO**<br><sub>Trimethylamine N-oxide</sub><br><sub>[90360-9](https://loinc.org/90360-9/)</sub> | **≤&nbsp;6.2** | µmol/L | All adults | 🔵&nbsp;Functional | [15](#ref-15) |
| **VLDL-C**<br><sub>VLDL cholesterol</sub><br><sub>[13458-5](https://loinc.org/13458-5/)</sub> | **≤&nbsp;30** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [16](#ref-16) |

#### Glucose & metabolic health

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Adiponectin**<br><sub>Adiponectin</sub><br><sub>[47828-9](https://loinc.org/47828-9/)</sub> | **≥&nbsp;10** | µg/mL | Men | 🔵&nbsp;Functional | [17](#ref-17) |
|  | **≥&nbsp;12** | µg/mL | Women | 🔵&nbsp;Functional | [17](#ref-17) |
| **C-peptide**<br><sub>C-peptide</sub><br><sub>[1986-9](https://loinc.org/1986-9/)</sub> | **1&nbsp;–&#8288;&nbsp;2.5** | ng/mL | All adults | 🔵&nbsp;Functional | [18](#ref-18) |
| **CGM**<br><sub>Glucose (continuous monitoring)</sub><br><sub>[99504-3](https://loinc.org/99504-3/)</sub> | **70&nbsp;–&#8288;&nbsp;140** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [19](#ref-19) |
| **FPG**<br><sub>Fasting glucose</sub><br><sub>[1558-6](https://loinc.org/1558-6/)</sub> | **72&nbsp;–&#8288;&nbsp;85** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [20](#ref-20) |
| **Fructosamine**<br><sub>Fructosamine</sub><br><sub>[33805-3](https://loinc.org/33805-3/)</sub> | **200&nbsp;–&#8288;&nbsp;285** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [21](#ref-21) |
| **HbA1c**<br><sub>Glycated hemoglobin</sub><br><sub>[4548-4](https://loinc.org/4548-4/)</sub> | **5&nbsp;–&#8288;&nbsp;5.4** | %<br><sub>SI: mmol/mol</sub> | All adults | 🟢&nbsp;Longevity | [22](#ref-22) |
| **Insulin**<br><sub>Fasting insulin</sub><br><sub>[20448-7](https://loinc.org/20448-7/)</sub> | **2&nbsp;–&#8288;&nbsp;6** | µIU/mL<br><sub>SI: mIU/L</sub> | All adults | 🔵&nbsp;Functional | [23](#ref-23) |
| **Leptin**<br><sub>Leptin</sub><br><sub>[21365-2](https://loinc.org/21365-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;12.5** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [24](#ref-24) |
|  | **0.5&nbsp;–&#8288;&nbsp;15.2** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [24](#ref-24) |
| **UA**<br><sub>Uric acid</sub><br><sub>[3084-1](https://loinc.org/3084-1/)</sub> | **≤&nbsp;5.5** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [25](#ref-25) |

#### Inflammation

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **ADMA**<br><sub>Asymmetric dimethylarginine</sub><br><sub>[80981-4](https://loinc.org/80981-4/)</sub> | **0.3&nbsp;–&#8288;&nbsp;1.03** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [26](#ref-26) |
| **CRP**<br><sub>C-reactive protein</sub><br><sub>[1988-5](https://loinc.org/1988-5/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [27](#ref-27) |
| **D-dimer**<br><sub>D-dimer</sub><br><sub>[48067-3](https://loinc.org/48067-3/)</sub> | **≤&nbsp;0.5** | µg/mL FEU | All adults | ⚪&nbsp;Lab&nbsp;reference | [28](#ref-28) |
| **ESR**<br><sub>Erythrocyte sedimentation rate</sub><br><sub>[4537-7](https://loinc.org/4537-7/)</sub> | **≤&nbsp;5** | mm/h | Men | 🔵&nbsp;Functional | [29](#ref-29) |
|  | **≤&nbsp;10** | mm/h | Women | 🔵&nbsp;Functional | [29](#ref-29) |
| **Fibrinogen**<br><sub>Fibrinogen</sub><br><sub>[3255-7](https://loinc.org/3255-7/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | mg/dL | All adults | 🔵&nbsp;Functional | [30](#ref-30) |
| **GlycA**<br><sub>GlycA</sub><br><sub>[82730-3](https://loinc.org/82730-3/)</sub> | **≤&nbsp;400** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [31](#ref-31) |
| **hs-CRP**<br><sub>High-sensitivity C-reactive protein</sub><br><sub>[30522-7](https://loinc.org/30522-7/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [32](#ref-32) |
| **IL-6**<br><sub>Interleukin-6</sub><br><sub>[26881-3](https://loinc.org/26881-3/)</sub> | **≤&nbsp;3.5** | pg/mL | All adults | 🔵&nbsp;Functional | [33](#ref-33) |
| **MMP-9**<br><sub>Matrix metalloproteinase-9</sub><br><sub>[60243-3](https://loinc.org/60243-3/)</sub> | **≤&nbsp;250** | ng/mL | All adults | 🔵&nbsp;Functional | [34](#ref-34) |
| **MPO**<br><sub>Myeloperoxidase</sub><br><sub>[99407-9](https://loinc.org/99407-9/)</sub> | **≤&nbsp;300** | pmol/L | All adults | 🔵&nbsp;Functional | [35](#ref-35) |
| **suPAR**<br><sub>Soluble urokinase plasminogen activator receptor</sub><br><sub>[101443-0](https://loinc.org/101443-0/)</sub> | **1.59&nbsp;–&#8288;&nbsp;4.65** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [36](#ref-36) |
|  | **1.56&nbsp;–&#8288;&nbsp;3.59** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [36](#ref-36) |
| **TNF-α**<br><sub>Tumor necrosis factor alpha</sub><br><sub>[3074-2](https://loinc.org/3074-2/)</sub> | **≤&nbsp;7.2** | pg/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [37](#ref-37) |

#### Longevity & aging

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **GDF-15**<br><sub>Growth differentiation factor 15</sub><br><sub>[92665-9](https://loinc.org/92665-9/)</sub> | **≤&nbsp;600** | pg/mL | All adults | 🔵&nbsp;Functional | [38](#ref-38) |
| **Klotho**<br><sub>Soluble alpha-klotho</sub> | **≥&nbsp;700** | pg/mL | All adults | 🔵&nbsp;Functional | [39](#ref-39) |

#### Liver, pancreas & enzymes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **ALB**<br><sub>Albumin</sub><br><sub>[1751-7](https://loinc.org/1751-7/)</sub> | **4.5&nbsp;–&#8288;&nbsp;5** | g/dL<br><sub>SI: g/L</sub> | All adults | 🔵&nbsp;Functional | [57](#ref-57) |
| **ALP**<br><sub>Alkaline phosphatase</sub><br><sub>[6768-6](https://loinc.org/6768-6/)</sub> | **≤&nbsp;80** | U/L | All adults | 🔵&nbsp;Functional | [58](#ref-58) |
| **ALT**<br><sub>Alanine aminotransferase</sub><br><sub>[1742-6](https://loinc.org/1742-6/)</sub> | **≤&nbsp;30** | U/L | Men | 🟢&nbsp;Longevity | [59](#ref-59) |
|  | **≤&nbsp;20** | U/L | Women | 🟢&nbsp;Longevity | [59](#ref-59) |
| **AST**<br><sub>Aspartate aminotransferase</sub><br><sub>[1920-8](https://loinc.org/1920-8/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [60](#ref-60) |
| **CK**<br><sub>Creatine kinase</sub><br><sub>[2157-6](https://loinc.org/2157-6/)</sub> | **39&nbsp;–&#8288;&nbsp;308** | U/L | Men | ⚪&nbsp;Lab&nbsp;reference | [61](#ref-61) |
|  | **26&nbsp;–&#8288;&nbsp;192** | U/L | Women | ⚪&nbsp;Lab&nbsp;reference | [61](#ref-61) |
| **DBIL**<br><sub>Direct bilirubin</sub><br><sub>[1968-7](https://loinc.org/1968-7/)</sub> | **≤&nbsp;0.3** | mg/dL<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [62](#ref-62) |
| **GGT**<br><sub>Gamma-glutamyl transferase</sub><br><sub>[2324-2](https://loinc.org/2324-2/)</sub> | **≤&nbsp;25** | U/L | All adults | 🟢&nbsp;Longevity | [63](#ref-63) |
| **Globulin**<br><sub>Globulin</sub><br><sub>[2336-6](https://loinc.org/2336-6/)</sub> | **2.4&nbsp;–&#8288;&nbsp;2.8** | g/dL | All adults | 🔵&nbsp;Functional | [64](#ref-64) |
| **LDH**<br><sub>Lactate dehydrogenase</sub><br><sub>[2532-0](https://loinc.org/2532-0/)</sub> | **140&nbsp;–&#8288;&nbsp;200** | U/L | All adults | 🔵&nbsp;Functional | [65](#ref-65) |
| **LPS**<br><sub>Lipase</sub><br><sub>[3040-3](https://loinc.org/3040-3/)</sub> | **13&nbsp;–&#8288;&nbsp;60** | U/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [66](#ref-66) |
| **TBIL**<br><sub>Total bilirubin</sub><br><sub>[1975-2](https://loinc.org/1975-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;1** | mg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [67](#ref-67) |
| **TP**<br><sub>Total protein</sub><br><sub>[2885-2](https://loinc.org/2885-2/)</sub> | **6.3&nbsp;–&#8288;&nbsp;7.9** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [68](#ref-68) |

#### Kidney

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BUN**<br><sub>Blood urea nitrogen</sub><br><sub>[3094-0](https://loinc.org/3094-0/)</sub> | **10&nbsp;–&#8288;&nbsp;16** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [69](#ref-69) |
| **CREA**<br><sub>Creatinine</sub><br><sub>[2160-0](https://loinc.org/2160-0/)</sub> | **0.8&nbsp;–&#8288;&nbsp;1.1** | mg/dL<br><sub>SI: µmol/L</sub> | Men | 🔵&nbsp;Functional | [70](#ref-70) |
|  | **0.59&nbsp;–&#8288;&nbsp;1.04** | mg/dL<br><sub>SI: µmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [71](#ref-71) |
| **Cystatin C**<br><sub>Cystatin C</sub><br><sub>[33863-2](https://loinc.org/33863-2/)</sub> | **≤&nbsp;0.9** | mg/L | All adults | 🔵&nbsp;Functional | [72](#ref-72) |
| **eGFR**<br><sub>Estimated glomerular filtration rate</sub><br><sub>[98979-8](https://loinc.org/98979-8/)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [73](#ref-73) |
| **uACR**<br><sub>Urine albumin-to-creatinine ratio</sub><br><sub>[9318-7](https://loinc.org/9318-7/)</sub> | **≤&nbsp;10** | mg/g | All adults | 🟢&nbsp;Longevity | [74](#ref-74) |

#### Thyroid

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **FT3**<br><sub>Free triiodothyronine</sub><br><sub>[3051-0](https://loinc.org/3051-0/)</sub> | **3.2&nbsp;–&#8288;&nbsp;4.2** | pg/mL | All adults | 🔵&nbsp;Functional | [75](#ref-75) |
| **FT4**<br><sub>Free thyroxine</sub><br><sub>[3024-7](https://loinc.org/3024-7/)</sub> | **1.05&nbsp;–&#8288;&nbsp;1.15** | ng/dL<br><sub>SI: pmol/L</sub> | All adults | 🟢&nbsp;Longevity | [76](#ref-76) |
| **rT3**<br><sub>Reverse triiodothyronine</sub><br><sub>[3052-8](https://loinc.org/3052-8/)</sub> | **≤&nbsp;15** | ng/dL | All adults | 🔵&nbsp;Functional | [77](#ref-77) |
| **TgAb**<br><sub>Thyroglobulin antibodies</sub><br><sub>[8098-6](https://loinc.org/8098-6/)</sub> | **≤&nbsp;2** | IU/mL | All adults | 🔵&nbsp;Functional | [78](#ref-78) |
| **TPO-Ab**<br><sub>Thyroid peroxidase antibodies</sub><br><sub>[8099-4](https://loinc.org/8099-4/)</sub> | **≤&nbsp;9** | IU/mL | All adults | 🔵&nbsp;Functional | [79](#ref-79) |
| **TRAb**<br><sub>TSH receptor antibodies</sub><br><sub>[5385-0](https://loinc.org/5385-0/)</sub> | **≤&nbsp;1.75** | IU/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [80](#ref-80) |
| **TSH**<br><sub>Thyroid-stimulating hormone</sub><br><sub>[3016-3](https://loinc.org/3016-3/)</sub> | **1.9&nbsp;–&#8288;&nbsp;2.9** | mIU/L | All adults | 🟢&nbsp;Longevity | [76](#ref-76) |

#### Sex hormones

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BAT**<br><sub>Bioavailable testosterone</sub><br><sub>[2990-0](https://loinc.org/2990-0/)</sub> | **83&nbsp;–&#8288;&nbsp;257** | ng/dL | Men, 20–29&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
|  | **72&nbsp;–&#8288;&nbsp;235** | ng/dL | Men, 30–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
|  | **61&nbsp;–&#8288;&nbsp;213** | ng/dL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
|  | **50&nbsp;–&#8288;&nbsp;190** | ng/dL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
|  | **40&nbsp;–&#8288;&nbsp;168** | ng/dL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
|  | **0.8&nbsp;–&#8288;&nbsp;10** | ng/dL | Women, 20–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
| **DHT**<br><sub>Dihydrotestosterone</sub><br><sub>[1848-1](https://loinc.org/1848-1/)</sub> | **30&nbsp;–&#8288;&nbsp;50** | ng/dL | Men | 🔵&nbsp;Functional | [82](#ref-82) |
|  | **≤&nbsp;19** | ng/dL | Women | ⚪&nbsp;Lab&nbsp;reference | [83](#ref-83) |
| **E1**<br><sub>Estrone</sub><br><sub>[2258-2](https://loinc.org/2258-2/)</sub> | **10&nbsp;–&#8288;&nbsp;60** | pg/mL<br><sub>SI: pmol/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
|  | **17&nbsp;–&#8288;&nbsp;200** | pg/mL<br><sub>SI: pmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
| **E2**<br><sub>Estradiol</sub><br><sub>[2243-4](https://loinc.org/2243-4/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | pg/mL<br><sub>SI: pmol/L</sub> | Men | 🔵&nbsp;Functional | [85](#ref-85) |
|  | **27&nbsp;–&#8288;&nbsp;161** | pg/mL<br><sub>SI: pmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
| **FSH**<br><sub>Follicle-stimulating hormone</sub><br><sub>[15067-2](https://loinc.org/15067-2/)</sub> | **1.2&nbsp;–&#8288;&nbsp;15.8** | mIU/mL<br><sub>SI: IU/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [87](#ref-87) |
|  | **2.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL<br><sub>SI: IU/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [87](#ref-87) |
| **FT**<br><sub>Free testosterone</sub><br><sub>[2991-8](https://loinc.org/2991-8/)</sub> | **46&nbsp;–&#8288;&nbsp;224** | pg/mL | Men, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [88](#ref-88) |
|  | **0.2&nbsp;–&#8288;&nbsp;5** | pg/mL | Women, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [88](#ref-88) |
| **LH**<br><sub>Luteinizing hormone</sub><br><sub>[10501-5](https://loinc.org/10501-5/)</sub> | **1.3&nbsp;–&#8288;&nbsp;9.6** | mIU/mL<br><sub>SI: IU/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [89](#ref-89) |
|  | **1.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL<br><sub>SI: IU/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [89](#ref-89) |
| **P4**<br><sub>Progesterone</sub><br><sub>[2839-9](https://loinc.org/2839-9/)</sub> | **≤&nbsp;0.2** | ng/mL<br><sub>SI: nmol/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [90](#ref-90) |
|  | **1.8&nbsp;–&#8288;&nbsp;24** | ng/mL<br><sub>SI: nmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [90](#ref-90) |
| **PRL**<br><sub>Prolactin</sub><br><sub>[2842-3](https://loinc.org/2842-3/)</sub> | **≤&nbsp;15** | ng/mL | Women | 🔵&nbsp;Functional | [91](#ref-91) |
|  | **≤&nbsp;10** | ng/mL | Men | 🔵&nbsp;Functional | [91](#ref-91) |
| **SHBG**<br><sub>Sex hormone-binding globulin</sub><br><sub>[13967-5](https://loinc.org/13967-5/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | nmol/L | Men | 🔵&nbsp;Functional | [92](#ref-92) |
|  | **40&nbsp;–&#8288;&nbsp;80** | nmol/L | Women | 🔵&nbsp;Functional | [92](#ref-92) |
| **TT**<br><sub>Total testosterone</sub><br><sub>[2986-8](https://loinc.org/2986-8/)</sub> | **500&nbsp;–&#8288;&nbsp;900** | ng/dL<br><sub>SI: nmol/L</sub> | Men | 🔵&nbsp;Functional | [93](#ref-93) |
|  | **8.4&nbsp;–&#8288;&nbsp;48.1** | ng/dL<br><sub>SI: nmol/L</sub> | Women, 17–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [94](#ref-94) |
|  | **2.9&nbsp;–&#8288;&nbsp;40.1** | ng/dL<br><sub>SI: nmol/L</sub> | Women, 51+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [94](#ref-94) |

#### Adrenal & growth

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Aldosterone**<br><sub>Aldosterone</sub><br><sub>[1763-2](https://loinc.org/1763-2/)</sub> | **7&nbsp;–&#8288;&nbsp;15.3** | ng/dL | All adults | 🔵&nbsp;Functional | [95](#ref-95) |
| **Cortisol**<br><sub>Cortisol</sub><br><sub>[2143-6](https://loinc.org/2143-6/)</sub> | **12&nbsp;–&#8288;&nbsp;20** | µg/dL<br><sub>SI: nmol/L</sub> | All adults | 🔵&nbsp;Functional | [96](#ref-96) |
| **DHEA**<br><sub>Dehydroepiandrosterone</sub><br><sub>[2193-1](https://loinc.org/2193-1/)</sub> | **≤&nbsp;13** | ng/mL | All, 19–30&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **≤&nbsp;10** | ng/mL | All, 31–40&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **≤&nbsp;8** | ng/mL | All, 41–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **≤&nbsp;6** | ng/mL | All, 51–60&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **≤&nbsp;5** | ng/mL | All, 61+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
| **DHEA-S**<br><sub>DHEA sulfate</sub><br><sub>[2191-5](https://loinc.org/2191-5/)</sub> | **300&nbsp;–&#8288;&nbsp;450** | µg/dL<br><sub>SI: µmol/L</sub> | Men | 🔵&nbsp;Functional | [98](#ref-98) |
|  | **150&nbsp;–&#8288;&nbsp;300** | µg/dL<br><sub>SI: µmol/L</sub> | Women | 🔵&nbsp;Functional | [98](#ref-98) |
| **IGF-1**<br><sub>Insulin-like growth factor 1</sub><br><sub>[2484-4](https://loinc.org/2484-4/)</sub> | **120&nbsp;–&#8288;&nbsp;200** | ng/mL | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| **IGFBP-3**<br><sub>Insulin-like growth factor-binding protein 3</sub><br><sub>[2483-6](https://loinc.org/2483-6/)</sub> | **5&nbsp;–&#8288;&nbsp;7.8** | mg/L | All, 18–25&nbsp;y | 🔵&nbsp;Functional | [100](#ref-100) |
|  | **4.5&nbsp;–&#8288;&nbsp;7.5** | mg/L | All, 26–35&nbsp;y | 🔵&nbsp;Functional | [100](#ref-100) |
|  | **4&nbsp;–&#8288;&nbsp;7** | mg/L | All, 36–50&nbsp;y | 🔵&nbsp;Functional | [100](#ref-100) |
|  | **3.5&nbsp;–&#8288;&nbsp;5.9** | mg/L | All, 51–65&nbsp;y | 🔵&nbsp;Functional | [100](#ref-100) |

#### Vitamins, methylation & antioxidants

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **25(OH)D**<br><sub>25-hydroxyvitamin D</sub><br><sub>[62292-8](https://loinc.org/62292-8/)</sub> | **30&nbsp;–&#8288;&nbsp;50** | ng/mL | All adults | 🟢&nbsp;Longevity | [101](#ref-101) |
| **B1**<br><sub>Vitamin B1</sub><br><sub>[2998-3](https://loinc.org/2998-3/)</sub> | **4&nbsp;–&#8288;&nbsp;7** | µg/dL | All adults | 🔵&nbsp;Functional | [102](#ref-102) |
| **B12**<br><sub>Vitamin B12</sub><br><sub>[2132-9](https://loinc.org/2132-9/)</sub> | **407&nbsp;–&#8288;&nbsp;949** | pg/mL<br><sub>SI: pmol/L</sub> | All adults | 🟢&nbsp;Longevity | [103](#ref-103) |
| **B6**<br><sub>Vitamin B6</sub><br><sub>[30552-4](https://loinc.org/30552-4/)</sub> | **5&nbsp;–&#8288;&nbsp;50** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [104](#ref-104) |
| **CoQ10**<br><sub>Coenzyme Q10</sub><br><sub>[27923-2](https://loinc.org/27923-2/)</sub> | **≥&nbsp;1.5** | µg/mL | All adults | 🔵&nbsp;Functional | [105](#ref-105) |
| **Folate**<br><sub>Serum folate</sub><br><sub>[2284-8](https://loinc.org/2284-8/)</sub> | **≥&nbsp;10** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | 🔵&nbsp;Functional | [106](#ref-106) |
| **Hcy**<br><sub>Homocysteine</sub><br><sub>[13965-9](https://loinc.org/13965-9/)</sub> | **≤&nbsp;10** | µmol/L | All adults | 🟢&nbsp;Longevity | [107](#ref-107) |
| **HoloTC**<br><sub>Holotranscobalamin (active vitamin B12)</sub><br><sub>[72160-5](https://loinc.org/72160-5/)</sub> | **≥&nbsp;70** | pmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [108](#ref-108) |
| **K2**<br><sub>Vitamin K2 (MK-7)</sub> | **≥&nbsp;1** | ng/mL | All adults | 🔵&nbsp;Functional | [109](#ref-109) |
| **MMA**<br><sub>Methylmalonic acid</sub><br><sub>[13964-2](https://loinc.org/13964-2/)</sub> | **≤&nbsp;0.2** | µmol/L | All adults | 🔵&nbsp;Functional | [110](#ref-110) |
| **RBC folate**<br><sub>Red blood cell folate</sub><br><sub>[2283-0](https://loinc.org/2283-0/)</sub> | **≥&nbsp;400** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | 🟢&nbsp;Longevity | [111](#ref-111) |

#### Minerals & electrolytes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Ca**<br><sub>Calcium</sub><br><sub>[17861-6](https://loinc.org/17861-6/)</sub> | **8.6&nbsp;–&#8288;&nbsp;9.9** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [112](#ref-112) |
| **Ceruloplasmin**<br><sub>Ceruloplasmin</sub><br><sub>[2064-4](https://loinc.org/2064-4/)</sub> | **20&nbsp;–&#8288;&nbsp;30** | mg/dL | All adults | 🔵&nbsp;Functional | [113](#ref-113) |
| **Cl**<br><sub>Chloride</sub><br><sub>[2075-0](https://loinc.org/2075-0/)</sub> | **98&nbsp;–&#8288;&nbsp;107** | mmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [68](#ref-68) |
| **CO2**<br><sub>Carbon dioxide (bicarbonate)</sub><br><sub>[2028-9](https://loinc.org/2028-9/)</sub> | **23&nbsp;–&#8288;&nbsp;30** | mmol/L | All adults | 🔵&nbsp;Functional | [114](#ref-114) |
| **Cu**<br><sub>Copper</sub><br><sub>[5631-7](https://loinc.org/5631-7/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL | All adults | 🔵&nbsp;Functional | [115](#ref-115) |
| **I**<br><sub>Iodine</sub><br><sub>[2495-0](https://loinc.org/2495-0/)</sub> | **100&nbsp;–&#8288;&nbsp;199** | µg/L | All adults | 🔵&nbsp;Functional | [116](#ref-116) |
| **K**<br><sub>Potassium</sub><br><sub>[2823-3](https://loinc.org/2823-3/)</sub> | **4&nbsp;–&#8288;&nbsp;4.5** | mmol/L | All adults | 🟢&nbsp;Longevity | [117](#ref-117) |
| **Mg**<br><sub>Magnesium</sub><br><sub>[19123-9](https://loinc.org/19123-9/)</sub> | **2.07&nbsp;–&#8288;&nbsp;2.3** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [118](#ref-118) |
| **Na**<br><sub>Sodium</sub><br><sub>[2951-2](https://loinc.org/2951-2/)</sub> | **138&nbsp;–&#8288;&nbsp;142** | mmol/L | All adults | 🔵&nbsp;Functional | [95](#ref-95) |
| **P**<br><sub>Phosphorus</sub><br><sub>[2777-1](https://loinc.org/2777-1/)</sub> | **3.13&nbsp;–&#8288;&nbsp;3.87** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [119](#ref-119) |
| **PTH**<br><sub>Parathyroid hormone</sub><br><sub>[2731-8](https://loinc.org/2731-8/)</sub> | **27.9&nbsp;–&#8288;&nbsp;47** | pg/mL | All adults | 🔵&nbsp;Functional | [95](#ref-95) |
| **RBC Mg**<br><sub>Red blood cell magnesium</sub><br><sub>[26746-8](https://loinc.org/26746-8/)</sub> | **5.5&nbsp;–&#8288;&nbsp;6.4** | mg/dL | All adults | 🔵&nbsp;Functional | [120](#ref-120) |
| **Se**<br><sub>Selenium</sub><br><sub>[5724-0](https://loinc.org/5724-0/)</sub> | **13&nbsp;–&#8288;&nbsp;15** | µg/dL | All adults | 🟢&nbsp;Longevity | [121](#ref-121) |
| **Zn**<br><sub>Zinc</sub><br><sub>[5763-8](https://loinc.org/5763-8/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [122](#ref-122) |

#### Iron status

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Fe**<br><sub>Serum iron</sub><br><sub>[2498-4](https://loinc.org/2498-4/)</sub> | **70&nbsp;–&#8288;&nbsp;130** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [123](#ref-123) |
| **Ferritin**<br><sub>Ferritin</sub><br><sub>[2276-4](https://loinc.org/2276-4/)</sub> | **70&nbsp;–&#8288;&nbsp;150** | ng/mL<br><sub>SI: µg/L</sub> | Men | 🔵&nbsp;Functional | [124](#ref-124) |
|  | **50&nbsp;–&#8288;&nbsp;100** | ng/mL<br><sub>SI: µg/L</sub> | Women | 🔵&nbsp;Functional | [124](#ref-124) |
| **Tf**<br><sub>Transferrin</sub><br><sub>[3034-6](https://loinc.org/3034-6/)</sub> | **200&nbsp;–&#8288;&nbsp;360** | mg/dL<br><sub>SI: g/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [125](#ref-125) |
| **TIBC**<br><sub>Total iron-binding capacity</sub><br><sub>[2500-7](https://loinc.org/2500-7/)</sub> | **250&nbsp;–&#8288;&nbsp;370** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [126](#ref-126) |

#### Omega fatty acids

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **AA**<br><sub>Arachidonic acid (RBC)</sub><br><sub>[90916-8](https://loinc.org/90916-8/)</sub> | **5&nbsp;–&#8288;&nbsp;14.8** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **ALA**<br><sub>Alpha-linolenic acid (RBC)</sub><br><sub>[75113-1](https://loinc.org/75113-1/)</sub> | **0.1&nbsp;–&#8288;&nbsp;1.9** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **DGLA**<br><sub>Dihomo-gamma-linolenic acid (RBC)</sub><br><sub>[79704-3](https://loinc.org/79704-3/)</sub> | **0.5&nbsp;–&#8288;&nbsp;2.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **DHA**<br><sub>Docosahexaenoic acid (RBC)</sub><br><sub>[90914-3](https://loinc.org/90914-3/)</sub> | **1&nbsp;–&#8288;&nbsp;6.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **DPA**<br><sub>Docosapentaenoic acid (RBC)</sub><br><sub>[78347-2](https://loinc.org/78347-2/)</sub> | **0.53&nbsp;–&#8288;&nbsp;2.81** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **EPA**<br><sub>Eicosapentaenoic acid (RBC)</sub><br><sub>[90912-7](https://loinc.org/90912-7/)</sub> | **0.14&nbsp;–&#8288;&nbsp;6.92** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **GLA**<br><sub>Gamma-linolenic acid (RBC)</sub><br><sub>[75119-8](https://loinc.org/75119-8/)</sub> | **0.05&nbsp;–&#8288;&nbsp;0.72** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **LA**<br><sub>Linoleic acid (RBC)</sub><br><sub>[90917-6](https://loinc.org/90917-6/)</sub> | **14&nbsp;–&#8288;&nbsp;31.3** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **n-6:n-3**<br><sub>Omega-6 to omega-3 ratio</sub><br><sub>[90910-1](https://loinc.org/90910-1/)</sub> | **≤&nbsp;4** | ratio | All adults | 🟢&nbsp;Longevity | [128](#ref-128) |
| **O3I**<br><sub>Omega-3 Index</sub><br><sub>[90911-9](https://loinc.org/90911-9/)</sub> | **8&nbsp;–&#8288;&nbsp;12** | % | All adults | 🟢&nbsp;Longevity | [129](#ref-129) |
| **Oleic**<br><sub>Oleic acid (RBC)</sub><br><sub>[75102-4](https://loinc.org/75102-4/)</sub> | **14.2&nbsp;–&#8288;&nbsp;29.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |
| **Palmitic**<br><sub>Palmitic acid (RBC)</sub><br><sub>[75115-6](https://loinc.org/75115-6/)</sub> | **17.5&nbsp;–&#8288;&nbsp;27.1** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [127](#ref-127) |

#### Complete blood count

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BASO**<br><sub>Basophils</sub><br><sub>[704-7](https://loinc.org/704-7/)</sub> | **0.01&nbsp;–&#8288;&nbsp;0.08** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **EOS**<br><sub>Eosinophils</sub><br><sub>[711-2](https://loinc.org/711-2/)</sub> | **0.03&nbsp;–&#8288;&nbsp;0.48** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **Hb**<br><sub>Hemoglobin</sub><br><sub>[718-7](https://loinc.org/718-7/)</sub> | **13.2&nbsp;–&#8288;&nbsp;16.6** | g/dL | Men, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
|  | **≥&nbsp;14** | g/dL | Men, 65+&nbsp;y | 🟢&nbsp;Longevity | [131](#ref-131) |
|  | **11.6&nbsp;–&#8288;&nbsp;15** | g/dL | Women, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
|  | **12&nbsp;–&#8288;&nbsp;14.9** | g/dL | Women, 65+&nbsp;y | 🟢&nbsp;Longevity | [131](#ref-131) |
| **Hct**<br><sub>Hematocrit</sub><br><sub>[4544-3](https://loinc.org/4544-3/)</sub> | **38.3&nbsp;–&#8288;&nbsp;48.6** | % | Men | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
|  | **35.5&nbsp;–&#8288;&nbsp;44.9** | % | Women | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **LYMPH**<br><sub>Lymphocytes</sub><br><sub>[731-0](https://loinc.org/731-0/)</sub> | **0.95&nbsp;–&#8288;&nbsp;3.07** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **MCH**<br><sub>Mean corpuscular hemoglobin</sub><br><sub>[785-6](https://loinc.org/785-6/)</sub> | **27&nbsp;–&#8288;&nbsp;32** | pg | All adults | ⚪&nbsp;Lab&nbsp;reference | [132](#ref-132) |
| **MCHC**<br><sub>Mean corpuscular hemoglobin concentration</sub><br><sub>[786-4](https://loinc.org/786-4/)</sub> | **32&nbsp;–&#8288;&nbsp;36** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [132](#ref-132) |
| **MCV**<br><sub>Mean corpuscular volume</sub><br><sub>[787-2](https://loinc.org/787-2/)</sub> | **78.2&nbsp;–&#8288;&nbsp;97.9** | fL | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **MONO**<br><sub>Monocytes</sub><br><sub>[742-7](https://loinc.org/742-7/)</sub> | **0.26&nbsp;–&#8288;&nbsp;0.81** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **MPV**<br><sub>Mean platelet volume</sub><br><sub>[32623-1](https://loinc.org/32623-1/)</sub> | **7.67&nbsp;–&#8288;&nbsp;8.1** | fL | All adults | 🔵&nbsp;Functional | [95](#ref-95) |
| **NEUT**<br><sub>Neutrophils</sub><br><sub>[751-8](https://loinc.org/751-8/)</sub> | **1.56&nbsp;–&#8288;&nbsp;6.45** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **PLT**<br><sub>Platelets</sub><br><sub>[777-3](https://loinc.org/777-3/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | 10^3/µL | All adults | 🔵&nbsp;Functional | [95](#ref-95) |
| **RBC**<br><sub>Red blood cells</sub><br><sub>[789-8](https://loinc.org/789-8/)</sub> | **4.35&nbsp;–&#8288;&nbsp;5.65** | 10^6/µL | Men | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
|  | **3.92&nbsp;–&#8288;&nbsp;5.13** | 10^6/µL | Women | ⚪&nbsp;Lab&nbsp;reference | [130](#ref-130) |
| **RDW**<br><sub>Red cell distribution width</sub><br><sub>[788-0](https://loinc.org/788-0/)</sub> | **≤&nbsp;13.6** | % | All adults | 🟢&nbsp;Longevity | [133](#ref-133) |
| **WBC**<br><sub>White blood cells</sub><br><sub>[6690-2](https://loinc.org/6690-2/)</sub> | **3.5&nbsp;–&#8288;&nbsp;6** | 10^3/µL | All adults | 🟢&nbsp;Longevity | [134](#ref-134) |

#### Prostate

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **%fPSA**<br><sub>Free-to-total PSA ratio</sub><br><sub>[12841-3](https://loinc.org/12841-3/)</sub> | **≥&nbsp;25** | % | Men | 🟢&nbsp;Longevity | [135](#ref-135) |
| **fPSA**<br><sub>Free PSA</sub><br><sub>[10886-0](https://loinc.org/10886-0/)</sub> | **≤&nbsp;0.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **≤&nbsp;0.7** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **≤&nbsp;1** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **≤&nbsp;1.2** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| **PSA**<br><sub>Total prostate-specific antigen</sub><br><sub>[2857-1](https://loinc.org/2857-1/)</sub> | **≤&nbsp;2.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [137](#ref-137) |
|  | **≤&nbsp;3.5** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [137](#ref-137) |
|  | **≤&nbsp;4.5** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [137](#ref-137) |
|  | **≤&nbsp;6.5** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [137](#ref-137) |

#### Toxic metals

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Al**<br><sub>Aluminum (serum)</sub><br><sub>[5574-9](https://loinc.org/5574-9/)</sub> | **≤&nbsp;15** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [138](#ref-138) |
| **As**<br><sub>Arsenic (whole blood)</sub><br><sub>[5583-0](https://loinc.org/5583-0/)</sub> | **≤&nbsp;13** | µg/L<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [139](#ref-139) |
| **Hg**<br><sub>Mercury (whole blood)</sub><br><sub>[5685-3](https://loinc.org/5685-3/)</sub> | **≤&nbsp;10** | µg/L<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [139](#ref-139) |
| **Ni**<br><sub>Nickel (blood)</sub><br><sub>[5702-6](https://loinc.org/5702-6/)</sub> | **≤&nbsp;2** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [140](#ref-140) |
| **Pb**<br><sub>Lead (whole blood)</sub><br><sub>[77307-7](https://loinc.org/77307-7/)</sub> | **≤&nbsp;35** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [141](#ref-141) |

### Longevity metrics

Non-blood measures, not diagnostic laboratory tests.

#### Body composition

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BF%**<br><sub>Body fat percentage (DXA)</sub><br><sub>[41982-0](https://loinc.org/41982-0/)</sub> | **8&nbsp;–&#8288;&nbsp;19.9** | % | Men, 20–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [40](#ref-40) |
|  | **21&nbsp;–&#8288;&nbsp;32.9** | % | Women, 20–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [40](#ref-40) |
|  | **11&nbsp;–&#8288;&nbsp;22** | % | Men, 40–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [41](#ref-41) |
|  | **23&nbsp;–&#8288;&nbsp;34** | % | Women, 40–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [41](#ref-41) |
| **BMI**<br><sub>Body mass index</sub><br><sub>[39156-5](https://loinc.org/39156-5/)</sub> | **18.5&nbsp;–&#8288;&nbsp;24.9** | kg/m² | All, 18+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [42](#ref-42) |
| **VAT**<br><sub>Visceral adipose tissue area</sub><br><sub>[73707-2](https://loinc.org/73707-2/)</sub> | **≤&nbsp;100** | cm² | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [43](#ref-43) |
| **WC**<br><sub>Waist circumference</sub><br><sub>[8280-0](https://loinc.org/8280-0/)</sub> | **≤&nbsp;94** | cm | Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≤&nbsp;80** | cm | Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≤&nbsp;90** | cm | South Asian ancestry · Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [45](#ref-45) |
|  | **≤&nbsp;80** | cm | South Asian ancestry · Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [45](#ref-45) |
|  | **≤&nbsp;90** | cm | East Asian ancestry · Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [45](#ref-45) |
|  | **≤&nbsp;80** | cm | East Asian ancestry · Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [45](#ref-45) |
| **WHR**<br><sub>Waist-to-hip ratio</sub> | **≤&nbsp;0.9** | ratio | Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
|  | **≤&nbsp;0.85** | ratio | Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [44](#ref-44) |
| **WHtR**<br><sub>Waist-to-height ratio</sub> | **0.4&nbsp;–&#8288;&nbsp;0.49** | ratio | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [46](#ref-46) |

#### Bone health

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **BMD T-score**<br><sub>Bone mineral density (T-score)</sub> | **≥&nbsp;-1** | SD | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [47](#ref-47) |

#### Vital signs

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **DBP**<br><sub>Diastolic blood pressure</sub><br><sub>[8462-4](https://loinc.org/8462-4/)</sub> | **≤&nbsp;80** | mmHg | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [48](#ref-48) |
| **RHR**<br><sub>Resting heart rate</sub><br><sub>[40443-4](https://loinc.org/40443-4/)</sub> | **≤&nbsp;60** | bpm | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [49](#ref-49) |
| **SBP**<br><sub>Systolic blood pressure</sub><br><sub>[8480-6](https://loinc.org/8480-6/)</sub> | **≤&nbsp;120** | mmHg | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [48](#ref-48) |

#### Vascular & cardiac imaging

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **CAC**<br><sub>Coronary artery calcium score</sub> | **≤&nbsp;0** | Agatston units | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [50](#ref-50) |
| **cfPWV**<br><sub>Pulse wave velocity (carotid-femoral)</sub><br><sub>[77196-4](https://loinc.org/77196-4/)</sub> | **≤&nbsp;10** | m/s | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [51](#ref-51) |

#### Physical function

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **Grip**<br><sub>Handgrip strength</sub><br><sub>[52508-9](https://loinc.org/52508-9/)</sub> | **≥&nbsp;60.1** | kg | Men, 20–24&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;60.7** | kg | Men, 25–29&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;61.5** | kg | Men, 30–34&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;61.8** | kg | Men, 35–39&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;61.5** | kg | Men, 40–44&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;60.7** | kg | Men, 45–49&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;59.4** | kg | Men, 50–54&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;57.7** | kg | Men, 55–59&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;55.6** | kg | Men, 60–64&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;53.2** | kg | Men, 65–69&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;50.6** | kg | Men, 70–74&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;47.7** | kg | Men, 75–79&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;44.7** | kg | Men, 80–84&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;41.5** | kg | Men, 85–89&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;38.1** | kg | Men, 90–94&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;34.6** | kg | Men, 95–99&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;30.9** | kg | Men, 100+&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;36.6** | kg | Women, 20–24&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;37.4** | kg | Women, 25–29&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;38** | kg | Women, 30–34&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;38.4** | kg | Women, 35–39&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;38.3** | kg | Women, 40–44&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;37.9** | kg | Women, 45–49&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;37.1** | kg | Women, 50–54&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;36.1** | kg | Women, 55–59&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;34.9** | kg | Women, 60–64&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;33.4** | kg | Women, 65–69&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;31.8** | kg | Women, 70–74&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;29.9** | kg | Women, 75–79&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;28** | kg | Women, 80–84&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;25.9** | kg | Women, 85–89&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;23.6** | kg | Women, 90–94&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;21.2** | kg | Women, 95–99&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
|  | **≥&nbsp;18.7** | kg | Women, 100+&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
| **VO2max**<br><sub>VO2max</sub><br><sub>[94122-9](https://loinc.org/94122-9/)</sub> | **≥&nbsp;52.5** | mL/kg/min | Women, 18–19&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;50.05** | mL/kg/min | Women, 20–29&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;47.95** | mL/kg/min | Women, 30–39&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;46.55** | mL/kg/min | Women, 40–49&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;45.5** | mL/kg/min | Women, 50–59&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;38.85** | mL/kg/min | Women, 60–69&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;35** | mL/kg/min | Women, 70–79&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;29.4** | mL/kg/min | Women, 80+&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;57.05** | mL/kg/min | Men, 18–19&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;54.95** | mL/kg/min | Men, 20–29&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;52.5** | mL/kg/min | Men, 30–39&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;51.45** | mL/kg/min | Men, 40–49&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;49** | mL/kg/min | Men, 50–59&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;45.5** | mL/kg/min | Men, 60–69&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;40.25** | mL/kg/min | Men, 70–79&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |
|  | **≥&nbsp;35** | mL/kg/min | Men, 80+&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |

#### Sleep

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| **SE**<br><sub>Sleep efficiency</sub> | **≥&nbsp;85** | % | All, 18+&nbsp;y | 🔵&nbsp;Functional | [54](#ref-54) |
| **SRI**<br><sub>Sleep regularity index</sub> | **≥&nbsp;87.32** | score (0-100) | All, 40–69&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
| **TST**<br><sub>Total sleep time</sub><br><sub>[93832-4](https://loinc.org/93832-4/)</sub> | **≥&nbsp;7** | h | All, 18–60&nbsp;y | 🟢&nbsp;Longevity | [56](#ref-56) |
<!-- generated:tables:end -->

<!-- generated:calculations:start -->
### Derived calculations

| Calculation | Formula | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-- | :-: | :-- | :-- | :-- | :-: |
| **ApoB/ApoA1**<br><sub>ApoB/ApoA1 ratio</sub> | `apob / apoa1`<br><sub>apob ← `apob` (mg/dL), apoa1 ← `apoa1` (mg/dL) · [142](#ref-142)</sub> | **≤&nbsp;0.7** | ratio | All adults | 🔵&nbsp;Functional | [143](#ref-143) |
| **non-HDL-C**<br><sub>Non-HDL cholesterol</sub><br><sub>[43396-1](https://loinc.org/43396-1/)</sub> | `tc - hdl`<br><sub>tc ← `total-cholesterol` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [144](#ref-144)</sub> | **70&nbsp;–&#8288;&nbsp;99** | mg/dL | All adults | 🔵&nbsp;Functional | [145](#ref-145) |
| **Remnant-C**<br><sub>Remnant cholesterol</sub> | `tc - ldl - hdl`<br><sub>tc ← `total-cholesterol` (mg/dL), ldl ← `ldl-cholesterol` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [146](#ref-146)</sub> | **≤&nbsp;30** | mg/dL | All adults | 🟢&nbsp;Longevity | [147](#ref-147) |
| **HOMA-IR**<br><sub>Insulin resistance index</sub><br><sub>[47214-2](https://loinc.org/47214-2/)</sub> | `(glucose * insulin) / 405`<br><sub>glucose ← `fasting-glucose` (mg/dL), insulin ← `fasting-insulin` (µIU/mL) · [148](#ref-148)</sub> | **≤&nbsp;1** | ratio | All adults | 🔵&nbsp;Functional | [149](#ref-149) |
| **QUICKI**<br><sub>Quantitative insulin sensitivity check index</sub> | `1 / (log10(glucose) + log10(insulin))`<br><sub>glucose ← `fasting-glucose` (mg/dL), insulin ← `fasting-insulin` (µIU/mL) · [150](#ref-150)</sub> | **0.35&nbsp;–&#8288;&nbsp;0.45** | ratio | All adults | 🔵&nbsp;Functional | [151](#ref-151) |
| **TG/HDL**<br><sub>Triglyceride/HDL cholesterol ratio</sub> | `tg / hdl`<br><sub>tg ← `triglycerides` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [152](#ref-152)</sub> | **≤&nbsp;2** | ratio | All adults | 🔵&nbsp;Functional | [153](#ref-153) |
| **TyG**<br><sub>Triglyceride-glucose index</sub> | `log10(tg * glucose / 2) * 2.302585093`<br><sub>tg ← `triglycerides` (mg/dL), glucose ← `fasting-glucose` (mg/dL) · [154](#ref-154)</sub> | **≤&nbsp;8.85** | index | All adults | 🟢&nbsp;Longevity | [155](#ref-155) |
| **TyG-BMI**<br><sub>Triglyceride-glucose-body mass index</sub> | `log10(tg * glucose / 2) * 2.302585093 * bmi`<br><sub>tg ← `triglycerides` (mg/dL), glucose ← `fasting-glucose` (mg/dL), bmi ← `bmi` (kg/m²) · [156](#ref-156)</sub> | **≤&nbsp;240.5033** | index | All adults | 🟢&nbsp;Longevity | [157](#ref-157) |
| **FIB-4**<br><sub>Fibrosis-4 index</sub><br><sub>[98488-0](https://loinc.org/98488-0/)</sub> | `(age * ast) / (platelets * pow(alt, 0.5))`<br><sub>ast ← `ast` (U/L), alt ← `alt` (U/L), platelets ← `platelets` (10^3/µL) · [158](#ref-158)</sub> | **≤&nbsp;1.3** | index | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [159](#ref-159) |
| **eGFRcr-cys**<br><sub>Estimated GFR (creatinine-cystatin C)</sub> | `135 * pow(min(cr / (0.7 + sex * 0.2), 1), -0.219 + sex * 0.075) * pow(max(cr / (0.7 + sex * 0.2), 1), -0.544) * pow(min(cys / 0.8, 1), -0.323) * pow(max(cys / 0.8, 1), -0.778) * pow(0.9961, age) * (0.963 + sex * 0.037)`<br><sub>cr ← `creatinine` (mg/dL), cys ← `cystatin-c` (mg/L) · [160](#ref-160)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [73](#ref-73) |
| **eGFRcys**<br><sub>Estimated GFR (cystatin C)</sub> | `133 * pow(min(cys / 0.8, 1), -0.499) * pow(max(cys / 0.8, 1), -1.328) * pow(0.996, age) * (0.932 + sex * 0.068)`<br><sub>cys ← `cystatin-c` (mg/L) · [161](#ref-161)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [73](#ref-73) |
| **FT3/FT4**<br><sub>Free T3 to free T4 ratio</sub> | `ft3 / ft4`<br><sub>ft3 ← `free-t3` (pg/mL), ft4 ← `free-t4` (ng/dL) · [162](#ref-162)</sub> | **≥&nbsp;2** | ratio | All adults | 🔵&nbsp;Functional | [163](#ref-163) |
| **FT3/rT3**<br><sub>Free T3 to reverse T3 ratio</sub> | `(ft3 * 100) / rt3`<br><sub>ft3 ← `free-t3` (pg/mL), rt3 ← `reverse-t3` (ng/dL) · [164](#ref-164)</sub> | **≥&nbsp;20** | ratio | All adults | 🔵&nbsp;Functional | [165](#ref-165) |
| **TSAT**<br><sub>Transferrin saturation</sub><br><sub>[2502-3](https://loinc.org/2502-3/)</sub> | `(iron / tibc) * 100`<br><sub>iron ← `serum-iron` (µg/dL), tibc ← `tibc` (µg/dL) · [166](#ref-166)</sub> | **25&nbsp;–&#8288;&nbsp;40** | % | All adults | 🔵&nbsp;Functional | [167](#ref-167) |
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
- **Basis mix:** 107 ranges 🟢 longevity, 76 🔵 functional, 94 ⚪ lab reference. Moving lab-reference rows to outcome-based targets is the main open work.
- **Source links:** all 277 ranges link to at least one source. Some publishers block automated link checkers, so a link that fails in a script may still open in a browser.
- **LOINC:** 142 of 144 biomarkers and 11 of 17 longevity metrics carry a LOINC code. Missing: `klotho`, `waist-to-hip-ratio`, `waist-to-height-ratio`, `bone-mineral-density`, `coronary-artery-calcium`, `sleep-efficiency`, `sleep-regularity-index`, `vitamin-k2`.
- **Units:** 37 of 144 biomarkers include a sourced SI conversion; the rest are reported in conventional US units only.
- **Calculations:** 14 derived calculations with a sourced formula.
- **Ancestry:** 4 ancestry-specific ranges among 4 declared populations (see data/populations.yaml).
<!-- generated:gaps:end -->

Help closing these gaps is the most valuable contribution you can make.

## References

<!-- generated:references:start -->
1. <a id="ref-1"></a>Faaborg-Andersen et al. 2023, Eur J Prev Cardiol: U-shaped ApoA1 mortality in UK Biobank (upper bound); Lamkin Clinic functional optimal range (lower bound) · [academic.oup.com](https://academic.oup.com/eurjpc/article-abstract/30/4/293/6815667) · [lamkinclinic.com](https://lamkinclinic.com/apolipoprotein-a1/)
2. <a id="ref-2"></a>Peter Attia (Outlive / AMA #43) 2022 (ceiling ~60 mg/dL, target 30-40; lower is better, no biological floor) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/) · [peterattiamd.com](https://peterattiamd.com/ama43/)
3. <a id="ref-3"></a>ARUP Laboratories Test Directory, Galectin-3, Serum (test 2007138) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/2007138)
4. <a id="ref-4"></a>Madsen et al. 2017, Eur Heart J (lowest all-cause mortality concentration, 116,508 adults) · [PubMed 28419274](https://pubmed.ncbi.nlm.nih.gov/28419274/)
5. <a id="ref-5"></a>Vanderbilt University Medical Center, High Sensitivity Troponin Fact Sheet and Suspected ACS Evaluation Pathway (2024) · [testmenu.com](https://www.testmenu.com/vanderbiltmedicallabs/TestDirectory/SiteFile?fileName=sidebar%5CHighSensTroponinFactSheetSuspectedACSEvalPath.pdf)
6. <a id="ref-6"></a>AHA/ACC 2018 (LDL <70 mg/dL for very high risk); Attia (LDL <30 associated with very low ASCVD risk) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/CIR.0000000000000625) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/)
7. <a id="ref-7"></a>Labcorp, LDL-P Information (test 123828, NMR risk categories) · [labcorp.com](https://www.labcorp.com/tests/123828/ldl-p)
8. <a id="ref-8"></a>Lamkin Clinic, Lab Reference Library: Lp-PLA2 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/lp-pla2/)
9. <a id="ref-9"></a>Kronenberg et al. 2022, European Atherosclerosis Society consensus statement on lipoprotein(a), Eur Heart J · [PubMed 36036785](https://pubmed.ncbi.nlm.nih.gov/36036785/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9639807/)
10. <a id="ref-10"></a>Echouffo-Tcheugui et al., Am J Med 2022 (ARIC study; citing ESC heart failure guidelines) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10208080/)
11. <a id="ref-11"></a>Lamkin Clinic, Lab Reference Library: Oxidized LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/oxidized-ldl/)
12. <a id="ref-12"></a>Lamkin Clinic, Lab Reference Library: Small Dense LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/small-dense-ldl/)
13. <a id="ref-13"></a>NCEP Adult Treatment Panel III (NHLBI), At-a-Glance Quick Desk Reference, 2001 · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/files/docs/guidelines/atglance.pdf)
14. <a id="ref-14"></a>Lamkin Clinic, Lab Reference Library: Triglycerides (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglycerides/)
15. <a id="ref-15"></a>FMP Essentials, TMAO and Cardiovascular Risk: A Clinician's Guide (interpretation ranges) · [fmpessentials.com](https://www.fmpessentials.com/blog/tmao-gut-heart-connection)
16. <a id="ref-16"></a>Ascension HealthHub, VLDL Cholesterol (reviewed 2025) · [cmhl.ascension.org](https://cmhl.ascension.org/hematology/diagnosis/vldl-cholesterol)
17. <a id="ref-17"></a>Lamkin Clinic, Lab Reference Library: Adiponectin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/adiponectin/)
18. <a id="ref-18"></a>Lamkin Clinic, Lab Reference Library: C-Peptide (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/c-peptide/)
19. <a id="ref-19"></a>Time in Tight Range consensus 70-140 mg/dL (International Consensus on Time in Range, Diabetes Care 2019; TITR review Dom 2024) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6467165/) · [onlinelibrary.wiley.com](https://onlinelibrary.wiley.com/doi/10.1111/dom.16033)
20. <a id="ref-20"></a>Lamkin Clinic, Lab Reference Library: Fasting Glucose (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-glucose/)
21. <a id="ref-21"></a>Lilium Diagnostics, Fructosamine Blood Test (laboratory reference range) · [liliumdiagnostics.ca](https://www.liliumdiagnostics.ca/products/fructosamine)
22. <a id="ref-22"></a>Selvin et al. 2010, N Engl J Med (ARIC; HbA1c 5.0–<5.5% reference band) · [PubMed 20200384](https://pubmed.ncbi.nlm.nih.gov/20200384/)
23. <a id="ref-23"></a>Lamkin Clinic, Lab Reference Library: Fasting Insulin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-insulin/)
24. <a id="ref-24"></a>Lamkin Clinic, Lab Reference Library: Leptin (standard range for normal BMI) · [lamkinclinic.com](https://lamkinclinic.com/leptin/)
25. <a id="ref-25"></a>Lamkin Clinic, Lab Reference Library: Uric Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/uric-acid/)
26. <a id="ref-26"></a>Németh et al., PLoS One 2017; systematic review and meta-analysis of plasma ADMA reference ranges · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5426758/)
27. <a id="ref-27"></a>Pearson et al. 2003, AHA/CDC scientific statement on markers of inflammation and cardiovascular disease, Circulation · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
28. <a id="ref-28"></a>University of Washington Department of Laboratory Medicine, D-Dimer Quantitative Test Guide · [dlmp.uw.edu](https://dlmp.uw.edu/test-guide/view/DDI)
29. <a id="ref-29"></a>OptimalDX, Biomarkers of Inflammation and Oxidation: ESR (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/biomarkers-of-inflammation-and-oxidation-esr)
30. <a id="ref-30"></a>Lamkin Clinic, Lab Reference Library: Fibrinogen (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fibrinogen/)
31. <a id="ref-31"></a>Labcorp, GlycA Information (test 123850, NMR assay) · [labcorp.com](https://www.labcorp.com/tests/123850/glyca)
32. <a id="ref-32"></a>AHA/CDC consensus (Pearson 2003) (<1.0) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
33. <a id="ref-33"></a>Lamkin Clinic, Lab Reference Library: Interleukin-6 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/interleukin-6/)
34. <a id="ref-34"></a>Lamkin Clinic Lab Reference Library, MMP-9 (Matrix Metalloproteinase 9) · [lamkinclinic.com](https://lamkinclinic.com/mmp-9/)
35. <a id="ref-35"></a>Lamkin Clinic, Lab Reference Library: Myeloperoxidase (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/myeloperoxidase/)
36. <a id="ref-36"></a>Bruun et al., Pract Lab Med 2024; establishing suPAR reference intervals in Northern European adults · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10884968/)
37. <a id="ref-37"></a>OptimalDX, Inflammation Part 7: Establishing Cytokine Ranges (Mayo Clinic cytokine panel reference values) · [optimaldx.com](https://www.optimaldx.com/research-blog/inflammation-cytokines-part-5)
38. <a id="ref-38"></a>Lamkin Clinic, Lab Reference Library: GDF-15 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/gdf-15/)
39. <a id="ref-39"></a>Lamkin Clinic, Lab Reference Library: Klotho (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/klotho/)
40. <a id="ref-40"></a>Gallagher et al. 2000, Am J Clin Nutr: Healthy percentage body fat ranges (cut-offs as quoted by Lazarevich et al. 2025, Behavioral Sciences) · [PubMed 10966886](https://pubmed.ncbi.nlm.nih.gov/10966886/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC12108830/)
41. <a id="ref-41"></a>Gallagher et al. 2000, Am J Clin Nutr: Healthy percentage body fat ranges (cut-offs as quoted by Aldhahi et al. 2025, Medicina) · [PubMed 10966886](https://pubmed.ncbi.nlm.nih.gov/10966886/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC12298553/)
42. <a id="ref-42"></a>NHLBI, Calculate Your BMI: Standard BMI Calculator (BMI categories) · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)
43. <a id="ref-43"></a>Ogawa et al. 2024, Endocrine Journal: Definition, criteria, and core concepts of guidelines for the management of obesity disease in Japan (JASSO) · [PubMed 38123337](https://pubmed.ncbi.nlm.nih.gov/38123337/) · [doi.org](https://doi.org/10.1507/endocrj.EJ23-0593)
44. <a id="ref-44"></a>WHO 2008, Waist circumference and waist-hip ratio: report of a WHO expert consultation · [who.int](https://www.who.int/publications/i/item/9789241501491) · [iris.who.int](https://iris.who.int/server/api/core/bitstreams/ca408ade-05c9-4b7c-8967-6ee5b5e0ccd8/content)
45. <a id="ref-45"></a>International Diabetes Federation 2006 metabolic syndrome definition, cut-offs tabulated in WHO 2008 report (Table A2) · [who.int](https://www.who.int/publications/i/item/9789241501491) · [iris.who.int](https://iris.who.int/server/api/core/bitstreams/ca408ade-05c9-4b7c-8967-6ee5b5e0ccd8/content)
46. <a id="ref-46"></a>NICE guideline NG246, Overweight and obesity management (2025): identifying and assessing central adiposity in adults · [nice.org.uk](https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity)
47. <a id="ref-47"></a>International Osteoporosis Foundation, Diagnosis: bone mineral density test results and T-score classification · [osteoporosis.foundation](https://www.osteoporosis.foundation/patients/diagnosis)
48. <a id="ref-48"></a>American Heart Association, Understanding Blood Pressure Readings (blood pressure categories) · [heart.org](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings)
49. <a id="ref-49"></a>Zhang, Shen & Qi 2016, CMAJ: Resting heart rate and all-cause and cardiovascular mortality in the general population: a meta-analysis · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4754196/) · [PubMed 26598376](https://pubmed.ncbi.nlm.nih.gov/26598376/)
50. <a id="ref-50"></a>Kemprecos et al. 2026, Journal of Family Medicine and Primary Care, summarizing the 2019 ACC/AHA Guideline on the Primary Prevention of Cardiovascular Disease (Arnett et al.) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13838360/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC7734661/) · [doi.org](https://doi.org/10.1161/CIR.0000000000000678)
51. <a id="ref-51"></a>Van Bortel et al. 2012, Journal of Hypertension: Expert consensus document on the measurement of aortic stiffness in daily practice using carotid-femoral pulse wave velocity · [PubMed 22278144](https://pubmed.ncbi.nlm.nih.gov/22278144/) · [doi.org](https://doi.org/10.1097/HJH.0b013e32834fa8b0)
52. <a id="ref-52"></a>Tomkinson et al. 2025, Journal of Sport and Health Science: International norms for adult handgrip strength (P90); Leong et al. 2015, The Lancet (PURE): grip strength and mortality · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11863340/) · [PubMed 25982160](https://pubmed.ncbi.nlm.nih.gov/25982160/)
53. <a id="ref-53"></a>Mandsager et al. 2018, JAMA Network Open: cardiorespiratory fitness and long-term mortality (elite ≥97.7th percentile estimated METs) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6324439/)
54. <a id="ref-54"></a>Sutanto, Wang & Tan 2020, Nutrients: Association of Sleep Quality and Macronutrient Distribution: A Systematic Review and Meta-Regression · [PubMed 31906452](https://pubmed.ncbi.nlm.nih.gov/31906452/) · [doi.org](https://doi.org/10.3390/nu12010126)
55. <a id="ref-55"></a>Windred et al. 2024, Sleep: Sleep regularity is a stronger predictor of mortality risk than sleep duration: A prospective cohort study · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501/) · [PubMed 37738616](https://pubmed.ncbi.nlm.nih.gov/37738616/)
56. <a id="ref-56"></a>Watson et al. 2015, SLEEP: Recommended Amount of Sleep for a Healthy Adult. A Joint Consensus Statement of the American Academy of Sleep Medicine and Sleep Research Society · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/) · [PubMed 26039963](https://pubmed.ncbi.nlm.nih.gov/26039963/)
57. <a id="ref-57"></a>OptimalDX, Protein Biomarkers: Albumin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-albumin)
58. <a id="ref-58"></a>Lamkin Clinic, Lab Reference Library: ALP (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/alp/)
59. <a id="ref-59"></a>Männistö et al. 2024, JHEP Rep (general population cohort; ALT thresholds for steatotic liver disease) · [PubMed 39430577](https://pubmed.ncbi.nlm.nih.gov/39430577/)
60. <a id="ref-60"></a>Lamkin Clinic, Lab Reference Library: AST (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ast/)
61. <a id="ref-61"></a>Mayo Clinic Laboratories, Creatine Kinase (CK), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8336)
62. <a id="ref-62"></a>Mayo Clinic Laboratories, Bilirubin, Direct, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81787/bilirubin-direct-serum)
63. <a id="ref-63"></a>Emdin et al. 2009, Int J Cardiol (GGT and cardiac mortality in coronary artery disease) · [PubMed 18656271](https://pubmed.ncbi.nlm.nih.gov/18656271/)
64. <a id="ref-64"></a>OptimalDX, Protein Biomarkers: Total Globulin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-total-globulin)
65. <a id="ref-65"></a>OptimalDX, Biomarkers of Liver and Gallbladder Function: LDH (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/biomarkers-of-liver-and-gallbladder-function-ldh)
66. <a id="ref-66"></a>Mayo Clinic Laboratories, Lipase, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8328)
67. <a id="ref-67"></a>Lamkin Clinic, Lab Reference Library: Total Bilirubin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-bilirubin/)
68. <a id="ref-68"></a>Mayo Clinic Laboratories, Comprehensive Metabolic Panel, Serum (CMAMA) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/113631)
69. <a id="ref-69"></a>Lamkin Clinic, Lab Reference Library: BUN (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/bun/)
70. <a id="ref-70"></a>Lamkin Clinic, Lab Reference Library: Creatinine (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/creatinine/)
71. <a id="ref-71"></a>Mayo Clinic Laboratories, Creatinine with eGFR, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/48216/creatinine-with-estimated-glomerular-filtration-rate-egfr-serum)
72. <a id="ref-72"></a>Lamkin Clinic, Lab Reference Library: Cystatin C (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cystatin-c/)
73. <a id="ref-73"></a>KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD (GFR category G1) · [kdigo.org](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf)
74. <a id="ref-74"></a>Chronic Kidney Disease Prognosis Consortium 2010, Lancet (ACR and mortality) · [PubMed 20483451](https://pubmed.ncbi.nlm.nih.gov/20483451/)
75. <a id="ref-75"></a>Lamkin Clinic, Lab Reference Library: Free T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/free-t3/)
76. <a id="ref-76"></a>Xu et al. 2023, Lancet Diabetes Endocrinol (individual participant data meta-analysis, 134,346 adults) · [PubMed 37696273](https://pubmed.ncbi.nlm.nih.gov/37696273/)
77. <a id="ref-77"></a>Lamkin Clinic, Lab Reference Library: Reverse T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/reverse-t3/)
78. <a id="ref-78"></a>Lamkin Clinic, Lab Reference Library: Thyroglobulin Antibodies (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/thyroglobulin-antibodies/)
79. <a id="ref-79"></a>Lamkin Clinic, Lab Reference Library: Thyroid Peroxidase Antibodies (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/tpo-antibodies/)
80. <a id="ref-80"></a>Cleveland Clinic, Thyroid Antibodies: What They Are, Types, Levels & Tests (2025) · [my.clevelandclinic.org](https://my.clevelandclinic.org/health/diagnostics/thyroid-antibodies)
81. <a id="ref-81"></a>Mayo Clinic Laboratories, Testosterone, Total and Bioavailable, Serum (TTBS) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/80065)
82. <a id="ref-82"></a>Lamkin Clinic, Lab Reference Library: Dihydrotestosterone (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dht/)
83. <a id="ref-83"></a>Lamkin Clinic, Lab Reference Library: Dihydrotestosterone (female reference range) · [lamkinclinic.com](https://lamkinclinic.com/dht/)
84. <a id="ref-84"></a>Mayo Clinic Laboratories, Estrone, Serum (adult reference values), Tanner stage V · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81418/estrone-serum)
85. <a id="ref-85"></a>Lamkin Clinic, Lab Reference Library: Estradiol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
86. <a id="ref-86"></a>Lamkin Clinic, Lab Reference Library: Estradiol (standard range, follicular phase) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
87. <a id="ref-87"></a>Mayo Clinic Laboratories, Follicle-Stimulating Hormone (FSH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602753)
88. <a id="ref-88"></a>Quest Diagnostics, Testosterone Free, Calculation (adult reference range, 18-69 years) · [testdirectory.questdiagnostics.com](https://testdirectory.questdiagnostics.com/test/test-detail/18944/testosterone-free?cc=MASTER)
89. <a id="ref-89"></a>Mayo Clinic Laboratories, Luteinizing Hormone (LH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602752)
90. <a id="ref-90"></a>Mayo Clinic Laboratories, Progesterone, Serum (adult reference values) · [mayocliniclabs.com](https://mayocliniclabs.com/test-catalog/overview/8141/progesterone-serum)
91. <a id="ref-91"></a>Lamkin Clinic, Lab Reference Library: Prolactin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/prolactin/)
92. <a id="ref-92"></a>Lamkin Clinic, Lab Reference Library: SHBG (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/shbg/)
93. <a id="ref-93"></a>Lamkin Clinic, Lab Reference Library: Total Testosterone (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-testosterone/)
94. <a id="ref-94"></a>MedlinePlus (US National Library of Medicine), Testosterone test · [medlineplus.gov](https://medlineplus.gov/ency/article/003707.htm)
95. <a id="ref-95"></a>Rupa Health, Optimal Ranges (Labcorp column; Access Medical Labs and Boston Heart agree) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
96. <a id="ref-96"></a>Lamkin Clinic, Lab Reference Library: Cortisol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cortisol/)
97. <a id="ref-97"></a>Mayo Clinic Laboratories, Dehydroepiandrosterone (DHEA), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81405/dehydroepiandrosterone-dhea-serum)
98. <a id="ref-98"></a>Lamkin Clinic, Lab Reference Library: DHEA-S (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dhea-s/)
99. <a id="ref-99"></a>Lamkin Clinic, Lab Reference Library: IGF-1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/igf-1/)
100. <a id="ref-100"></a>Lamkin Clinic, Lab Reference Library: IGFBP-3 (functional medicine age-specific target) · [lamkinclinic.com](https://lamkinclinic.com/igfbp-3/)
101. <a id="ref-101"></a>Gaksch et al. 2017, PLoS One (individual participant data meta-analysis, 26,916 participants) · [PubMed 28207791](https://pubmed.ncbi.nlm.nih.gov/28207791/) · [journals.plos.org](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0170791)
102. <a id="ref-102"></a>Lamkin Clinic, Lab Reference Library: Vitamin B1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitb1/)
103. <a id="ref-103"></a>Wolffenbuttel et al. 2020, BMC Medicine (NHANES 1999-2014, n=19,034; normal/reference serum B12 band) · [PubMed 33032595](https://pubmed.ncbi.nlm.nih.gov/33032595/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC7545540/)
104. <a id="ref-104"></a>Mayo Clinic Laboratories, Vitamin B6 Profile, Plasma (pyridoxal 5-phosphate) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/42360)
105. <a id="ref-105"></a>Lamkin Clinic, Lab Reference Library: CoQ10 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/coq10/)
106. <a id="ref-106"></a>Lamkin Clinic, Lab Reference Library: Folate (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/folate/)
107. <a id="ref-107"></a>DACH-LIGA Homocysteine Society consensus 2003, Clin Chem Lab Med (risk rises from ~10 µmol/L); Fan et al. 2017, Sci Rep (dose-response meta-analysis) · [PubMed 14656016](https://pubmed.ncbi.nlm.nih.gov/14656016/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5500552/)
108. <a id="ref-108"></a>North West London Pathology, Vitamin B12 (active) test information (interpretation per NICE NG239) · [nwlpathology.nhs.uk](https://www.nwlpathology.nhs.uk/test/vitamin-b12/)
109. <a id="ref-109"></a>Lamkin Clinic, Lab Reference Library: Vitamin K2 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitk2/)
110. <a id="ref-110"></a>Lamkin Clinic, Lab Reference Library: Methylmalonic Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/methylmalonic-acid/)
111. <a id="ref-111"></a>WHO red blood cell folate threshold for neural tube defect prevention, as applied in Am J Clin Nutr 2019;109(5):1452-1461 · [PubMed 31005964](https://pubmed.ncbi.nlm.nih.gov/31005964/)
112. <a id="ref-112"></a>Rupa Health, Optimal Ranges (Access Medical Labs column) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
113. <a id="ref-113"></a>Lamkin Clinic, Lab Reference Library: Ceruloplasmin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ceruloplasmin/)
114. <a id="ref-114"></a>Rupa Health, Optimal Ranges (Access Medical Labs column; Labcorp and Boston Heart list only the lower bound) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
115. <a id="ref-115"></a>Lamkin Clinic, Lab Reference Library: Copper (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/copper/)
116. <a id="ref-116"></a>WHO 2013, urinary iodine concentration criteria for assessing iodine nutrition · [who.int](https://who.int/data/nutrition/nlis/info/iodine-deficiency) · [who.int](https://who.int/publications/i/item/WHO-NMH-NHD-EPG-13.1)
117. <a id="ref-117"></a>CKD Prognosis Consortium meta-analysis (lowest all-cause mortality 4.0-4.5 mmol/L; PMC5930249) · [PMC5930249](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5930249/)
118. <a id="ref-118"></a>MaGNet 2022 (0.85-0.95 mmol/L = 2.07-2.31 mg/dL; Rosanoff et al., Eur J Nutr); Rotterdam Study (lowest risk 1.97-2.14 mg/dL; Kieboom 2016 JAHA) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9186275/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4859391/)
119. <a id="ref-119"></a>Hayward et al. 2017, PLoS One: U-shaped relationship between serum phosphate and cardiovascular risk (lowest event frequency at phosphate 1.01-1.25 mmol/L) · [journals.plos.org](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0184774)
120. <a id="ref-120"></a>Lamkin Clinic, Lab Reference Library: RBC Magnesium (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/rbc-magnesium/)
121. <a id="ref-121"></a>Bleys et al. 2008, Arch Intern Med (NHANES III; U-shaped selenium mortality) · [PubMed 18299496](https://pubmed.ncbi.nlm.nih.gov/18299496/)
122. <a id="ref-122"></a>Lamkin Clinic, Lab Reference Library: Zinc (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/zinc/)
123. <a id="ref-123"></a>Lamkin Clinic, Lab Reference Library: Iron (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron/)
124. <a id="ref-124"></a>Lamkin Clinic, Lab Reference Library: Ferritin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ferritin/)
125. <a id="ref-125"></a>Mayo Clinic Laboratories, Transferrin, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/34623)
126. <a id="ref-126"></a>Lamkin Clinic, Lab Reference Library: TIBC (standard range) · [lamkinclinic.com](https://lamkinclinic.com/tibc/)
127. <a id="ref-127"></a>OmegaQuant Analytics, Omega-3 Index Complete report (reference ranges cover about 99% of US adults) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
128. <a id="ref-128"></a>Simopoulos 2002 (Omega-6:3 ratio) (<4:1 optimal) · [PubMed 12442909](https://pubmed.ncbi.nlm.nih.gov/12442909/)
129. <a id="ref-129"></a>Harris & von Schacky (Omega-3 Index risk zones); OmegaQuant Analytics desirable range · [PubMed 18541601](https://pubmed.ncbi.nlm.nih.gov/18541601/) · [PubMed 15208005](https://pubmed.ncbi.nlm.nih.gov/15208005/) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
130. <a id="ref-130"></a>Mayo Clinic Laboratories, Complete Blood Cell Count (CBC) with Differential, Blood (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/9109)
131. <a id="ref-131"></a>Ni et al. 2024, Front Public Health: hemoglobin levels and cause-specific and all-cause mortality among older adults (Shenzhen Healthy Ageing Research) · [frontiersin.org](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2024.1435283/full)
132. <a id="ref-132"></a>MedlinePlus (US National Library of Medicine), Complete blood count · [medlineplus.gov](https://medlineplus.gov/ency/article/003642.htm)
133. <a id="ref-133"></a>Tonelli et al. 2019, PLoS One: red cell distribution width and clinical outcomes in 3.16 million Alberta adults · [PubMed 30865651](https://pubmed.ncbi.nlm.nih.gov/30865651/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6415845/)
134. <a id="ref-134"></a>Baltimore Longitudinal Study of Aging (lowest mortality 3.5-6.0 x10^3/uL; PMC2646088) · [PMC2646088](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2646088/)
135. <a id="ref-135"></a>Catalona et al. 1998, JAMA: use of the percentage of free PSA to enhance differentiation of prostate cancer from benign disease · [PubMed 9605898](https://pubmed.ncbi.nlm.nih.gov/9605898/)
136. <a id="ref-136"></a>Oesterling et al. 1995, J Urol: age-specific reference ranges for free, complexed and total PSA (95th percentile) · [PubMed 7543605](https://pubmed.ncbi.nlm.nih.gov/7543605/)
137. <a id="ref-137"></a>Oesterling et al. 1993, JAMA: age-specific reference ranges for serum PSA (Olmsted County, 95th percentile) · [PubMed 7688054](https://pubmed.ncbi.nlm.nih.gov/7688054/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11060750/)
138. <a id="ref-138"></a>ARUP Laboratories, Aluminum, Serum (reference interval) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/0099266)
139. <a id="ref-139"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183)
140. <a id="ref-140"></a>Mayo Clinic Laboratories, Nickel, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8622)
141. <a id="ref-141"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB); Lanphear et al. 2018, Lancet Public Health · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183) · [PubMed 29544878](https://pubmed.ncbi.nlm.nih.gov/29544878/)
142. <a id="ref-142"></a>Huang et al. 2026, Front Neurol (ApoB/ApoA1 calculation) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13754555/)
143. <a id="ref-143"></a>Lamkin Clinic, Lab Reference Library: Apolipoprotein A1 (ApoB/ApoA1 ratio interpretation) · [lamkinclinic.com](https://lamkinclinic.com/apolipoprotein-a1/)
144. <a id="ref-144"></a>OptimalDX, Lipid Biomarkers: Non-HDL Cholesterol · [optimaldx.com](https://www.optimaldx.com/research-blog/lipid-biomarkers-non-hdl-cholesterol)
145. <a id="ref-145"></a>OptimalDX, Lipid Biomarkers: Non-HDL Cholesterol (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/lipid-biomarkers-non-hdl-cholesterol)
146. <a id="ref-146"></a>Moriconi et al. 2026, Clin Kidney J (remnant cholesterol calculation) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13655738/)
147. <a id="ref-147"></a>Moriconi et al. 2026, Clin Kidney J (citing PREDIMED cohort: remnant-C and cardiovascular risk) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13655738/)
148. <a id="ref-148"></a>Matthews et al. 1985, Diabetologia (HOMA model); Sama et al. 2021, PMC8693111 (mg/dL formula) · [PubMed 3899825](https://pubmed.ncbi.nlm.nih.gov/3899825/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC8693111/)
149. <a id="ref-149"></a>Lamkin Clinic, Lab Reference Library: HOMA-IR (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/homa-ir/)
150. <a id="ref-150"></a>OptimalDX, QUICKI (formula; citing MDCalc/QUICKI) · [optimaldx.com](https://www.optimaldx.com/blog/quicki)
151. <a id="ref-151"></a>OptimalDX, QUICKI (functional optimal range) · [optimaldx.com](https://www.optimaldx.com/blog/quicki)
152. <a id="ref-152"></a>Lamkin Clinic, Lab Reference Library: Triglyceride/HDL Ratio · [lamkinclinic.com](https://lamkinclinic.com/triglyceride-hdl-ratio/)
153. <a id="ref-153"></a>Lamkin Clinic, Lab Reference Library: Triglyceride/HDL Ratio (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglyceride-hdl-ratio/)
154. <a id="ref-154"></a>Simental-Mendía et al. 2008 (original TyG index); Er et al. 2016, PLoS One (formula) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4773118/) · [PubMed 19067533](https://pubmed.ncbi.nlm.nih.gov/19067533/)
155. <a id="ref-155"></a>Kurniawan 2024, EJIFCC (review of TyG index cutoffs; Chinese metabolic syndrome cohort) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11063788/)
156. <a id="ref-156"></a>Er et al. 2016, PLoS One (TyG-BMI); Tao et al. 2026, Diabetes Metab Syndr Obes (formula) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13654282/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4773118/)
157. <a id="ref-157"></a>Tao et al. 2026, Diabetes Metab Syndr Obes (TyG-BMI optimal cutoff for MAFLD in overweight/obese adults with type 2 diabetes) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13654282/)
158. <a id="ref-158"></a>University of Washington, Hepatitis C Online: Fibrosis-4 (FIB-4) Calculator · [hepatitisc.uw.edu](https://www.hepatitisc.uw.edu/page/clinical-calculators/fib-4)
159. <a id="ref-159"></a>AASLD Liver Fellow Network, Why are non-invasive risk scores such as FIB-4 used in clinical practice? · [aasld.org](https://www.aasld.org/liver-fellow-network/core-series/why-series/why-are-non-invasive-risk-scores-such-fib-4-used)
160. <a id="ref-160"></a>Inker et al. 2021, NEJM (CKD-EPI 2021 creatinine-cystatin C equation); NIDDK, eGFR Equations for Adults · [niddk.nih.gov](https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults)
161. <a id="ref-161"></a>Inker et al. 2012, NEJM (CKD-EPI cystatin C equation); NIDDK, eGFR Equations for Adults · [niddk.nih.gov](https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults)
162. <a id="ref-162"></a>OptimalDX, Free T3 : Free T4 ratio (formula and units) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-free-t4-ratio)
163. <a id="ref-163"></a>OptimalDX, Free T3 : Free T4 ratio (low T3 syndrome threshold) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-free-t4-ratio)
164. <a id="ref-164"></a>OptimalDX, Free T3 : Reverse T3 Ratio (formula and units) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-reverse-t3-ratio)
165. <a id="ref-165"></a>OptimalDX, Free T3 : Reverse T3 Ratio (functional ideal threshold) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-reverse-t3-ratio)
166. <a id="ref-166"></a>Lamkin Clinic, Lab Reference Library: Transferrin Saturation · [lamkinclinic.com](https://lamkinclinic.com/iron-saturation/)
167. <a id="ref-167"></a>Lamkin Clinic, Lab Reference Library: Transferrin Saturation (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron-saturation/)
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
