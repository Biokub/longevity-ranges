<div align="center">

# Longevity Ranges

**Optimal blood biomarker and longevity metric ranges, each one sourced.**<br>
An open, machine-readable reference for clinicians, coaches, researchers and developers.

<!-- generated:badges:start -->
[![Biomarkers](https://img.shields.io/badge/biomarkers-155-2f855a)](#biomarkers)
[![Longevity metrics](https://img.shields.io/badge/longevity%20metrics-17-6b46c1)](#longevity-metrics)
[![Ranges](https://img.shields.io/badge/ranges-297-2b6cb0)](#the-ranges)
[![Calculations](https://img.shields.io/badge/calculations-16-805ad5)](#derived-calculations)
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

For matching and sampling, each entry also carries `aliases` (other names found on English and French lab reports, such as *SGOT* or *TGO* for AST), `direction` (lower is better, higher is better, or aim for the range), and, for lab biomarkers, the `specimen` (serum, plasma, whole blood, red blood cells, urine, saliva). `fasting` is given only where a cited source states it; when it is absent, no fasting instruction was recorded.

The bold abbreviation of each entry links to its detailed YAML source file (under `data/biomarkers/` or `data/calculations/`).

Ranges are expressed in **conventional US units** (mg/dL, ng/mL, …), one primary unit per entry. Where a validated conversion exists, the SI unit (mmol/L, µmol/L, …) is shown under the unit in the tables and the converted bounds are included in JSON and CSV. Cycle-dependent female hormones use the phase named in the source (follicular or luteal). Fatty acids are percentages of total red blood cell fatty acids.

Where a source gives a distinct threshold for a defined population, a range carries an `ancestry` field (see [`data/populations.yaml`](data/populations.yaml)). An ancestry-specific row overrides the default `all` row; no ancestry-specific numeric range is added without a source that states it, and `note` fields carry context where distribution differs but the threshold does not (see Lp(a) and eGFR).

**Reading the tables.** `≤ 1` means 1 or below, `≥ 90` means 90 or above, `20 – 60` is inclusive. Where a sex-specific row exists, it overrides the "All adults" row for that sex. "y" means years of age.

## The ranges

<!-- generated:index:start -->
**Biomarkers**

| Category | Biomarkers | Ranges |
| :-- | --: | --: |
| [Lipids & cardiovascular](#lipids--cardiovascular) | 16 | 17 |
| [Glucose & metabolic health](#glucose--metabolic-health) | 9 | 11 |
| [Inflammation](#inflammation) | 12 | 14 |
| [Immunity & autoimmunity](#immunity--autoimmunity) | 6 | 6 |
| [Longevity & aging](#longevity--aging) | 2 | 2 |
| [Liver, pancreas & enzymes](#liver-pancreas--enzymes) | 12 | 14 |
| [Kidney](#kidney) | 5 | 6 |
| [Thyroid](#thyroid) | 8 | 9 |
| [Sex hormones](#sex-hormones) | 11 | 34 |
| [Adrenal & growth](#adrenal--growth) | 8 | 16 |
| [Vitamins, methylation & antioxidants](#vitamins-methylation--antioxidants) | 12 | 12 |
| [Minerals & electrolytes](#minerals--electrolytes) | 14 | 14 |
| [Iron status](#iron-status) | 4 | 5 |
| [Omega fatty acids](#omega-fatty-acids) | 12 | 12 |
| [Complete blood count](#complete-blood-count) | 15 | 20 |
| [Prostate](#prostate) | 3 | 9 |
| [Tumor markers](#tumor-markers) | 1 | 1 |
| [Toxic metals](#toxic-metals) | 5 | 5 |
| **Subtotal biomarkers** | **155** | **207** |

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
| [Derived calculations](#derived-calculations) | 16 |

**Total: 172 entries (155 biomarkers, 17 longevity metrics), 297 ranges.**
<!-- generated:index:end -->

<!-- generated:tables:start -->
### Biomarkers

#### Lipids & cardiovascular

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**ApoA1**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/apoa1.yaml)<br><sub>Apolipoprotein A1</sub><br><sub>[1869-7](https://loinc.org/1869-7/)</sub> | **140&nbsp;–&#8288;&nbsp;190** | mg/dL | All adults | 🟢&nbsp;Longevity | [1](#ref-1) |
| [**ApoB**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/apob.yaml)<br><sub>Apolipoprotein B</sub><br><sub>[1884-6](https://loinc.org/1884-6/)</sub> | **≤&nbsp;60** | mg/dL | All adults | 🟢&nbsp;Longevity | [2](#ref-2) |
| [**Galectin-3**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/galectin-3.yaml)<br><sub>Galectin-3</sub><br><sub>[62419-7](https://loinc.org/62419-7/)</sub> | **≤&nbsp;17.8** | ng/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [3](#ref-3) |
| [**HDL-C**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/hdl-cholesterol.yaml)<br><sub>HDL cholesterol</sub><br><sub>[2085-9](https://loinc.org/2085-9/)</sub> | **54&nbsp;–&#8288;&nbsp;77** | mg/dL<br><sub>SI: mmol/L</sub> | Men | 🟢&nbsp;Longevity | [4](#ref-4) |
|  | **69&nbsp;–&#8288;&nbsp;97** | mg/dL<br><sub>SI: mmol/L</sub> | Women | 🟢&nbsp;Longevity | [4](#ref-4) |
| [**hs-cTnT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/hs-cardiac-troponin-t.yaml)<br><sub>High-sensitivity cardiac troponin T</sub><br><sub>[67151-1](https://loinc.org/67151-1/)</sub> | **≤&nbsp;6** | ng/L | All adults | 🟢&nbsp;Longevity | [5](#ref-5) |
| [**LDL-C**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/ldl-cholesterol.yaml)<br><sub>LDL cholesterol</sub><br><sub>[2089-1](https://loinc.org/2089-1/)</sub> | **≤&nbsp;70** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [6](#ref-6) |
| [**LDL-P**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/ldl-particle-number.yaml)<br><sub>LDL particle number</sub><br><sub>[54434-6](https://loinc.org/54434-6/)</sub> | **≤&nbsp;1000** | nmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [7](#ref-7) |
| [**Lp-PLA2**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/lp-pla2.yaml)<br><sub>Lipoprotein-associated phospholipase A2</sub><br><sub>[39804-0](https://loinc.org/39804-0/)</sub> | **≤&nbsp;100** | ng/mL | All adults | 🔵&nbsp;Functional | [8](#ref-8) |
| [**Lp(a)**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/lipoprotein-a.yaml)<br><sub>Lipoprotein(a)</sub><br><sub>[10835-7](https://loinc.org/10835-7/)</sub> | **≤&nbsp;30** | mg/dL | All adults | 🟢&nbsp;Longevity | [9](#ref-9) |
| [**NT-proBNP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/nt-probnp.yaml)<br><sub>N-terminal pro-B-type natriuretic peptide</sub><br><sub>[33762-6](https://loinc.org/33762-6/)</sub> | **≤&nbsp;125** | pg/mL | All adults | 🟢&nbsp;Longevity | [5](#ref-5) |
| [**oxLDL**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/oxidized-ldl.yaml)<br><sub>Oxidized LDL</sub><br><sub>[54238-1](https://loinc.org/54238-1/)</sub> | **≤&nbsp;40** | U/L | All adults | 🔵&nbsp;Functional | [10](#ref-10) |
| [**sdLDL**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/small-dense-ldl.yaml)<br><sub>Small dense LDL cholesterol</sub><br><sub>[90364-1](https://loinc.org/90364-1/)</sub> | **≤&nbsp;20** | mg/dL | All adults | 🔵&nbsp;Functional | [11](#ref-11) |
| [**TC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/total-cholesterol.yaml)<br><sub>Total cholesterol</sub><br><sub>[2093-3](https://loinc.org/2093-3/)</sub> | **≤&nbsp;200** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [12](#ref-12) |
| [**TG**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/triglycerides.yaml)<br><sub>Triglycerides</sub><br><sub>[2571-8](https://loinc.org/2571-8/)</sub> | **≤&nbsp;80** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [13](#ref-13) |
| [**TMAO**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/tmao.yaml)<br><sub>Trimethylamine N-oxide</sub><br><sub>[90360-9](https://loinc.org/90360-9/)</sub> | **≤&nbsp;6.2** | µmol/L | All adults | 🔵&nbsp;Functional | [14](#ref-14) |
| [**VLDL-C**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/lipids/vldl-cholesterol.yaml)<br><sub>VLDL cholesterol</sub><br><sub>[13458-5](https://loinc.org/13458-5/)</sub> | **≤&nbsp;30** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [15](#ref-15) |

#### Glucose & metabolic health

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Adiponectin**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/adiponectin.yaml)<br><sub>Adiponectin</sub><br><sub>[47828-9](https://loinc.org/47828-9/)</sub> | **≥&nbsp;10** | µg/mL | Men | 🔵&nbsp;Functional | [16](#ref-16) |
|  | **≥&nbsp;12** | µg/mL | Women | 🔵&nbsp;Functional | [16](#ref-16) |
| [**C-peptide**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/c-peptide.yaml)<br><sub>C-peptide</sub><br><sub>[1986-9](https://loinc.org/1986-9/)</sub> | **1&nbsp;–&#8288;&nbsp;2.5** | ng/mL | All adults | 🔵&nbsp;Functional | [17](#ref-17) |
| [**CGM**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/cgm-glucose.yaml)<br><sub>Glucose (continuous monitoring)</sub><br><sub>[99504-3](https://loinc.org/99504-3/)</sub> | **70&nbsp;–&#8288;&nbsp;140** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [18](#ref-18) |
| [**FPG**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/fasting-glucose.yaml)<br><sub>Fasting glucose</sub><br><sub>[1558-6](https://loinc.org/1558-6/)</sub> | **72&nbsp;–&#8288;&nbsp;85** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [19](#ref-19) |
| [**Fructosamine**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/fructosamine.yaml)<br><sub>Fructosamine</sub><br><sub>[33805-3](https://loinc.org/33805-3/)</sub> | **200&nbsp;–&#8288;&nbsp;285** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [20](#ref-20) |
| [**HbA1c**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/hba1c.yaml)<br><sub>Glycated hemoglobin</sub><br><sub>[4548-4](https://loinc.org/4548-4/)</sub> | **5&nbsp;–&#8288;&nbsp;5.4** | %<br><sub>SI: mmol/mol</sub> | All adults | 🟢&nbsp;Longevity | [21](#ref-21) |
| [**Insulin**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/fasting-insulin.yaml)<br><sub>Fasting insulin</sub><br><sub>[20448-7](https://loinc.org/20448-7/)</sub> | **2&nbsp;–&#8288;&nbsp;6** | µIU/mL<br><sub>SI: mIU/L</sub> | All adults | 🔵&nbsp;Functional | [22](#ref-22) |
| [**Leptin**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/leptin.yaml)<br><sub>Leptin</sub><br><sub>[21365-2](https://loinc.org/21365-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;12.5** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [23](#ref-23) |
|  | **0.5&nbsp;–&#8288;&nbsp;15.2** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [23](#ref-23) |
| [**UA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/metabolic/uric-acid.yaml)<br><sub>Uric acid</sub><br><sub>[3084-1](https://loinc.org/3084-1/)</sub> | **≤&nbsp;5.5** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [24](#ref-24) |

#### Inflammation

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**ADMA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/adma.yaml)<br><sub>Asymmetric dimethylarginine</sub><br><sub>[80981-4](https://loinc.org/80981-4/)</sub> | **0.3&nbsp;–&#8288;&nbsp;1.03** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [25](#ref-25) |
| [**CRP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/crp.yaml)<br><sub>C-reactive protein</sub><br><sub>[1988-5](https://loinc.org/1988-5/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [26](#ref-26) |
| [**D-dimer**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/d-dimer.yaml)<br><sub>D-dimer</sub><br><sub>[48067-3](https://loinc.org/48067-3/)</sub> | **≤&nbsp;0.5** | µg/mL FEU | All adults | ⚪&nbsp;Lab&nbsp;reference | [27](#ref-27) |
| [**ESR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/esr.yaml)<br><sub>Erythrocyte sedimentation rate</sub><br><sub>[4537-7](https://loinc.org/4537-7/)</sub> | **≤&nbsp;5** | mm/h | Men | 🔵&nbsp;Functional | [28](#ref-28) |
|  | **≤&nbsp;10** | mm/h | Women | 🔵&nbsp;Functional | [28](#ref-28) |
| [**Fibrinogen**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/fibrinogen.yaml)<br><sub>Fibrinogen</sub><br><sub>[3255-7](https://loinc.org/3255-7/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | mg/dL | All adults | 🔵&nbsp;Functional | [29](#ref-29) |
| [**GlycA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/glyca.yaml)<br><sub>GlycA</sub><br><sub>[82730-3](https://loinc.org/82730-3/)</sub> | **≤&nbsp;400** | µmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [30](#ref-30) |
| [**hs-CRP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/hs-crp.yaml)<br><sub>High-sensitivity C-reactive protein</sub><br><sub>[30522-7](https://loinc.org/30522-7/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [31](#ref-31) |
| [**IL-6**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/interleukin-6.yaml)<br><sub>Interleukin-6</sub><br><sub>[26881-3](https://loinc.org/26881-3/)</sub> | **≤&nbsp;3.5** | pg/mL | All adults | 🔵&nbsp;Functional | [32](#ref-32) |
| [**MMP-9**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/mmp-9.yaml)<br><sub>Matrix metalloproteinase-9</sub><br><sub>[60243-3](https://loinc.org/60243-3/)</sub> | **≤&nbsp;250** | ng/mL | All adults | 🔵&nbsp;Functional | [33](#ref-33) |
| [**MPO**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/myeloperoxidase.yaml)<br><sub>Myeloperoxidase</sub><br><sub>[99407-9](https://loinc.org/99407-9/)</sub> | **≤&nbsp;300** | pmol/L | All adults | 🔵&nbsp;Functional | [34](#ref-34) |
| [**suPAR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/supar.yaml)<br><sub>Soluble urokinase plasminogen activator receptor</sub><br><sub>[101443-0](https://loinc.org/101443-0/)</sub> | **1.59&nbsp;–&#8288;&nbsp;4.65** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [35](#ref-35) |
|  | **1.56&nbsp;–&#8288;&nbsp;3.59** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [35](#ref-35) |
| [**TNF-α**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/inflammation/tnf-alpha.yaml)<br><sub>Tumor necrosis factor alpha</sub><br><sub>[3074-2](https://loinc.org/3074-2/)</sub> | **≤&nbsp;7.2** | pg/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [36](#ref-36) |

#### Immunity & autoimmunity

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**C3**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/immune/complement-c3.yaml)<br><sub>Complement component 3</sub><br><sub>[4485-9](https://loinc.org/4485-9/)</sub> | **88&nbsp;–&#8288;&nbsp;201** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [37](#ref-37) |
| [**C4**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/immune/complement-c4.yaml)<br><sub>Complement component 4</sub><br><sub>[4498-2](https://loinc.org/4498-2/)</sub> | **15&nbsp;–&#8288;&nbsp;45** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [37](#ref-37) |
| [**IgA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/immune/iga.yaml)<br><sub>Immunoglobulin A</sub><br><sub>[2458-8](https://loinc.org/2458-8/)</sub> | **103&nbsp;–&#8288;&nbsp;501** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [38](#ref-38) |
| [**IgG**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/immune/igg.yaml)<br><sub>Immunoglobulin G</sub><br><sub>[2465-3](https://loinc.org/2465-3/)</sub> | **700&nbsp;–&#8288;&nbsp;1600** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [38](#ref-38) |
| [**IgM**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/immune/igm.yaml)<br><sub>Immunoglobulin M</sub><br><sub>[2472-9](https://loinc.org/2472-9/)</sub> | **40&nbsp;–&#8288;&nbsp;230** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [38](#ref-38) |
| [**RF**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/immune/rheumatoid-factor.yaml)<br><sub>Rheumatoid factor</sub><br><sub>[11572-5](https://loinc.org/11572-5/)</sub> | **≤&nbsp;15** | IU/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [39](#ref-39) |

#### Longevity & aging

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**GDF-15**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/longevity/gdf-15.yaml)<br><sub>Growth differentiation factor 15</sub><br><sub>[92665-9](https://loinc.org/92665-9/)</sub> | **≤&nbsp;600** | pg/mL | All adults | 🔵&nbsp;Functional | [40](#ref-40) |
| [**Klotho**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/longevity/klotho.yaml)<br><sub>Soluble alpha-klotho</sub> | **≥&nbsp;700** | pg/mL | All adults | 🔵&nbsp;Functional | [41](#ref-41) |

#### Liver, pancreas & enzymes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**ALB**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/albumin.yaml)<br><sub>Albumin</sub><br><sub>[1751-7](https://loinc.org/1751-7/)</sub> | **4.5&nbsp;–&#8288;&nbsp;5** | g/dL<br><sub>SI: g/L</sub> | All adults | 🔵&nbsp;Functional | [59](#ref-59) |
| [**ALP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/alp.yaml)<br><sub>Alkaline phosphatase</sub><br><sub>[6768-6](https://loinc.org/6768-6/)</sub> | **≤&nbsp;80** | U/L | All adults | 🔵&nbsp;Functional | [60](#ref-60) |
| [**ALT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/alt.yaml)<br><sub>Alanine aminotransferase</sub><br><sub>[1742-6](https://loinc.org/1742-6/)</sub> | **≤&nbsp;30** | U/L | Men | 🟢&nbsp;Longevity | [61](#ref-61) |
|  | **≤&nbsp;20** | U/L | Women | 🟢&nbsp;Longevity | [61](#ref-61) |
| [**AST**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/ast.yaml)<br><sub>Aspartate aminotransferase</sub><br><sub>[1920-8](https://loinc.org/1920-8/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [62](#ref-62) |
| [**CK**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/creatine-kinase.yaml)<br><sub>Creatine kinase</sub><br><sub>[2157-6](https://loinc.org/2157-6/)</sub> | **39&nbsp;–&#8288;&nbsp;308** | U/L | Men | ⚪&nbsp;Lab&nbsp;reference | [63](#ref-63) |
|  | **26&nbsp;–&#8288;&nbsp;192** | U/L | Women | ⚪&nbsp;Lab&nbsp;reference | [63](#ref-63) |
| [**DBIL**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/direct-bilirubin.yaml)<br><sub>Direct bilirubin</sub><br><sub>[1968-7](https://loinc.org/1968-7/)</sub> | **≤&nbsp;0.3** | mg/dL<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [64](#ref-64) |
| [**GGT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/ggt.yaml)<br><sub>Gamma-glutamyl transferase</sub><br><sub>[2324-2](https://loinc.org/2324-2/)</sub> | **≤&nbsp;25** | U/L | All adults | 🟢&nbsp;Longevity | [65](#ref-65) |
| [**Globulin**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/globulin.yaml)<br><sub>Globulin</sub><br><sub>[2336-6](https://loinc.org/2336-6/)</sub> | **2.4&nbsp;–&#8288;&nbsp;2.8** | g/dL | All adults | 🔵&nbsp;Functional | [66](#ref-66) |
| [**LDH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/ldh.yaml)<br><sub>Lactate dehydrogenase</sub><br><sub>[2532-0](https://loinc.org/2532-0/)</sub> | **140&nbsp;–&#8288;&nbsp;200** | U/L | All adults | 🔵&nbsp;Functional | [67](#ref-67) |
| [**LPS**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/lipase.yaml)<br><sub>Lipase</sub><br><sub>[3040-3](https://loinc.org/3040-3/)</sub> | **13&nbsp;–&#8288;&nbsp;60** | U/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [68](#ref-68) |
| [**TBIL**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/total-bilirubin.yaml)<br><sub>Total bilirubin</sub><br><sub>[1975-2](https://loinc.org/1975-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;1** | mg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [69](#ref-69) |
| [**TP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/liver/total-protein.yaml)<br><sub>Total protein</sub><br><sub>[2885-2](https://loinc.org/2885-2/)</sub> | **6.3&nbsp;–&#8288;&nbsp;7.9** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |

#### Kidney

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BUN**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/kidney/blood-urea-nitrogen.yaml)<br><sub>Blood urea nitrogen</sub><br><sub>[3094-0](https://loinc.org/3094-0/)</sub> | **10&nbsp;–&#8288;&nbsp;16** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [71](#ref-71) |
| [**CREA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/kidney/creatinine.yaml)<br><sub>Creatinine</sub><br><sub>[2160-0](https://loinc.org/2160-0/)</sub> | **0.8&nbsp;–&#8288;&nbsp;1.1** | mg/dL<br><sub>SI: µmol/L</sub> | Men | 🔵&nbsp;Functional | [72](#ref-72) |
|  | **0.59&nbsp;–&#8288;&nbsp;1.04** | mg/dL<br><sub>SI: µmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [73](#ref-73) |
| [**Cystatin C**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/kidney/cystatin-c.yaml)<br><sub>Cystatin C</sub><br><sub>[33863-2](https://loinc.org/33863-2/)</sub> | **≤&nbsp;0.9** | mg/L | All adults | 🔵&nbsp;Functional | [74](#ref-74) |
| [**eGFR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/kidney/egfr.yaml)<br><sub>Estimated glomerular filtration rate</sub><br><sub>[98979-8](https://loinc.org/98979-8/)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [75](#ref-75) |
| [**uACR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/kidney/uacr.yaml)<br><sub>Urine albumin-to-creatinine ratio</sub><br><sub>[9318-7](https://loinc.org/9318-7/)</sub> | **≤&nbsp;10** | mg/g | All adults | 🟢&nbsp;Longevity | [76](#ref-76) |

#### Thyroid

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**CT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/calcitonin.yaml)<br><sub>Calcitonin</sub><br><sub>[1992-7](https://loinc.org/1992-7/)</sub> | **≤&nbsp;25** | pg/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [77](#ref-77) |
|  | **≤&nbsp;20** | pg/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [77](#ref-77) |
| [**FT3**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/free-t3.yaml)<br><sub>Free triiodothyronine</sub><br><sub>[3051-0](https://loinc.org/3051-0/)</sub> | **3.2&nbsp;–&#8288;&nbsp;4.2** | pg/mL | All adults | 🔵&nbsp;Functional | [78](#ref-78) |
| [**FT4**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/free-t4.yaml)<br><sub>Free thyroxine</sub><br><sub>[3024-7](https://loinc.org/3024-7/)</sub> | **1.05&nbsp;–&#8288;&nbsp;1.15** | ng/dL<br><sub>SI: pmol/L</sub> | All adults | 🟢&nbsp;Longevity | [79](#ref-79) |
| [**rT3**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/reverse-t3.yaml)<br><sub>Reverse triiodothyronine</sub><br><sub>[3052-8](https://loinc.org/3052-8/)</sub> | **≤&nbsp;15** | ng/dL | All adults | 🔵&nbsp;Functional | [80](#ref-80) |
| [**TgAb**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/thyroglobulin-antibodies.yaml)<br><sub>Thyroglobulin antibodies</sub><br><sub>[8098-6](https://loinc.org/8098-6/)</sub> | **≤&nbsp;2** | IU/mL | All adults | 🔵&nbsp;Functional | [81](#ref-81) |
| [**TPO-Ab**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/tpo-antibodies.yaml)<br><sub>Thyroid peroxidase antibodies</sub><br><sub>[8099-4](https://loinc.org/8099-4/)</sub> | **≤&nbsp;9** | IU/mL | All adults | 🔵&nbsp;Functional | [82](#ref-82) |
| [**TRAb**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/trab.yaml)<br><sub>TSH receptor antibodies</sub><br><sub>[5385-0](https://loinc.org/5385-0/)</sub> | **≤&nbsp;1.75** | IU/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [83](#ref-83) |
| [**TSH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/thyroid/tsh.yaml)<br><sub>Thyroid-stimulating hormone</sub><br><sub>[3016-3](https://loinc.org/3016-3/)</sub> | **1.9&nbsp;–&#8288;&nbsp;2.9** | mIU/L | All adults | 🟢&nbsp;Longevity | [79](#ref-79) |

#### Sex hormones

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BAT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/bioavailable-testosterone.yaml)<br><sub>Bioavailable testosterone</sub><br><sub>[2990-0](https://loinc.org/2990-0/)</sub> | **83&nbsp;–&#8288;&nbsp;257** | ng/dL | Men, 20–29&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
|  | **72&nbsp;–&#8288;&nbsp;235** | ng/dL | Men, 30–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
|  | **61&nbsp;–&#8288;&nbsp;213** | ng/dL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
|  | **50&nbsp;–&#8288;&nbsp;190** | ng/dL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
|  | **40&nbsp;–&#8288;&nbsp;168** | ng/dL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
|  | **0.8&nbsp;–&#8288;&nbsp;10** | ng/dL | Women, 20–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [84](#ref-84) |
| [**DHT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/dht.yaml)<br><sub>Dihydrotestosterone</sub><br><sub>[1848-1](https://loinc.org/1848-1/)</sub> | **30&nbsp;–&#8288;&nbsp;50** | ng/dL | Men | 🔵&nbsp;Functional | [85](#ref-85) |
|  | **≤&nbsp;19** | ng/dL | Women | ⚪&nbsp;Lab&nbsp;reference | [86](#ref-86) |
| [**E1**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/estrone.yaml)<br><sub>Estrone</sub><br><sub>[2258-2](https://loinc.org/2258-2/)</sub> | **10&nbsp;–&#8288;&nbsp;60** | pg/mL<br><sub>SI: pmol/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [87](#ref-87) |
|  | **17&nbsp;–&#8288;&nbsp;200** | pg/mL<br><sub>SI: pmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [87](#ref-87) |
| [**E2**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/estradiol.yaml)<br><sub>Estradiol</sub><br><sub>[2243-4](https://loinc.org/2243-4/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | pg/mL<br><sub>SI: pmol/L</sub> | Men | 🔵&nbsp;Functional | [88](#ref-88) |
|  | **27&nbsp;–&#8288;&nbsp;161** | pg/mL<br><sub>SI: pmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [89](#ref-89) |
| [**FSH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/fsh.yaml)<br><sub>Follicle-stimulating hormone</sub><br><sub>[15067-2](https://loinc.org/15067-2/)</sub> | **1.2&nbsp;–&#8288;&nbsp;15.8** | mIU/mL<br><sub>SI: IU/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [90](#ref-90) |
|  | **2.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL<br><sub>SI: IU/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [90](#ref-90) |
| [**FT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/free-testosterone.yaml)<br><sub>Free testosterone</sub><br><sub>[2991-8](https://loinc.org/2991-8/)</sub> | **46&nbsp;–&#8288;&nbsp;224** | pg/mL | Men, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [91](#ref-91) |
|  | **0.2&nbsp;–&#8288;&nbsp;5** | pg/mL | Women, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [91](#ref-91) |
| [**LH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/lh.yaml)<br><sub>Luteinizing hormone</sub><br><sub>[10501-5](https://loinc.org/10501-5/)</sub> | **1.3&nbsp;–&#8288;&nbsp;9.6** | mIU/mL<br><sub>SI: IU/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [92](#ref-92) |
|  | **1.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL<br><sub>SI: IU/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [92](#ref-92) |
| [**P4**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/progesterone.yaml)<br><sub>Progesterone</sub><br><sub>[2839-9](https://loinc.org/2839-9/)</sub> | **≤&nbsp;0.2** | ng/mL<br><sub>SI: nmol/L</sub> | Men | ⚪&nbsp;Lab&nbsp;reference | [93](#ref-93) |
|  | **1.8&nbsp;–&#8288;&nbsp;24** | ng/mL<br><sub>SI: nmol/L</sub> | Women | ⚪&nbsp;Lab&nbsp;reference | [93](#ref-93) |
| [**PRL**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/prolactin.yaml)<br><sub>Prolactin</sub><br><sub>[2842-3](https://loinc.org/2842-3/)</sub> | **≤&nbsp;15** | ng/mL | Women | 🔵&nbsp;Functional | [94](#ref-94) |
|  | **≤&nbsp;10** | ng/mL | Men | 🔵&nbsp;Functional | [94](#ref-94) |
| [**SHBG**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/shbg.yaml)<br><sub>Sex hormone-binding globulin</sub><br><sub>[13967-5](https://loinc.org/13967-5/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | nmol/L | Men | 🔵&nbsp;Functional | [95](#ref-95) |
|  | **40&nbsp;–&#8288;&nbsp;80** | nmol/L | Women | 🔵&nbsp;Functional | [95](#ref-95) |
| [**TT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sex-hormones/total-testosterone.yaml)<br><sub>Total testosterone</sub><br><sub>[2986-8](https://loinc.org/2986-8/)</sub> | **409&nbsp;–&#8288;&nbsp;900** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 20–24&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [96](#ref-96) |
|  | **413&nbsp;–&#8288;&nbsp;900** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 25–29&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [96](#ref-96) |
|  | **359&nbsp;–&#8288;&nbsp;900** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 30–34&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [96](#ref-96) |
|  | **352&nbsp;–&#8288;&nbsp;900** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 35–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [96](#ref-96) |
|  | **251&nbsp;–&#8288;&nbsp;914** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **216&nbsp;–&#8288;&nbsp;876** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **196&nbsp;–&#8288;&nbsp;859** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **156&nbsp;–&#8288;&nbsp;818** | ng/dL<br><sub>SI: nmol/L</sub> | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [97](#ref-97) |
|  | **8.4&nbsp;–&#8288;&nbsp;48.1** | ng/dL<br><sub>SI: nmol/L</sub> | Women, 17–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [98](#ref-98) |
|  | **2.9&nbsp;–&#8288;&nbsp;40.1** | ng/dL<br><sub>SI: nmol/L</sub> | Women, 51+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [98](#ref-98) |

#### Adrenal & growth

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Aldosterone**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/aldosterone.yaml)<br><sub>Aldosterone</sub><br><sub>[1763-2](https://loinc.org/1763-2/)</sub> | **7&nbsp;–&#8288;&nbsp;15.3** | ng/dL | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| [**Cortisol**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/cortisol.yaml)<br><sub>Cortisol</sub><br><sub>[2143-6](https://loinc.org/2143-6/)</sub> | **12&nbsp;–&#8288;&nbsp;20** | µg/dL<br><sub>SI: nmol/L</sub> | All adults | 🔵&nbsp;Functional | [100](#ref-100) |
| [**DHEA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/dhea.yaml)<br><sub>Dehydroepiandrosterone</sub><br><sub>[2193-1](https://loinc.org/2193-1/)</sub> | **≤&nbsp;13** | ng/mL | All, 19–30&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [101](#ref-101) |
|  | **≤&nbsp;10** | ng/mL | All, 31–40&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [101](#ref-101) |
|  | **≤&nbsp;8** | ng/mL | All, 41–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [101](#ref-101) |
|  | **≤&nbsp;6** | ng/mL | All, 51–60&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [101](#ref-101) |
|  | **≤&nbsp;5** | ng/mL | All, 61+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [101](#ref-101) |
| [**DHEA-S**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/dhea-s.yaml)<br><sub>DHEA sulfate</sub><br><sub>[2191-5](https://loinc.org/2191-5/)</sub> | **300&nbsp;–&#8288;&nbsp;450** | µg/dL<br><sub>SI: µmol/L</sub> | Men | 🔵&nbsp;Functional | [102](#ref-102) |
|  | **150&nbsp;–&#8288;&nbsp;300** | µg/dL<br><sub>SI: µmol/L</sub> | Women | 🔵&nbsp;Functional | [102](#ref-102) |
| [**IGF-1**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/igf-1.yaml)<br><sub>Insulin-like growth factor 1</sub><br><sub>[2484-4](https://loinc.org/2484-4/)</sub> | **120&nbsp;–&#8288;&nbsp;200** | ng/mL | All adults | 🔵&nbsp;Functional | [103](#ref-103) |
| [**IGFBP-3**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/igfbp-3.yaml)<br><sub>Insulin-like growth factor-binding protein 3</sub><br><sub>[2483-6](https://loinc.org/2483-6/)</sub> | **5&nbsp;–&#8288;&nbsp;7.8** | mg/L | All, 18–25&nbsp;y | 🔵&nbsp;Functional | [104](#ref-104) |
|  | **4.5&nbsp;–&#8288;&nbsp;7.5** | mg/L | All, 26–35&nbsp;y | 🔵&nbsp;Functional | [104](#ref-104) |
|  | **4&nbsp;–&#8288;&nbsp;7** | mg/L | All, 36–50&nbsp;y | 🔵&nbsp;Functional | [104](#ref-104) |
|  | **3.5&nbsp;–&#8288;&nbsp;5.9** | mg/L | All, 51–65&nbsp;y | 🔵&nbsp;Functional | [104](#ref-104) |
| [**LNSC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/salivary-cortisol-late-night.yaml)<br><sub>Salivary cortisol (late night)</sub><br><sub>[58642-0](https://loinc.org/58642-0/)</sub> | **≤&nbsp;0.1** | µg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [105](#ref-105) |
| [**Saliva cortisol AM**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/adrenal-growth/salivary-cortisol-morning.yaml)<br><sub>Salivary cortisol (morning)</sub><br><sub>[58674-3](https://loinc.org/58674-3/)</sub> | **0.1&nbsp;–&#8288;&nbsp;0.75** | µg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [105](#ref-105) |

#### Vitamins, methylation & antioxidants

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**25(OH)D**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/vitamin-d.yaml)<br><sub>25-hydroxyvitamin D</sub><br><sub>[62292-8](https://loinc.org/62292-8/)</sub> | **30&nbsp;–&#8288;&nbsp;50** | ng/mL | All adults | 🟢&nbsp;Longevity | [106](#ref-106) |
| [**B1**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/vitamin-b1.yaml)<br><sub>Vitamin B1</sub><br><sub>[2998-3](https://loinc.org/2998-3/)</sub> | **4&nbsp;–&#8288;&nbsp;7** | µg/dL | All adults | 🔵&nbsp;Functional | [107](#ref-107) |
| [**B12**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/vitamin-b12.yaml)<br><sub>Vitamin B12</sub><br><sub>[2132-9](https://loinc.org/2132-9/)</sub> | **407&nbsp;–&#8288;&nbsp;949** | pg/mL<br><sub>SI: pmol/L</sub> | All adults | 🟢&nbsp;Longevity | [108](#ref-108) |
| [**B6**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/vitamin-b6.yaml)<br><sub>Vitamin B6</sub><br><sub>[30552-4](https://loinc.org/30552-4/)</sub> | **5&nbsp;–&#8288;&nbsp;50** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [109](#ref-109) |
| [**CoQ10**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/coq10.yaml)<br><sub>Coenzyme Q10</sub><br><sub>[27923-2](https://loinc.org/27923-2/)</sub> | **≥&nbsp;1.5** | µg/mL | All adults | 🔵&nbsp;Functional | [110](#ref-110) |
| [**Folate**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/folate.yaml)<br><sub>Serum folate</sub><br><sub>[2284-8](https://loinc.org/2284-8/)</sub> | **≥&nbsp;10** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | 🔵&nbsp;Functional | [111](#ref-111) |
| [**Hcy**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/homocysteine.yaml)<br><sub>Homocysteine</sub><br><sub>[13965-9](https://loinc.org/13965-9/)</sub> | **≤&nbsp;10** | µmol/L | All adults | 🟢&nbsp;Longevity | [112](#ref-112) |
| [**HoloTC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/holotranscobalamin.yaml)<br><sub>Holotranscobalamin (active vitamin B12)</sub><br><sub>[72160-5](https://loinc.org/72160-5/)</sub> | **≥&nbsp;70** | pmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [113](#ref-113) |
| [**K2**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/vitamin-k2.yaml)<br><sub>Vitamin K2 (MK-7)</sub> | **≥&nbsp;1** | ng/mL | All adults | 🔵&nbsp;Functional | [114](#ref-114) |
| [**MMA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/methylmalonic-acid.yaml)<br><sub>Methylmalonic acid</sub><br><sub>[13964-2](https://loinc.org/13964-2/)</sub> | **≤&nbsp;0.2** | µmol/L | All adults | 🔵&nbsp;Functional | [115](#ref-115) |
| [**RBC folate**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/rbc-folate.yaml)<br><sub>Red blood cell folate</sub><br><sub>[2283-0](https://loinc.org/2283-0/)</sub> | **≥&nbsp;400** | ng/mL<br><sub>SI: nmol/L</sub> | All adults | 🟢&nbsp;Longevity | [116](#ref-116) |
| [**Vit A**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vitamins/vitamin-a.yaml)<br><sub>Vitamin A (retinol)</sub><br><sub>[2923-1](https://loinc.org/2923-1/)</sub> | **30&nbsp;–&#8288;&nbsp;120** | µg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [117](#ref-117) |

#### Minerals & electrolytes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Ca**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/calcium.yaml)<br><sub>Calcium</sub><br><sub>[17861-6](https://loinc.org/17861-6/)</sub> | **9.2&nbsp;–&#8288;&nbsp;9.9** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🔵&nbsp;Functional | [118](#ref-118) |
| [**Ceruloplasmin**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/ceruloplasmin.yaml)<br><sub>Ceruloplasmin</sub><br><sub>[2064-4](https://loinc.org/2064-4/)</sub> | **20&nbsp;–&#8288;&nbsp;30** | mg/dL | All adults | 🔵&nbsp;Functional | [119](#ref-119) |
| [**Cl**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/chloride.yaml)<br><sub>Chloride</sub><br><sub>[2075-0](https://loinc.org/2075-0/)</sub> | **98&nbsp;–&#8288;&nbsp;107** | mmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [70](#ref-70) |
| [**CO2**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/carbon-dioxide.yaml)<br><sub>Carbon dioxide (bicarbonate)</sub><br><sub>[2028-9](https://loinc.org/2028-9/)</sub> | **23&nbsp;–&#8288;&nbsp;30** | mmol/L | All adults | 🔵&nbsp;Functional | [120](#ref-120) |
| [**Cu**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/copper.yaml)<br><sub>Copper</sub><br><sub>[5631-7](https://loinc.org/5631-7/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL | All adults | 🔵&nbsp;Functional | [121](#ref-121) |
| [**I**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/iodine.yaml)<br><sub>Iodine</sub><br><sub>[2495-0](https://loinc.org/2495-0/)</sub> | **100&nbsp;–&#8288;&nbsp;199** | µg/L | All adults | 🔵&nbsp;Functional | [122](#ref-122) |
| [**K**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/potassium.yaml)<br><sub>Potassium</sub><br><sub>[2823-3](https://loinc.org/2823-3/)</sub> | **4&nbsp;–&#8288;&nbsp;4.5** | mmol/L | All adults | 🟢&nbsp;Longevity | [123](#ref-123) |
| [**Mg**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/magnesium.yaml)<br><sub>Magnesium</sub><br><sub>[19123-9](https://loinc.org/19123-9/)</sub> | **2.07&nbsp;–&#8288;&nbsp;2.3** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [124](#ref-124) |
| [**Na**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/sodium.yaml)<br><sub>Sodium</sub><br><sub>[2951-2](https://loinc.org/2951-2/)</sub> | **138&nbsp;–&#8288;&nbsp;142** | mmol/L | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| [**P**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/phosphorus.yaml)<br><sub>Phosphorus</sub><br><sub>[2777-1](https://loinc.org/2777-1/)</sub> | **3.13&nbsp;–&#8288;&nbsp;3.87** | mg/dL<br><sub>SI: mmol/L</sub> | All adults | 🟢&nbsp;Longevity | [125](#ref-125) |
| [**PTH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/parathyroid-hormone.yaml)<br><sub>Parathyroid hormone</sub><br><sub>[2731-8](https://loinc.org/2731-8/)</sub> | **27.9&nbsp;–&#8288;&nbsp;47** | pg/mL | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| [**RBC Mg**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/rbc-magnesium.yaml)<br><sub>Red blood cell magnesium</sub><br><sub>[26746-8](https://loinc.org/26746-8/)</sub> | **5.5&nbsp;–&#8288;&nbsp;6.4** | mg/dL | All adults | 🔵&nbsp;Functional | [126](#ref-126) |
| [**Se**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/selenium.yaml)<br><sub>Selenium</sub><br><sub>[5724-0](https://loinc.org/5724-0/)</sub> | **11.8&nbsp;–&#8288;&nbsp;15** | µg/dL | All adults | 🔵&nbsp;Functional | [127](#ref-127) |
| [**Zn**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/minerals/zinc.yaml)<br><sub>Zinc</sub><br><sub>[5763-8](https://loinc.org/5763-8/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [128](#ref-128) |

#### Iron status

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Fe**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/iron/serum-iron.yaml)<br><sub>Serum iron</sub><br><sub>[2498-4](https://loinc.org/2498-4/)</sub> | **70&nbsp;–&#8288;&nbsp;130** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | 🔵&nbsp;Functional | [129](#ref-129) |
| [**Ferritin**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/iron/ferritin.yaml)<br><sub>Ferritin</sub><br><sub>[2276-4](https://loinc.org/2276-4/)</sub> | **70&nbsp;–&#8288;&nbsp;150** | ng/mL<br><sub>SI: µg/L</sub> | Men | 🔵&nbsp;Functional | [130](#ref-130) |
|  | **50&nbsp;–&#8288;&nbsp;100** | ng/mL<br><sub>SI: µg/L</sub> | Women | 🔵&nbsp;Functional | [130](#ref-130) |
| [**Tf**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/iron/transferrin.yaml)<br><sub>Transferrin</sub><br><sub>[3034-6](https://loinc.org/3034-6/)</sub> | **200&nbsp;–&#8288;&nbsp;360** | mg/dL<br><sub>SI: g/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [131](#ref-131) |
| [**TIBC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/iron/tibc.yaml)<br><sub>Total iron-binding capacity</sub><br><sub>[2500-7](https://loinc.org/2500-7/)</sub> | **250&nbsp;–&#8288;&nbsp;370** | µg/dL<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [132](#ref-132) |

#### Omega fatty acids

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**AA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/arachidonic-acid.yaml)<br><sub>Arachidonic acid (RBC)</sub><br><sub>[90916-8](https://loinc.org/90916-8/)</sub> | **5&nbsp;–&#8288;&nbsp;14.8** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**ALA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/ala.yaml)<br><sub>Alpha-linolenic acid (RBC)</sub><br><sub>[75113-1](https://loinc.org/75113-1/)</sub> | **0.1&nbsp;–&#8288;&nbsp;1.9** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**DGLA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/dgla.yaml)<br><sub>Dihomo-gamma-linolenic acid (RBC)</sub><br><sub>[79704-3](https://loinc.org/79704-3/)</sub> | **0.5&nbsp;–&#8288;&nbsp;2.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**DHA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/dha.yaml)<br><sub>Docosahexaenoic acid (RBC)</sub><br><sub>[90914-3](https://loinc.org/90914-3/)</sub> | **1&nbsp;–&#8288;&nbsp;6.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**DPA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/dpa.yaml)<br><sub>Docosapentaenoic acid (RBC)</sub><br><sub>[78347-2](https://loinc.org/78347-2/)</sub> | **0.53&nbsp;–&#8288;&nbsp;2.81** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**EPA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/epa.yaml)<br><sub>Eicosapentaenoic acid (RBC)</sub><br><sub>[90912-7](https://loinc.org/90912-7/)</sub> | **0.14&nbsp;–&#8288;&nbsp;6.92** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**GLA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/gla.yaml)<br><sub>Gamma-linolenic acid (RBC)</sub><br><sub>[75119-8](https://loinc.org/75119-8/)</sub> | **0.05&nbsp;–&#8288;&nbsp;0.72** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**LA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/linoleic-acid.yaml)<br><sub>Linoleic acid (RBC)</sub><br><sub>[90917-6](https://loinc.org/90917-6/)</sub> | **14&nbsp;–&#8288;&nbsp;31.3** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**n-6:n-3**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/omega-6-3-ratio.yaml)<br><sub>Omega-6 to omega-3 ratio</sub><br><sub>[90910-1](https://loinc.org/90910-1/)</sub> | **≤&nbsp;4** | ratio | All adults | 🟢&nbsp;Longevity | [134](#ref-134) |
| [**O3I**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/omega-3-index.yaml)<br><sub>Omega-3 Index</sub><br><sub>[90911-9](https://loinc.org/90911-9/)</sub> | **8&nbsp;–&#8288;&nbsp;12** | % | All adults | 🟢&nbsp;Longevity | [135](#ref-135) |
| [**Oleic**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/oleic-acid.yaml)<br><sub>Oleic acid (RBC)</sub><br><sub>[75102-4](https://loinc.org/75102-4/)</sub> | **14.2&nbsp;–&#8288;&nbsp;29.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |
| [**Palmitic**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fatty-acids/palmitic-acid.yaml)<br><sub>Palmitic acid (RBC)</sub><br><sub>[75115-6](https://loinc.org/75115-6/)</sub> | **17.5&nbsp;–&#8288;&nbsp;27.1** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [133](#ref-133) |

#### Complete blood count

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BASO**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/basophils.yaml)<br><sub>Basophils</sub><br><sub>[704-7](https://loinc.org/704-7/)</sub> | **0.01&nbsp;–&#8288;&nbsp;0.08** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**EOS**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/eosinophils.yaml)<br><sub>Eosinophils</sub><br><sub>[711-2](https://loinc.org/711-2/)</sub> | **0.03&nbsp;–&#8288;&nbsp;0.48** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**Hb**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/hemoglobin.yaml)<br><sub>Hemoglobin</sub><br><sub>[718-7](https://loinc.org/718-7/)</sub> | **13.2&nbsp;–&#8288;&nbsp;16.6** | g/dL | Men, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **≥&nbsp;14** | g/dL | Men, 65+&nbsp;y | 🟢&nbsp;Longevity | [137](#ref-137) |
|  | **11.6&nbsp;–&#8288;&nbsp;15** | g/dL | Women, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **12&nbsp;–&#8288;&nbsp;14.9** | g/dL | Women, 65+&nbsp;y | 🟢&nbsp;Longevity | [137](#ref-137) |
| [**Hct**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/hematocrit.yaml)<br><sub>Hematocrit</sub><br><sub>[4544-3](https://loinc.org/4544-3/)</sub> | **38.3&nbsp;–&#8288;&nbsp;48.6** | % | Men | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **35.5&nbsp;–&#8288;&nbsp;44.9** | % | Women | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**LYMPH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/lymphocytes.yaml)<br><sub>Lymphocytes</sub><br><sub>[731-0](https://loinc.org/731-0/)</sub> | **0.95&nbsp;–&#8288;&nbsp;3.07** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**MCH**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/mch.yaml)<br><sub>Mean corpuscular hemoglobin</sub><br><sub>[785-6](https://loinc.org/785-6/)</sub> | **27&nbsp;–&#8288;&nbsp;32** | pg | All adults | ⚪&nbsp;Lab&nbsp;reference | [138](#ref-138) |
| [**MCHC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/mchc.yaml)<br><sub>Mean corpuscular hemoglobin concentration</sub><br><sub>[786-4](https://loinc.org/786-4/)</sub> | **32&nbsp;–&#8288;&nbsp;36** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [138](#ref-138) |
| [**MCV**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/mcv.yaml)<br><sub>Mean corpuscular volume</sub><br><sub>[787-2](https://loinc.org/787-2/)</sub> | **78.2&nbsp;–&#8288;&nbsp;97.9** | fL | All adults | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**MONO**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/monocytes.yaml)<br><sub>Monocytes</sub><br><sub>[742-7](https://loinc.org/742-7/)</sub> | **0.26&nbsp;–&#8288;&nbsp;0.81** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**MPV**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/mpv.yaml)<br><sub>Mean platelet volume</sub><br><sub>[32623-1](https://loinc.org/32623-1/)</sub> | **7.67&nbsp;–&#8288;&nbsp;8.1** | fL | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| [**NEUT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/neutrophils.yaml)<br><sub>Neutrophils</sub><br><sub>[751-8](https://loinc.org/751-8/)</sub> | **1.56&nbsp;–&#8288;&nbsp;6.45** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**PLT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/platelets.yaml)<br><sub>Platelets</sub><br><sub>[777-3](https://loinc.org/777-3/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | 10^3/µL | All adults | 🔵&nbsp;Functional | [99](#ref-99) |
| [**RBC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/red-blood-cells.yaml)<br><sub>Red blood cells</sub><br><sub>[789-8](https://loinc.org/789-8/)</sub> | **4.35&nbsp;–&#8288;&nbsp;5.65** | 10^6/µL | Men | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
|  | **3.92&nbsp;–&#8288;&nbsp;5.13** | 10^6/µL | Women | ⚪&nbsp;Lab&nbsp;reference | [136](#ref-136) |
| [**RDW**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/rdw.yaml)<br><sub>Red cell distribution width</sub><br><sub>[788-0](https://loinc.org/788-0/)</sub> | **≤&nbsp;13.6** | % | All adults | 🟢&nbsp;Longevity | [139](#ref-139) |
| [**WBC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/blood-count/white-blood-cells.yaml)<br><sub>White blood cells</sub><br><sub>[6690-2](https://loinc.org/6690-2/)</sub> | **3.5&nbsp;–&#8288;&nbsp;6** | 10^3/µL | All adults | 🟢&nbsp;Longevity | [140](#ref-140) |

#### Prostate

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**%fPSA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/prostate/psa-free-ratio.yaml)<br><sub>Free-to-total PSA ratio</sub><br><sub>[12841-3](https://loinc.org/12841-3/)</sub> | **≥&nbsp;25** | % | Men | 🟢&nbsp;Longevity | [141](#ref-141) |
| [**fPSA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/prostate/psa-free.yaml)<br><sub>Free PSA</sub><br><sub>[10886-0](https://loinc.org/10886-0/)</sub> | **≤&nbsp;0.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [142](#ref-142) |
|  | **≤&nbsp;0.7** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [142](#ref-142) |
|  | **≤&nbsp;1** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [142](#ref-142) |
|  | **≤&nbsp;1.2** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [142](#ref-142) |
| [**PSA**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/prostate/psa-total.yaml)<br><sub>Total prostate-specific antigen</sub><br><sub>[2857-1](https://loinc.org/2857-1/)</sub> | **≤&nbsp;2.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [143](#ref-143) |
|  | **≤&nbsp;3.5** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [143](#ref-143) |
|  | **≤&nbsp;4.5** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [143](#ref-143) |
|  | **≤&nbsp;6.5** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [143](#ref-143) |

#### Tumor markers

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**CA-125**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/tumor-markers/ca-125.yaml)<br><sub>Cancer antigen 125</sub><br><sub>[10334-1](https://loinc.org/10334-1/)</sub> | **≤&nbsp;35** | U/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [144](#ref-144) |

#### Toxic metals

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Al**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/toxic-metals/aluminum.yaml)<br><sub>Aluminum (serum)</sub><br><sub>[5574-9](https://loinc.org/5574-9/)</sub> | **≤&nbsp;15** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [145](#ref-145) |
| [**As**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/toxic-metals/arsenic.yaml)<br><sub>Arsenic (whole blood)</sub><br><sub>[5583-0](https://loinc.org/5583-0/)</sub> | **≤&nbsp;13** | µg/L<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [146](#ref-146) |
| [**Hg**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/toxic-metals/mercury.yaml)<br><sub>Mercury (whole blood)</sub><br><sub>[5685-3](https://loinc.org/5685-3/)</sub> | **≤&nbsp;10** | µg/L<br><sub>SI: µmol/L</sub> | All adults | ⚪&nbsp;Lab&nbsp;reference | [146](#ref-146) |
| [**Ni**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/toxic-metals/nickel.yaml)<br><sub>Nickel (blood)</sub><br><sub>[5702-6](https://loinc.org/5702-6/)</sub> | **≤&nbsp;2** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [147](#ref-147) |
| [**Pb**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/toxic-metals/lead.yaml)<br><sub>Lead (whole blood)</sub><br><sub>[77307-7](https://loinc.org/77307-7/)</sub> | **≤&nbsp;35** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [148](#ref-148) |

### Longevity metrics

Non-blood measures, not diagnostic laboratory tests.

#### Body composition

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BF%**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/body-composition/body-fat-percentage.yaml)<br><sub>Body fat percentage (DXA)</sub><br><sub>[41982-0](https://loinc.org/41982-0/)</sub> | **8&nbsp;–&#8288;&nbsp;19.9** | % | Men, 20–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [42](#ref-42) |
|  | **21&nbsp;–&#8288;&nbsp;32.9** | % | Women, 20–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [42](#ref-42) |
|  | **11&nbsp;–&#8288;&nbsp;22** | % | Men, 40–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [43](#ref-43) |
|  | **23&nbsp;–&#8288;&nbsp;34** | % | Women, 40–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [43](#ref-43) |
| [**BMI**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/body-composition/bmi.yaml)<br><sub>Body mass index</sub><br><sub>[39156-5](https://loinc.org/39156-5/)</sub> | **18.5&nbsp;–&#8288;&nbsp;24.9** | kg/m² | All, 18+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [44](#ref-44) |
| [**VAT**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/body-composition/visceral-adipose-tissue.yaml)<br><sub>Visceral adipose tissue area</sub><br><sub>[73707-2](https://loinc.org/73707-2/)</sub> | **≤&nbsp;100** | cm² | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [45](#ref-45) |
| [**WC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/body-composition/waist-circumference.yaml)<br><sub>Waist circumference</sub><br><sub>[8280-0](https://loinc.org/8280-0/)</sub> | **≤&nbsp;94** | cm | Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [46](#ref-46) |
|  | **≤&nbsp;80** | cm | Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [46](#ref-46) |
|  | **≤&nbsp;90** | cm | South Asian ancestry · Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [47](#ref-47) |
|  | **≤&nbsp;80** | cm | South Asian ancestry · Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [47](#ref-47) |
|  | **≤&nbsp;90** | cm | East Asian ancestry · Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [47](#ref-47) |
|  | **≤&nbsp;80** | cm | East Asian ancestry · Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [47](#ref-47) |
| [**WHR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/body-composition/waist-to-hip-ratio.yaml)<br><sub>Waist-to-hip ratio</sub> | **≤&nbsp;0.9** | ratio | Men, 18+&nbsp;y | 🟢&nbsp;Longevity | [46](#ref-46) |
|  | **≤&nbsp;0.85** | ratio | Women, 18+&nbsp;y | 🟢&nbsp;Longevity | [46](#ref-46) |
| [**WHtR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/body-composition/waist-to-height-ratio.yaml)<br><sub>Waist-to-height ratio</sub> | **0.4&nbsp;–&#8288;&nbsp;0.49** | ratio | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [48](#ref-48) |

#### Bone health

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BMD T-score**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/bone/bone-mineral-density.yaml)<br><sub>Bone mineral density (T-score)</sub> | **≥&nbsp;-1** | SD | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [49](#ref-49) |

#### Vital signs

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**DBP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vital-signs/diastolic-blood-pressure.yaml)<br><sub>Diastolic blood pressure</sub><br><sub>[8462-4](https://loinc.org/8462-4/)</sub> | **≤&nbsp;80** | mmHg | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [50](#ref-50) |
| [**RHR**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vital-signs/resting-heart-rate.yaml)<br><sub>Resting heart rate</sub><br><sub>[40443-4](https://loinc.org/40443-4/)</sub> | **≤&nbsp;60** | bpm | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [51](#ref-51) |
| [**SBP**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vital-signs/systolic-blood-pressure.yaml)<br><sub>Systolic blood pressure</sub><br><sub>[8480-6](https://loinc.org/8480-6/)</sub> | **≤&nbsp;120** | mmHg | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [50](#ref-50) |

#### Vascular & cardiac imaging

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**CAC**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vascular/coronary-artery-calcium.yaml)<br><sub>Coronary artery calcium score</sub> | **≤&nbsp;0** | Agatston units | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [52](#ref-52) |
| [**cfPWV**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/vascular/pulse-wave-velocity.yaml)<br><sub>Pulse wave velocity (carotid-femoral)</sub><br><sub>[77196-4](https://loinc.org/77196-4/)</sub> | **≤&nbsp;10** | m/s | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [53](#ref-53) |

#### Physical function

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Grip**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fitness/grip-strength.yaml)<br><sub>Handgrip strength</sub><br><sub>[52508-9](https://loinc.org/52508-9/)</sub> | **≥&nbsp;60.1** | kg | Men, 20–24&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;60.7** | kg | Men, 25–29&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;61.5** | kg | Men, 30–34&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;61.8** | kg | Men, 35–39&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;61.5** | kg | Men, 40–44&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;60.7** | kg | Men, 45–49&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;59.4** | kg | Men, 50–54&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;57.7** | kg | Men, 55–59&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;55.6** | kg | Men, 60–64&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;53.2** | kg | Men, 65–69&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;50.6** | kg | Men, 70–74&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;47.7** | kg | Men, 75–79&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;44.7** | kg | Men, 80–84&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;41.5** | kg | Men, 85–89&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;38.1** | kg | Men, 90–94&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;34.6** | kg | Men, 95–99&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;30.9** | kg | Men, 100+&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;36.6** | kg | Women, 20–24&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;37.4** | kg | Women, 25–29&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;38** | kg | Women, 30–34&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;38.4** | kg | Women, 35–39&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;38.3** | kg | Women, 40–44&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;37.9** | kg | Women, 45–49&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;37.1** | kg | Women, 50–54&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;36.1** | kg | Women, 55–59&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;34.9** | kg | Women, 60–64&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;33.4** | kg | Women, 65–69&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;31.8** | kg | Women, 70–74&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;29.9** | kg | Women, 75–79&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;28** | kg | Women, 80–84&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;25.9** | kg | Women, 85–89&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;23.6** | kg | Women, 90–94&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;21.2** | kg | Women, 95–99&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
|  | **≥&nbsp;18.7** | kg | Women, 100+&nbsp;y | 🟢&nbsp;Longevity | [54](#ref-54) |
| [**VO2max**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/fitness/vo2max.yaml)<br><sub>VO2max</sub><br><sub>[94122-9](https://loinc.org/94122-9/)</sub> | **≥&nbsp;52.5** | mL/kg/min | Women, 18–19&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;50.05** | mL/kg/min | Women, 20–29&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;47.95** | mL/kg/min | Women, 30–39&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;46.55** | mL/kg/min | Women, 40–49&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;45.5** | mL/kg/min | Women, 50–59&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;38.85** | mL/kg/min | Women, 60–69&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;35** | mL/kg/min | Women, 70–79&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;29.4** | mL/kg/min | Women, 80+&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;57.05** | mL/kg/min | Men, 18–19&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;54.95** | mL/kg/min | Men, 20–29&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;52.5** | mL/kg/min | Men, 30–39&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;51.45** | mL/kg/min | Men, 40–49&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;49** | mL/kg/min | Men, 50–59&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;45.5** | mL/kg/min | Men, 60–69&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;40.25** | mL/kg/min | Men, 70–79&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |
|  | **≥&nbsp;35** | mL/kg/min | Men, 80+&nbsp;y | 🟢&nbsp;Longevity | [55](#ref-55) |

#### Sleep

| Metric | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**SE**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sleep/sleep-efficiency.yaml)<br><sub>Sleep efficiency</sub> | **≥&nbsp;85** | % | All, 18+&nbsp;y | 🔵&nbsp;Functional | [56](#ref-56) |
| [**SRI**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sleep/sleep-regularity-index.yaml)<br><sub>Sleep regularity index</sub> | **≥&nbsp;87.32** | score (0-100) | All, 40–69&nbsp;y | 🟢&nbsp;Longevity | [57](#ref-57) |
| [**TST**](https://github.com/Biokub/longevity-ranges/blob/main/data/biomarkers/sleep/sleep-duration.yaml)<br><sub>Total sleep time</sub><br><sub>[93832-4](https://loinc.org/93832-4/)</sub> | **≥&nbsp;7** | h | All, 18–60&nbsp;y | 🟢&nbsp;Longevity | [58](#ref-58) |
<!-- generated:tables:end -->

<!-- generated:calculations:start -->
### Derived calculations

| Calculation | Formula | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-- | :-: | :-- | :-- | :-- | :-: |
| [**ApoB/ApoA1**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/lipids/apob-apoa1-ratio.yaml)<br><sub>ApoB/ApoA1 ratio</sub> | `apob / apoa1`<br><sub>apob ← `apob` (mg/dL), apoa1 ← `apoa1` (mg/dL) · [149](#ref-149)</sub> | **≤&nbsp;0.7** | ratio | All adults | 🔵&nbsp;Functional | [150](#ref-150) |
| [**non-HDL-C**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/lipids/non-hdl-cholesterol.yaml)<br><sub>Non-HDL cholesterol</sub><br><sub>[43396-1](https://loinc.org/43396-1/)</sub> | `tc - hdl`<br><sub>tc ← `total-cholesterol` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [151](#ref-151)</sub> | **70&nbsp;–&#8288;&nbsp;99** | mg/dL | All adults | 🔵&nbsp;Functional | [152](#ref-152) |
| [**Remnant-C**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/lipids/remnant-cholesterol.yaml)<br><sub>Remnant cholesterol</sub> | `tc - ldl - hdl`<br><sub>tc ← `total-cholesterol` (mg/dL), ldl ← `ldl-cholesterol` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [153](#ref-153)</sub> | **≤&nbsp;30** | mg/dL | All adults | 🟢&nbsp;Longevity | [154](#ref-154) |
| [**HOMA-IR**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/metabolic/homa-ir.yaml)<br><sub>Insulin resistance index</sub><br><sub>[47214-2](https://loinc.org/47214-2/)</sub> | `(glucose * insulin) / 405`<br><sub>glucose ← `fasting-glucose` (mg/dL), insulin ← `fasting-insulin` (µIU/mL) · [155](#ref-155)</sub> | **≤&nbsp;1** | ratio | All adults | 🔵&nbsp;Functional | [156](#ref-156) |
| [**QUICKI**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/metabolic/quicki.yaml)<br><sub>Quantitative insulin sensitivity check index</sub> | `1 / (log10(glucose) + log10(insulin))`<br><sub>glucose ← `fasting-glucose` (mg/dL), insulin ← `fasting-insulin` (µIU/mL) · [157](#ref-157)</sub> | **0.35&nbsp;–&#8288;&nbsp;0.45** | ratio | All adults | 🔵&nbsp;Functional | [158](#ref-158) |
| [**TG/HDL**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/metabolic/triglyceride-hdl-ratio.yaml)<br><sub>Triglyceride/HDL cholesterol ratio</sub> | `tg / hdl`<br><sub>tg ← `triglycerides` (mg/dL), hdl ← `hdl-cholesterol` (mg/dL) · [159](#ref-159)</sub> | **≤&nbsp;2** | ratio | All adults | 🔵&nbsp;Functional | [160](#ref-160) |
| [**TyG**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/metabolic/tyg.yaml)<br><sub>Triglyceride-glucose index</sub> | `log10(tg * glucose / 2) * 2.302585093`<br><sub>tg ← `triglycerides` (mg/dL), glucose ← `fasting-glucose` (mg/dL) · [161](#ref-161)</sub> | **≤&nbsp;8.85** | index | All adults | 🟢&nbsp;Longevity | [162](#ref-162) |
| [**TyG-BMI**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/metabolic/tyg-bmi.yaml)<br><sub>Triglyceride-glucose-body mass index</sub> | `log10(tg * glucose / 2) * 2.302585093 * bmi`<br><sub>tg ← `triglycerides` (mg/dL), glucose ← `fasting-glucose` (mg/dL), bmi ← `bmi` (kg/m²) · [163](#ref-163)</sub> | **≤&nbsp;240.5033** | index | All adults | 🟢&nbsp;Longevity | [164](#ref-164) |
| [**PhenoAge Δ**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/longevity/phenoage-advance.yaml)<br><sub>PhenoAge advance (phenotypic minus chronological age)</sub> | `ln(-0.0055305 * ln(1 - (1 - exp(-1.51714 * exp(-19.90667 - 0.03359355 * alb * 10 + 0.009506491 * creat * 88.4 + 0.1953192 * glu * 0.0555 + 0.09536762 * ln(crp / 10) - 0.01199984 * lymph / wbc * 100 + 0.02676401 * mcv + 0.3306156 * rdw + 0.001868778 * alp + 0.05542406 * wbc + 0.08035356 * age) / 0.007692696)))) / 0.090165 + 141.50225 - age`<br><sub>alb ← `albumin` (g/dL), creat ← `creatinine` (mg/dL), glu ← `fasting-glucose` (mg/dL), crp ← `hs-crp` (mg/L), lymph ← `lymphocytes` (10^3/µL), mcv ← `mcv` (fL), rdw ← `rdw` (%), alp ← `alp` (U/L), wbc ← `white-blood-cells` (10^3/µL) · [165](#ref-165)</sub> | **≤&nbsp;0** | years | All, 20+&nbsp;y | 🟢&nbsp;Longevity | [166](#ref-166) |
| [**FIB-4**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/liver/fib-4.yaml)<br><sub>Fibrosis-4 index</sub><br><sub>[98488-0](https://loinc.org/98488-0/)</sub> | `(age * ast) / (platelets * pow(alt, 0.5))`<br><sub>ast ← `ast` (U/L), alt ← `alt` (U/L), platelets ← `platelets` (10^3/µL) · [167](#ref-167)</sub> | **≤&nbsp;1.3** | index | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [168](#ref-168) |
| [**FLI**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/liver/fatty-liver-index.yaml)<br><sub>Fatty liver index</sub> | `exp(0.953 * ln(tg) + 0.139 * bmi + 0.718 * ln(ggt) + 0.053 * waist - 15.745) / (1 + exp(0.953 * ln(tg) + 0.139 * bmi + 0.718 * ln(ggt) + 0.053 * waist - 15.745)) * 100`<br><sub>tg ← `triglycerides` (mg/dL), bmi ← `bmi` (kg/m²), ggt ← `ggt` (U/L), waist ← `waist-circumference` (cm) · [169](#ref-169)</sub> | **≤&nbsp;30** | score (0–100) | All, 18+&nbsp;y | 🟢&nbsp;Longevity | [169](#ref-169) |
| [**eGFRcr-cys**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/kidney/egfr-creatinine-cystatin-c.yaml)<br><sub>Estimated GFR (creatinine-cystatin C)</sub> | `135 * pow(min(cr / (0.7 + sex * 0.2), 1), -0.219 + sex * 0.075) * pow(max(cr / (0.7 + sex * 0.2), 1), -0.544) * pow(min(cys / 0.8, 1), -0.323) * pow(max(cys / 0.8, 1), -0.778) * pow(0.9961, age) * (0.963 + sex * 0.037)`<br><sub>cr ← `creatinine` (mg/dL), cys ← `cystatin-c` (mg/L) · [170](#ref-170)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [75](#ref-75) |
| [**eGFRcys**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/kidney/egfr-cystatin-c.yaml)<br><sub>Estimated GFR (cystatin C)</sub> | `133 * pow(min(cys / 0.8, 1), -0.499) * pow(max(cys / 0.8, 1), -1.328) * pow(0.996, age) * (0.932 + sex * 0.068)`<br><sub>cys ← `cystatin-c` (mg/L) · [171](#ref-171)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [75](#ref-75) |
| [**FT3/FT4**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/thyroid/free-t3-free-t4-ratio.yaml)<br><sub>Free T3 to free T4 ratio</sub> | `ft3 / ft4`<br><sub>ft3 ← `free-t3` (pg/mL), ft4 ← `free-t4` (ng/dL) · [172](#ref-172)</sub> | **≥&nbsp;2** | ratio | All adults | 🔵&nbsp;Functional | [173](#ref-173) |
| [**FT3/rT3**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/thyroid/free-t3-reverse-t3-ratio.yaml)<br><sub>Free T3 to reverse T3 ratio</sub> | `(ft3 * 100) / rt3`<br><sub>ft3 ← `free-t3` (pg/mL), rt3 ← `reverse-t3` (ng/dL) · [174](#ref-174)</sub> | **≥&nbsp;20** | ratio | All adults | 🔵&nbsp;Functional | [175](#ref-175) |
| [**TSAT**](https://github.com/Biokub/longevity-ranges/blob/main/data/calculations/iron/transferrin-saturation.yaml)<br><sub>Transferrin saturation</sub><br><sub>[2502-3](https://loinc.org/2502-3/)</sub> | `(iron / tibc) * 100`<br><sub>iron ← `serum-iron` (µg/dL), tibc ← `tibc` (µg/dL) · [176](#ref-176)</sub> | **25&nbsp;–&#8288;&nbsp;40** | % | All adults | 🔵&nbsp;Functional | [177](#ref-177) |
<!-- generated:calculations:end -->

## Use the data

The data is published as JSON, CSV, an experimental FHIR R4 export and a self-contained explorer, regenerated from the YAML sources on every change:

| Format | URL |
| :-- | :-- |
| JSON | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.json` |
| JSON (CDN) | `https://cdn.jsdelivr.net/gh/Biokub/longevity-ranges@main/dist/longevity-ranges.json` |
| CSV (biomarkers) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.csv` |
| CSV (calculations) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges-calculations.csv` |
| FHIR R4 (experimental) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.fhir.json` |
| Explorer + personal panel (GitHub Pages) | https://explorer.biokub.com/ |
| Explorer + personal panel (self-contained HTML) | `https://cdn.jsdelivr.net/gh/Biokub/longevity-ranges@main/dist/explorer.html` |

The JSON carries `biomarkers`, derived `calculations`, and the declared `populations`. The FHIR export is a lossy convenience mapping (`ObservationDefinition.qualifiedInterval`): `optimal` is not a laboratory reference interval, open bounds and the sex/ancestry override rules are not native FHIR concepts, and sources sit in custom extensions.

Pin a release tag instead of `main` (for example `@v1.1.0`) if you need stable values.

The same files are published on npm as [`longevity-ranges`](https://www.npmjs.com/package/longevity-ranges):

```bash
npm install longevity-ranges
```

```js
import data from "longevity-ranges/json" with { type: "json" };
const { biomarkers } = data;
// or: const { biomarkers } = require("longevity-ranges");
// other files: "longevity-ranges/csv", "longevity-ranges/calculations.csv", "longevity-ranges/fhir.json",
// "longevity-ranges/calculations", "longevity-ranges/explorer.html"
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

### Explorer and personal lab panel

[`dist/explorer.html`](dist/explorer.html) is a single self-contained page generated from the dataset. Open it on [explorer.biokub.com](https://explorer.biokub.com/), locally, or from the CDN link above; it needs no backend and makes no network requests. It provides:

- full-text search and filters over biomarker, metric and calculation entries (name in English and French, abbreviation, id, code, LOINC, category, kind and basis);
- sex, age and ancestry profile controls that highlight the matching sex/age/ancestry range and show every optimal range with its basis, applies-to, source citation, verbatim quote, links and accessed date;
- a private lab panel that stores measured values in the browser's `localStorage`, compares each value with the matching optimal range (below, within or above), shows the distance to the optimal bounds, groups entries by status priority or category, and produces a printable report with the target and source quote for each value. Derived calculations are computed from the values already in the panel and the profile's age and sex, using the same generated functions as `dist/calculations.js`; a value typed by hand overrides the computed one. Share links encode the panel in the URL fragment so no data leaves the browser.

Because the dataset has no population standard deviation or risk model, the panel reports range distances only; it does not compute z-scores or modeled hazard ratios.

### Calculation formulas as code

`npm install longevity-ranges` also exposes every derived calculation as a runtime-evaluable function with TypeScript types:

```js
import { homaIr, egfrCreatinineCystatinC } from "longevity-ranges/calculations";

homaIr({ glucose: 90, insulin: 10 }); // 2.222...
egfrCreatinineCystatinC({ cr: 1, cys: 1, age: 50, sex: "male" }); // 88.14...
```

Inputs use the variable names and units listed in the dataset (`inputs[].as` and `inputs[].unit`). Demographic formulas accept `age` in years and `sex` as `"male"`/`"female"` or `1`/`0`. The generated module uses the same parser and semantics as the dataset validator (`+ - * / **`, parentheses, `min`, `max`, `pow`, `abs`, `log10`).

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
- **Basis mix:** 110 ranges 🟢 longevity, 76 🔵 functional, 111 ⚪ lab reference. Moving lab-reference rows to outcome-based targets is the main open work.
- **Source links:** all 297 ranges link to at least one source. Some publishers block automated link checkers, so a link that fails in a script may still open in a browser.
- **LOINC:** 153 of 155 biomarkers and 11 of 17 longevity metrics carry a LOINC code. Missing: `klotho`, `waist-to-hip-ratio`, `waist-to-height-ratio`, `bone-mineral-density`, `coronary-artery-calcium`, `sleep-efficiency`, `sleep-regularity-index`, `vitamin-k2`.
- **Units:** 37 of 155 biomarkers include a sourced SI conversion; the rest are reported in conventional US units only.
- **Calculations:** 16 derived calculations with a sourced formula.
- **Ancestry:** 4 ancestry-specific ranges among 4 declared populations (see data/populations.yaml).
<!-- generated:gaps:end -->

Help closing these gaps is the most valuable contribution you can make.

## References

<!-- generated:references:start -->
1. <a id="ref-1"></a>Faaborg-Andersen et al. 2023, Eur J Prev Cardiol: U-shaped ApoA1 mortality in UK Biobank (upper bound); Lamkin Clinic functional optimal range (lower bound) · [academic.oup.com](https://academic.oup.com/eurjpc/article-abstract/30/4/293/6815667) · [lamkinclinic.com](https://lamkinclinic.com/apolipoprotein-a1/)
2. <a id="ref-2"></a>Peter Attia (Outlive / AMA #43) 2022 (ceiling ~60 mg/dL, target 30-40; lower is better, no biological floor) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/) · [peterattiamd.com](https://peterattiamd.com/ama43/)
3. <a id="ref-3"></a>ARUP Laboratories Test Directory, Galectin-3, Serum (test 2007138) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/2007138)
4. <a id="ref-4"></a>Madsen et al. 2017, Eur Heart J (lowest all-cause mortality concentration, 116,508 adults) · [PubMed 28419274](https://pubmed.ncbi.nlm.nih.gov/28419274/)
5. <a id="ref-5"></a>Hicks et al. 2023, Arterioscler Thromb Vasc Biol (NHANES; elevated cardiac biomarkers and mortality) · [PubMed 37317848](https://pubmed.ncbi.nlm.nih.gov/37317848/)
6. <a id="ref-6"></a>AHA/ACC 2018 (LDL <70 mg/dL for very high risk); Attia (LDL <30 associated with very low ASCVD risk) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/CIR.0000000000000625) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/)
7. <a id="ref-7"></a>Labcorp, LDL-P Information (test 123828, NMR risk categories) · [labcorp.com](https://www.labcorp.com/tests/123828/ldl-p)
8. <a id="ref-8"></a>Lamkin Clinic, Lab Reference Library: Lp-PLA2 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/lp-pla2/)
9. <a id="ref-9"></a>Kronenberg et al. 2022, European Atherosclerosis Society consensus statement on lipoprotein(a), Eur Heart J · [PubMed 36036785](https://pubmed.ncbi.nlm.nih.gov/36036785/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9639807/)
10. <a id="ref-10"></a>Lamkin Clinic, Lab Reference Library: Oxidized LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/oxidized-ldl/)
11. <a id="ref-11"></a>Lamkin Clinic, Lab Reference Library: Small Dense LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/small-dense-ldl/)
12. <a id="ref-12"></a>NCEP Adult Treatment Panel III (NHLBI), At-a-Glance Quick Desk Reference, 2001 · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/files/docs/guidelines/atglance.pdf)
13. <a id="ref-13"></a>Lamkin Clinic, Lab Reference Library: Triglycerides (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglycerides/)
14. <a id="ref-14"></a>FMP Essentials, TMAO and Cardiovascular Risk: A Clinician's Guide (interpretation ranges) · [fmpessentials.com](https://www.fmpessentials.com/blog/tmao-gut-heart-connection)
15. <a id="ref-15"></a>Ascension HealthHub, VLDL Cholesterol (reviewed 2025) · [cmhl.ascension.org](https://cmhl.ascension.org/hematology/diagnosis/vldl-cholesterol)
16. <a id="ref-16"></a>Lamkin Clinic, Lab Reference Library: Adiponectin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/adiponectin/)
17. <a id="ref-17"></a>Lamkin Clinic, Lab Reference Library: C-Peptide (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/c-peptide/)
18. <a id="ref-18"></a>Time in Tight Range consensus 70-140 mg/dL (International Consensus on Time in Range, Diabetes Care 2019; TITR review Dom 2024) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6467165/) · [onlinelibrary.wiley.com](https://onlinelibrary.wiley.com/doi/10.1111/dom.16033)
19. <a id="ref-19"></a>Lamkin Clinic, Lab Reference Library: Fasting Glucose (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-glucose/)
20. <a id="ref-20"></a>Lilium Diagnostics, Fructosamine Blood Test (laboratory reference range) · [liliumdiagnostics.ca](https://www.liliumdiagnostics.ca/products/fructosamine)
21. <a id="ref-21"></a>Selvin et al. 2010, N Engl J Med (ARIC; HbA1c 5.0–<5.5% reference band) · [PubMed 20200384](https://pubmed.ncbi.nlm.nih.gov/20200384/)
22. <a id="ref-22"></a>Lamkin Clinic, Lab Reference Library: Fasting Insulin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-insulin/)
23. <a id="ref-23"></a>Lamkin Clinic, Lab Reference Library: Leptin (standard range for normal BMI) · [lamkinclinic.com](https://lamkinclinic.com/leptin/)
24. <a id="ref-24"></a>Lamkin Clinic, Lab Reference Library: Uric Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/uric-acid/)
25. <a id="ref-25"></a>Németh et al., PLoS One 2017; systematic review and meta-analysis of plasma ADMA reference ranges · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5426758/)
26. <a id="ref-26"></a>Pearson et al. 2003, AHA/CDC scientific statement on markers of inflammation and cardiovascular disease, Circulation · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
27. <a id="ref-27"></a>University of Washington Department of Laboratory Medicine, D-Dimer Quantitative Test Guide · [dlmp.uw.edu](https://dlmp.uw.edu/test-guide/view/DDI)
28. <a id="ref-28"></a>OptimalDX, Biomarkers of Inflammation and Oxidation: ESR (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/biomarkers-of-inflammation-and-oxidation-esr)
29. <a id="ref-29"></a>Lamkin Clinic, Lab Reference Library: Fibrinogen (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fibrinogen/)
30. <a id="ref-30"></a>Labcorp, GlycA Information (test 123850, NMR assay) · [labcorp.com](https://www.labcorp.com/tests/123850/glyca)
31. <a id="ref-31"></a>AHA/CDC consensus (Pearson 2003) (<1.0) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
32. <a id="ref-32"></a>Lamkin Clinic, Lab Reference Library: Interleukin-6 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/interleukin-6/)
33. <a id="ref-33"></a>Lamkin Clinic Lab Reference Library, MMP-9 (Matrix Metalloproteinase 9) · [lamkinclinic.com](https://lamkinclinic.com/mmp-9/)
34. <a id="ref-34"></a>Lamkin Clinic, Lab Reference Library: Myeloperoxidase (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/myeloperoxidase/)
35. <a id="ref-35"></a>Bruun et al., Pract Lab Med 2024; establishing suPAR reference intervals in Northern European adults · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10884968/)
36. <a id="ref-36"></a>OptimalDX, Inflammation Part 7: Establishing Cytokine Ranges (Mayo Clinic cytokine panel reference values) · [optimaldx.com](https://www.optimaldx.com/research-blog/inflammation-cytokines-part-5)
37. <a id="ref-37"></a>MedlinePlus (US National Library of Medicine), Complement · [medlineplus.gov](https://medlineplus.gov/ency/article/003456.htm)
38. <a id="ref-38"></a>MedlinePlus (US National Library of Medicine), Quantitative nephelometry test · [medlineplus.gov](https://medlineplus.gov/ency/article/003545.htm)
39. <a id="ref-39"></a>MedlinePlus (US National Library of Medicine), Rheumatoid factor (RF) · [medlineplus.gov](https://medlineplus.gov/ency/article/003548.htm)
40. <a id="ref-40"></a>Lamkin Clinic, Lab Reference Library: GDF-15 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/gdf-15/)
41. <a id="ref-41"></a>Lamkin Clinic, Lab Reference Library: Klotho (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/klotho/)
42. <a id="ref-42"></a>Gallagher et al. 2000, Am J Clin Nutr: Healthy percentage body fat ranges (cut-offs as quoted by Lazarevich et al. 2025, Behavioral Sciences) · [PubMed 10966886](https://pubmed.ncbi.nlm.nih.gov/10966886/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC12108830/)
43. <a id="ref-43"></a>Gallagher et al. 2000, Am J Clin Nutr: Healthy percentage body fat ranges (cut-offs as quoted by Aldhahi et al. 2025, Medicina) · [PubMed 10966886](https://pubmed.ncbi.nlm.nih.gov/10966886/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC12298553/)
44. <a id="ref-44"></a>NHLBI, Calculate Your BMI: Standard BMI Calculator (BMI categories) · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)
45. <a id="ref-45"></a>Ogawa et al. 2024, Endocrine Journal: Definition, criteria, and core concepts of guidelines for the management of obesity disease in Japan (JASSO) · [PubMed 38123337](https://pubmed.ncbi.nlm.nih.gov/38123337/) · [doi.org](https://doi.org/10.1507/endocrj.EJ23-0593)
46. <a id="ref-46"></a>WHO 2008, Waist circumference and waist-hip ratio: report of a WHO expert consultation · [who.int](https://www.who.int/publications/i/item/9789241501491) · [iris.who.int](https://iris.who.int/server/api/core/bitstreams/ca408ade-05c9-4b7c-8967-6ee5b5e0ccd8/content)
47. <a id="ref-47"></a>International Diabetes Federation 2006 metabolic syndrome definition, cut-offs tabulated in WHO 2008 report (Table A2) · [who.int](https://www.who.int/publications/i/item/9789241501491) · [iris.who.int](https://iris.who.int/server/api/core/bitstreams/ca408ade-05c9-4b7c-8967-6ee5b5e0ccd8/content)
48. <a id="ref-48"></a>NICE guideline NG246, Overweight and obesity management (2025): identifying and assessing central adiposity in adults · [nice.org.uk](https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity)
49. <a id="ref-49"></a>International Osteoporosis Foundation, Diagnosis: bone mineral density test results and T-score classification · [osteoporosis.foundation](https://www.osteoporosis.foundation/patients/diagnosis)
50. <a id="ref-50"></a>American Heart Association, Understanding Blood Pressure Readings (blood pressure categories) · [heart.org](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings)
51. <a id="ref-51"></a>Zhang, Shen & Qi 2016, CMAJ: Resting heart rate and all-cause and cardiovascular mortality in the general population: a meta-analysis · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4754196/) · [PubMed 26598376](https://pubmed.ncbi.nlm.nih.gov/26598376/)
52. <a id="ref-52"></a>Kemprecos et al. 2026, Journal of Family Medicine and Primary Care, summarizing the 2019 ACC/AHA Guideline on the Primary Prevention of Cardiovascular Disease (Arnett et al.) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13838360/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC7734661/) · [doi.org](https://doi.org/10.1161/CIR.0000000000000678)
53. <a id="ref-53"></a>Van Bortel et al. 2012, Journal of Hypertension: Expert consensus document on the measurement of aortic stiffness in daily practice using carotid-femoral pulse wave velocity · [PubMed 22278144](https://pubmed.ncbi.nlm.nih.gov/22278144/) · [doi.org](https://doi.org/10.1097/HJH.0b013e32834fa8b0)
54. <a id="ref-54"></a>Tomkinson et al. 2025, Journal of Sport and Health Science: International norms for adult handgrip strength (P90); Leong et al. 2015, The Lancet (PURE): grip strength and mortality · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11863340/) · [PubMed 25982160](https://pubmed.ncbi.nlm.nih.gov/25982160/)
55. <a id="ref-55"></a>Mandsager et al. 2018, JAMA Network Open: cardiorespiratory fitness and long-term mortality (elite ≥97.7th percentile estimated METs) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6324439/)
56. <a id="ref-56"></a>Sutanto, Wang & Tan 2020, Nutrients: Association of Sleep Quality and Macronutrient Distribution: A Systematic Review and Meta-Regression · [PubMed 31906452](https://pubmed.ncbi.nlm.nih.gov/31906452/) · [doi.org](https://doi.org/10.3390/nu12010126)
57. <a id="ref-57"></a>Windred et al. 2024, Sleep: Sleep regularity is a stronger predictor of mortality risk than sleep duration: A prospective cohort study · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501/) · [PubMed 37738616](https://pubmed.ncbi.nlm.nih.gov/37738616/)
58. <a id="ref-58"></a>Watson et al. 2015, SLEEP: Recommended Amount of Sleep for a Healthy Adult. A Joint Consensus Statement of the American Academy of Sleep Medicine and Sleep Research Society · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/) · [PubMed 26039963](https://pubmed.ncbi.nlm.nih.gov/26039963/)
59. <a id="ref-59"></a>OptimalDX, Protein Biomarkers: Albumin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-albumin)
60. <a id="ref-60"></a>Lamkin Clinic, Lab Reference Library: ALP (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/alp/)
61. <a id="ref-61"></a>Männistö et al. 2024, JHEP Rep (general population cohort; ALT thresholds for steatotic liver disease) · [PubMed 39430577](https://pubmed.ncbi.nlm.nih.gov/39430577/)
62. <a id="ref-62"></a>Lamkin Clinic, Lab Reference Library: AST (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ast/)
63. <a id="ref-63"></a>Mayo Clinic Laboratories, Creatine Kinase (CK), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8336)
64. <a id="ref-64"></a>Mayo Clinic Laboratories, Bilirubin, Direct, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81787/bilirubin-direct-serum)
65. <a id="ref-65"></a>Emdin et al. 2009, Int J Cardiol (GGT and cardiac mortality in coronary artery disease) · [PubMed 18656271](https://pubmed.ncbi.nlm.nih.gov/18656271/)
66. <a id="ref-66"></a>OptimalDX, Protein Biomarkers: Total Globulin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-total-globulin)
67. <a id="ref-67"></a>OptimalDX, Biomarkers of Liver and Gallbladder Function: LDH (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/biomarkers-of-liver-and-gallbladder-function-ldh)
68. <a id="ref-68"></a>Mayo Clinic Laboratories, Lipase, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8328)
69. <a id="ref-69"></a>Lamkin Clinic, Lab Reference Library: Total Bilirubin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-bilirubin/)
70. <a id="ref-70"></a>Mayo Clinic Laboratories, Comprehensive Metabolic Panel, Serum (CMAMA) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/113631)
71. <a id="ref-71"></a>Lamkin Clinic, Lab Reference Library: BUN (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/bun/)
72. <a id="ref-72"></a>Lamkin Clinic, Lab Reference Library: Creatinine (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/creatinine/)
73. <a id="ref-73"></a>Mayo Clinic Laboratories, Creatinine with eGFR, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/48216/creatinine-with-estimated-glomerular-filtration-rate-egfr-serum)
74. <a id="ref-74"></a>Lamkin Clinic, Lab Reference Library: Cystatin C (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cystatin-c/)
75. <a id="ref-75"></a>KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD (GFR category G1) · [kdigo.org](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf)
76. <a id="ref-76"></a>Chronic Kidney Disease Prognosis Consortium 2010, Lancet (ACR and mortality) · [PubMed 20483451](https://pubmed.ncbi.nlm.nih.gov/20483451/)
77. <a id="ref-77"></a>MedlinePlus (US National Library of Medicine), Calcitonin blood test · [medlineplus.gov](https://medlineplus.gov/ency/article/003699.htm)
78. <a id="ref-78"></a>Lamkin Clinic, Lab Reference Library: Free T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/free-t3/)
79. <a id="ref-79"></a>Xu et al. 2023, Lancet Diabetes Endocrinol (individual participant data meta-analysis, 134,346 adults) · [PubMed 37696273](https://pubmed.ncbi.nlm.nih.gov/37696273/)
80. <a id="ref-80"></a>Lamkin Clinic, Lab Reference Library: Reverse T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/reverse-t3/)
81. <a id="ref-81"></a>Lamkin Clinic, Lab Reference Library: Thyroglobulin Antibodies (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/thyroglobulin-antibodies/)
82. <a id="ref-82"></a>Lamkin Clinic, Lab Reference Library: Thyroid Peroxidase Antibodies (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/tpo-antibodies/)
83. <a id="ref-83"></a>Cleveland Clinic, Thyroid Antibodies: What They Are, Types, Levels & Tests (2025) · [my.clevelandclinic.org](https://my.clevelandclinic.org/health/diagnostics/thyroid-antibodies)
84. <a id="ref-84"></a>Mayo Clinic Laboratories, Testosterone, Total and Bioavailable, Serum (TTBS) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/80065)
85. <a id="ref-85"></a>Lamkin Clinic, Lab Reference Library: Dihydrotestosterone (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dht/)
86. <a id="ref-86"></a>Lamkin Clinic, Lab Reference Library: Dihydrotestosterone (female reference range) · [lamkinclinic.com](https://lamkinclinic.com/dht/)
87. <a id="ref-87"></a>Mayo Clinic Laboratories, Estrone, Serum (adult reference values), Tanner stage V · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81418/estrone-serum)
88. <a id="ref-88"></a>Lamkin Clinic, Lab Reference Library: Estradiol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
89. <a id="ref-89"></a>Lamkin Clinic, Lab Reference Library: Estradiol (standard range, follicular phase) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
90. <a id="ref-90"></a>Mayo Clinic Laboratories, Follicle-Stimulating Hormone (FSH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602753)
91. <a id="ref-91"></a>Quest Diagnostics, Testosterone Free, Calculation (adult reference range, 18-69 years) · [testdirectory.questdiagnostics.com](https://testdirectory.questdiagnostics.com/test/test-detail/18944/testosterone-free?cc=MASTER)
92. <a id="ref-92"></a>Mayo Clinic Laboratories, Luteinizing Hormone (LH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602752)
93. <a id="ref-93"></a>Mayo Clinic Laboratories, Progesterone, Serum (adult reference values) · [mayocliniclabs.com](https://mayocliniclabs.com/test-catalog/overview/8141/progesterone-serum)
94. <a id="ref-94"></a>Lamkin Clinic, Lab Reference Library: Prolactin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/prolactin/)
95. <a id="ref-95"></a>Lamkin Clinic, Lab Reference Library: SHBG (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/shbg/)
96. <a id="ref-96"></a>Zhu et al. 2022, J Urol (NHANES 2011-2016, 1,486 men; age-specific low-testosterone cutoffs = lower bound of the AUA middle tertile) / Lamkin Clinic functional optimal range (upper bound) · [PubMed 36282060](https://pubmed.ncbi.nlm.nih.gov/36282060/) · [lamkinclinic.com](https://lamkinclinic.com/total-testosterone/)
97. <a id="ref-97"></a>Mohr et al. 2005, Clin Endocrinol (Massachusetts Male Ageing Study; apparently healthy men, 2.5th-97.5th percentile by decade) · [PubMed 15638872](https://pubmed.ncbi.nlm.nih.gov/15638872/)
98. <a id="ref-98"></a>MedlinePlus (US National Library of Medicine), Testosterone test · [medlineplus.gov](https://medlineplus.gov/ency/article/003707.htm)
99. <a id="ref-99"></a>Rupa Health, Optimal Ranges (Labcorp column; Access Medical Labs and Boston Heart agree) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
100. <a id="ref-100"></a>Lamkin Clinic, Lab Reference Library: Cortisol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cortisol/)
101. <a id="ref-101"></a>Mayo Clinic Laboratories, Dehydroepiandrosterone (DHEA), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81405/dehydroepiandrosterone-dhea-serum)
102. <a id="ref-102"></a>Lamkin Clinic, Lab Reference Library: DHEA-S (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dhea-s/)
103. <a id="ref-103"></a>Lamkin Clinic, Lab Reference Library: IGF-1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/igf-1/)
104. <a id="ref-104"></a>Lamkin Clinic, Lab Reference Library: IGFBP-3 (functional medicine age-specific target) · [lamkinclinic.com](https://lamkinclinic.com/igfbp-3/)
105. <a id="ref-105"></a>ARUP Laboratories Test Directory, Cortisol, Salivary (test 3016866, LC-MS/MS) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/3016866)
106. <a id="ref-106"></a>Gaksch et al. 2017, PLoS One (individual participant data meta-analysis, 26,916 participants) · [PubMed 28207791](https://pubmed.ncbi.nlm.nih.gov/28207791/) · [journals.plos.org](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0170791)
107. <a id="ref-107"></a>Lamkin Clinic, Lab Reference Library: Vitamin B1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitb1/)
108. <a id="ref-108"></a>Wolffenbuttel et al. 2020, BMC Medicine (NHANES 1999-2014, n=19,034; normal/reference serum B12 band) · [PubMed 33032595](https://pubmed.ncbi.nlm.nih.gov/33032595/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC7545540/)
109. <a id="ref-109"></a>Mayo Clinic Laboratories, Vitamin B6 Profile, Plasma (pyridoxal 5-phosphate) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/42360)
110. <a id="ref-110"></a>Lamkin Clinic, Lab Reference Library: CoQ10 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/coq10/)
111. <a id="ref-111"></a>Lamkin Clinic, Lab Reference Library: Folate (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/folate/)
112. <a id="ref-112"></a>DACH-LIGA Homocysteine Society consensus 2003, Clin Chem Lab Med (risk rises from ~10 µmol/L); Fan et al. 2017, Sci Rep (dose-response meta-analysis) · [PubMed 14656016](https://pubmed.ncbi.nlm.nih.gov/14656016/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5500552/)
113. <a id="ref-113"></a>North West London Pathology, Vitamin B12 (active) test information (interpretation per NICE NG239) · [nwlpathology.nhs.uk](https://www.nwlpathology.nhs.uk/test/vitamin-b12/)
114. <a id="ref-114"></a>Lamkin Clinic, Lab Reference Library: Vitamin K2 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitk2/)
115. <a id="ref-115"></a>Lamkin Clinic, Lab Reference Library: Methylmalonic Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/methylmalonic-acid/)
116. <a id="ref-116"></a>WHO red blood cell folate threshold for neural tube defect prevention, as applied in Am J Clin Nutr 2019;109(5):1452-1461 · [PubMed 31005964](https://pubmed.ncbi.nlm.nih.gov/31005964/)
117. <a id="ref-117"></a>MedlinePlus (US National Library of Medicine), Vitamin A blood test · [medlineplus.gov](https://medlineplus.gov/ency/article/003570.htm)
118. <a id="ref-118"></a>Hou et al. 2023, Front Nutr (NHANES 1999-2018, 51,042 adults; L-shaped serum calcium mortality; lower bound) / Rupa Health, Optimal Ranges, Access Medical Labs column (upper bound) · [PubMed 36687714](https://pubmed.ncbi.nlm.nih.gov/36687714/) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
119. <a id="ref-119"></a>Lamkin Clinic, Lab Reference Library: Ceruloplasmin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ceruloplasmin/)
120. <a id="ref-120"></a>Rupa Health, Optimal Ranges (Access Medical Labs column; Labcorp and Boston Heart list only the lower bound) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
121. <a id="ref-121"></a>Lamkin Clinic, Lab Reference Library: Copper (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/copper/)
122. <a id="ref-122"></a>WHO 2013, urinary iodine concentration criteria for assessing iodine nutrition · [who.int](https://who.int/data/nutrition/nlis/info/iodine-deficiency) · [who.int](https://who.int/publications/i/item/WHO-NMH-NHD-EPG-13.1)
123. <a id="ref-123"></a>CKD Prognosis Consortium meta-analysis (lowest all-cause mortality 4.0-4.5 mmol/L; PMC5930249) · [PMC5930249](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5930249/)
124. <a id="ref-124"></a>MaGNet 2022 (0.85-0.95 mmol/L = 2.07-2.31 mg/dL; Rosanoff et al., Eur J Nutr); Rotterdam Study (lowest risk 1.97-2.14 mg/dL; Kieboom 2016 JAHA) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9186275/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4859391/)
125. <a id="ref-125"></a>Hayward et al. 2017, PLoS One: U-shaped relationship between serum phosphate and cardiovascular risk (lowest event frequency at phosphate 1.01-1.25 mmol/L) · [journals.plos.org](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0184774)
126. <a id="ref-126"></a>Lamkin Clinic, Lab Reference Library: RBC Magnesium (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/rbc-magnesium/)
127. <a id="ref-127"></a>Hurst et al. 2010, Am J Clin Nutr (RCT, plasma selenium at which selenoprotein P was optimised; lower bound) / Bleys et al. 2008, Arch Intern Med (NHANES III; U-shaped selenium mortality; upper bound) · [PubMed 20181815](https://pubmed.ncbi.nlm.nih.gov/20181815/) · [PubMed 18299496](https://pubmed.ncbi.nlm.nih.gov/18299496/)
128. <a id="ref-128"></a>Lamkin Clinic, Lab Reference Library: Zinc (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/zinc/)
129. <a id="ref-129"></a>Lamkin Clinic, Lab Reference Library: Iron (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron/)
130. <a id="ref-130"></a>Lamkin Clinic, Lab Reference Library: Ferritin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ferritin/)
131. <a id="ref-131"></a>Mayo Clinic Laboratories, Transferrin, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/34623)
132. <a id="ref-132"></a>Lamkin Clinic, Lab Reference Library: TIBC (standard range) · [lamkinclinic.com](https://lamkinclinic.com/tibc/)
133. <a id="ref-133"></a>OmegaQuant Analytics, Omega-3 Index Complete report (reference ranges cover about 99% of US adults) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
134. <a id="ref-134"></a>Simopoulos 2002 (Omega-6:3 ratio) (<4:1 optimal) · [PubMed 12442909](https://pubmed.ncbi.nlm.nih.gov/12442909/)
135. <a id="ref-135"></a>Harris & von Schacky (Omega-3 Index risk zones); OmegaQuant Analytics desirable range · [PubMed 18541601](https://pubmed.ncbi.nlm.nih.gov/18541601/) · [PubMed 15208005](https://pubmed.ncbi.nlm.nih.gov/15208005/) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
136. <a id="ref-136"></a>Mayo Clinic Laboratories, Complete Blood Cell Count (CBC) with Differential, Blood (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/9109)
137. <a id="ref-137"></a>Ni et al. 2024, Front Public Health: hemoglobin levels and cause-specific and all-cause mortality among older adults (Shenzhen Healthy Ageing Research) · [frontiersin.org](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2024.1435283/full)
138. <a id="ref-138"></a>MedlinePlus (US National Library of Medicine), Complete blood count · [medlineplus.gov](https://medlineplus.gov/ency/article/003642.htm)
139. <a id="ref-139"></a>Tonelli et al. 2019, PLoS One: red cell distribution width and clinical outcomes in 3.16 million Alberta adults · [PubMed 30865651](https://pubmed.ncbi.nlm.nih.gov/30865651/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6415845/)
140. <a id="ref-140"></a>Baltimore Longitudinal Study of Aging (lowest mortality 3.5-6.0 x10^3/uL; PMC2646088) · [PMC2646088](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2646088/)
141. <a id="ref-141"></a>Catalona et al. 1998, JAMA: use of the percentage of free PSA to enhance differentiation of prostate cancer from benign disease · [PubMed 9605898](https://pubmed.ncbi.nlm.nih.gov/9605898/)
142. <a id="ref-142"></a>Oesterling et al. 1995, J Urol: age-specific reference ranges for free, complexed and total PSA (95th percentile) · [PubMed 7543605](https://pubmed.ncbi.nlm.nih.gov/7543605/)
143. <a id="ref-143"></a>Oesterling et al. 1993, JAMA: age-specific reference ranges for serum PSA (Olmsted County, 95th percentile) · [PubMed 7688054](https://pubmed.ncbi.nlm.nih.gov/7688054/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11060750/)
144. <a id="ref-144"></a>MedlinePlus (US National Library of Medicine), CA-125 blood test · [medlineplus.gov](https://medlineplus.gov/ency/article/007217.htm)
145. <a id="ref-145"></a>ARUP Laboratories, Aluminum, Serum (reference interval) · [ltd.aruplab.com](https://ltd.aruplab.com/Tests/Pub/0099266)
146. <a id="ref-146"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183)
147. <a id="ref-147"></a>Mayo Clinic Laboratories, Nickel, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8622)
148. <a id="ref-148"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB); Lanphear et al. 2018, Lancet Public Health · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183) · [PubMed 29544878](https://pubmed.ncbi.nlm.nih.gov/29544878/)
149. <a id="ref-149"></a>Huang et al. 2026, Front Neurol (ApoB/ApoA1 calculation) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13754555/)
150. <a id="ref-150"></a>Lamkin Clinic, Lab Reference Library: Apolipoprotein A1 (ApoB/ApoA1 ratio interpretation) · [lamkinclinic.com](https://lamkinclinic.com/apolipoprotein-a1/)
151. <a id="ref-151"></a>OptimalDX, Lipid Biomarkers: Non-HDL Cholesterol · [optimaldx.com](https://www.optimaldx.com/research-blog/lipid-biomarkers-non-hdl-cholesterol)
152. <a id="ref-152"></a>OptimalDX, Lipid Biomarkers: Non-HDL Cholesterol (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/lipid-biomarkers-non-hdl-cholesterol)
153. <a id="ref-153"></a>Moriconi et al. 2026, Clin Kidney J (remnant cholesterol calculation) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13655738/)
154. <a id="ref-154"></a>Moriconi et al. 2026, Clin Kidney J (citing PREDIMED cohort: remnant-C and cardiovascular risk) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13655738/)
155. <a id="ref-155"></a>Matthews et al. 1985, Diabetologia (HOMA model); Sama et al. 2021, PMC8693111 (mg/dL formula) · [PubMed 3899825](https://pubmed.ncbi.nlm.nih.gov/3899825/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC8693111/)
156. <a id="ref-156"></a>Lamkin Clinic, Lab Reference Library: HOMA-IR (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/homa-ir/)
157. <a id="ref-157"></a>OptimalDX, QUICKI (formula; citing MDCalc/QUICKI) · [optimaldx.com](https://www.optimaldx.com/blog/quicki)
158. <a id="ref-158"></a>OptimalDX, QUICKI (functional optimal range) · [optimaldx.com](https://www.optimaldx.com/blog/quicki)
159. <a id="ref-159"></a>Lamkin Clinic, Lab Reference Library: Triglyceride/HDL Ratio · [lamkinclinic.com](https://lamkinclinic.com/triglyceride-hdl-ratio/)
160. <a id="ref-160"></a>Lamkin Clinic, Lab Reference Library: Triglyceride/HDL Ratio (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglyceride-hdl-ratio/)
161. <a id="ref-161"></a>Simental-Mendía et al. 2008 (original TyG index); Er et al. 2016, PLoS One (formula) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4773118/) · [PubMed 19067533](https://pubmed.ncbi.nlm.nih.gov/19067533/)
162. <a id="ref-162"></a>Kurniawan 2024, EJIFCC (review of TyG index cutoffs; Chinese metabolic syndrome cohort) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11063788/)
163. <a id="ref-163"></a>Er et al. 2016, PLoS One (TyG-BMI); Tao et al. 2026, Diabetes Metab Syndr Obes (formula) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13654282/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4773118/)
164. <a id="ref-164"></a>Tao et al. 2026, Diabetes Metab Syndr Obes (TyG-BMI optimal cutoff for MAFLD in overweight/obese adults with type 2 diabetes) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC13654282/)
165. <a id="ref-165"></a>Levine et al. 2018, Aging (Phenotypic Age, Table 1); Kwon & Belsky 2021, BioAge R package, phenoage_calc.R (original Levine constants) · [github.com](https://github.com/dayoonkwon/BioAge/blob/master/R/phenoage_calc.R) · [PubMed 29676998](https://pubmed.ncbi.nlm.nih.gov/29676998/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/)
166. <a id="ref-166"></a>Liu et al. 2018, PLoS Medicine (PhenoAgeAccel in NHANES IV); Levine et al. 2018, Aging (phenotypic age and mortality in NHANES III) · [PubMed 30596641](https://pubmed.ncbi.nlm.nih.gov/30596641/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6312200/) · [PubMed 29676998](https://pubmed.ncbi.nlm.nih.gov/29676998/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/)
167. <a id="ref-167"></a>University of Washington, Hepatitis C Online: Fibrosis-4 (FIB-4) Calculator · [hepatitisc.uw.edu](https://www.hepatitisc.uw.edu/page/clinical-calculators/fib-4)
168. <a id="ref-168"></a>AASLD Liver Fellow Network, Why are non-invasive risk scores such as FIB-4 used in clinical practice? · [aasld.org](https://www.aasld.org/liver-fellow-network/core-series/why-series/why-are-non-invasive-risk-scores-such-fib-4-used)
169. <a id="ref-169"></a>Bedogni et al. 2006, BMC Gastroenterology: The Fatty Liver Index · [PubMed 17081293](https://pubmed.ncbi.nlm.nih.gov/17081293/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC1636651/)
170. <a id="ref-170"></a>Inker et al. 2021, NEJM (CKD-EPI 2021 creatinine-cystatin C equation); NIDDK, eGFR Equations for Adults · [niddk.nih.gov](https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults)
171. <a id="ref-171"></a>Inker et al. 2012, NEJM (CKD-EPI cystatin C equation); NIDDK, eGFR Equations for Adults · [niddk.nih.gov](https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults)
172. <a id="ref-172"></a>OptimalDX, Free T3 : Free T4 ratio (formula and units) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-free-t4-ratio)
173. <a id="ref-173"></a>OptimalDX, Free T3 : Free T4 ratio (low T3 syndrome threshold) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-free-t4-ratio)
174. <a id="ref-174"></a>OptimalDX, Free T3 : Reverse T3 Ratio (formula and units) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-reverse-t3-ratio)
175. <a id="ref-175"></a>OptimalDX, Free T3 : Reverse T3 Ratio (functional ideal threshold) · [optimaldx.com](https://www.optimaldx.com/blog/free-t3-reverse-t3-ratio)
176. <a id="ref-176"></a>Lamkin Clinic, Lab Reference Library: Transferrin Saturation · [lamkinclinic.com](https://lamkinclinic.com/iron-saturation/)
177. <a id="ref-177"></a>Lamkin Clinic, Lab Reference Library: Transferrin Saturation (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron-saturation/)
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
