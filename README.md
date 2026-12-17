<div align="center">

# Longevity Ranges

**Optimal blood biomarker ranges for longevity, each one sourced.**<br>
An open, machine-readable reference for clinicians, coaches, researchers and developers.

<!-- generated:badges:start -->
[![Biomarkers](https://img.shields.io/badge/biomarkers-94-2f855a)](#the-ranges)
[![Ranges](https://img.shields.io/badge/ranges-129-2b6cb0)](#the-ranges)
[![Calculations](https://img.shields.io/badge/calculations-1-805ad5)](#derived-calculations)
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

Each biomarker links to its **LOINC** code, the international identifier of the lab test, so results from any lab can be matched unambiguously.

Ranges are expressed in **conventional US units** (mg/dL, ng/mL, …), one unit per biomarker. Cycle-dependent female hormones use the phase named in the source (follicular or luteal). Fatty acids are percentages of total red blood cell fatty acids.

**Reading the tables.** `≤ 1` means 1 or below, `≥ 90` means 90 or above, `20 – 60` is inclusive. Where a sex-specific row exists, it overrides the "All adults" row for that sex. "y" means years of age.

## The ranges

<!-- generated:index:start -->
| Category | Biomarkers | Ranges |
| :-- | --: | --: |
| [Lipids & cardiovascular](#lipids--cardiovascular) | 8 | 9 |
| [Glucose & metabolic health](#glucose--metabolic-health) | 5 | 5 |
| [Inflammation](#inflammation) | 2 | 2 |
| [Liver, pancreas & enzymes](#liver-pancreas--enzymes) | 10 | 11 |
| [Kidney](#kidney) | 3 | 4 |
| [Thyroid](#thyroid) | 3 | 3 |
| [Sex hormones](#sex-hormones) | 9 | 23 |
| [Adrenal & growth](#adrenal--growth) | 4 | 9 |
| [Vitamins, methylation & antioxidants](#vitamins-methylation--antioxidants) | 7 | 7 |
| [Minerals & electrolytes](#minerals--electrolytes) | 10 | 10 |
| [Iron status](#iron-status) | 4 | 5 |
| [Omega fatty acids](#omega-fatty-acids) | 8 | 8 |
| [Complete blood count](#complete-blood-count) | 14 | 19 |
| [Prostate](#prostate) | 3 | 9 |
| [Toxic metals](#toxic-metals) | 4 | 4 |
| [Derived calculations](#derived-calculations) | n/a | 1 |
| **Total** | **94** | **129** |
<!-- generated:index:end -->

<!-- generated:tables:start -->
### Lipids & cardiovascular

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**ApoA1**](data/biomarkers/lipids/apoa1.yaml)<br><sub>[Apolipoprotein A1](data/biomarkers/lipids/apoa1.yaml)</sub><br><sub>[1869-7](https://loinc.org/1869-7/)</sub> | **140&nbsp;–&#8288;&nbsp;190** | mg/dL | All adults | 🟢&nbsp;Longevity | [1](#ref-1) |
| [**ApoB**](data/biomarkers/lipids/apob.yaml)<br><sub>[Apolipoprotein B](data/biomarkers/lipids/apob.yaml)</sub><br><sub>[1884-6](https://loinc.org/1884-6/)</sub> | **≤&nbsp;60** | mg/dL | All adults | 🟢&nbsp;Longevity | [2](#ref-2) |
| [**HDL-C**](data/biomarkers/lipids/hdl-cholesterol.yaml)<br><sub>[HDL cholesterol](data/biomarkers/lipids/hdl-cholesterol.yaml)</sub><br><sub>[2085-9](https://loinc.org/2085-9/)</sub> | **50&nbsp;–&#8288;&nbsp;80** | mg/dL | Men | 🟢&nbsp;Longevity | [3](#ref-3) |
|  | **58&nbsp;–&#8288;&nbsp;115** | mg/dL | Women | 🟢&nbsp;Longevity | [4](#ref-4) |
| [**LDL-C**](data/biomarkers/lipids/ldl-cholesterol.yaml)<br><sub>[LDL cholesterol](data/biomarkers/lipids/ldl-cholesterol.yaml)</sub><br><sub>[2089-1](https://loinc.org/2089-1/)</sub> | **≤&nbsp;70** | mg/dL | All adults | 🟢&nbsp;Longevity | [5](#ref-5) |
| [**Lp(a)**](data/biomarkers/lipids/lipoprotein-a.yaml)<br><sub>[Lipoprotein(a)](data/biomarkers/lipids/lipoprotein-a.yaml)</sub><br><sub>[10835-7](https://loinc.org/10835-7/)</sub> | **≤&nbsp;30** | mg/dL | All adults | 🟢&nbsp;Longevity | [6](#ref-6) |
| [**oxLDL**](data/biomarkers/lipids/oxidized-ldl.yaml)<br><sub>[Oxidized LDL](data/biomarkers/lipids/oxidized-ldl.yaml)</sub><br><sub>[54238-1](https://loinc.org/54238-1/)</sub> | **≤&nbsp;40** | U/L | All adults | 🔵&nbsp;Functional | [7](#ref-7) |
| [**TC**](data/biomarkers/lipids/total-cholesterol.yaml)<br><sub>[Total cholesterol](data/biomarkers/lipids/total-cholesterol.yaml)</sub><br><sub>[2093-3](https://loinc.org/2093-3/)</sub> | **≤&nbsp;200** | mg/dL | All adults | 🟢&nbsp;Longevity | [8](#ref-8) |
| [**TG**](data/biomarkers/lipids/triglycerides.yaml)<br><sub>[Triglycerides](data/biomarkers/lipids/triglycerides.yaml)</sub><br><sub>[2571-8](https://loinc.org/2571-8/)</sub> | **≤&nbsp;80** | mg/dL | All adults | 🔵&nbsp;Functional | [9](#ref-9) |

### Glucose & metabolic health

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**CGM**](data/biomarkers/metabolic/cgm-glucose.yaml)<br><sub>[Glucose (continuous monitoring)](data/biomarkers/metabolic/cgm-glucose.yaml)</sub><br><sub>[99504-3](https://loinc.org/99504-3/)</sub> | **70&nbsp;–&#8288;&nbsp;140** | mg/dL | All adults | 🟢&nbsp;Longevity | [10](#ref-10) |
| [**FPG**](data/biomarkers/metabolic/fasting-glucose.yaml)<br><sub>[Fasting glucose](data/biomarkers/metabolic/fasting-glucose.yaml)</sub><br><sub>[1558-6](https://loinc.org/1558-6/)</sub> | **72&nbsp;–&#8288;&nbsp;85** | mg/dL | All adults | 🔵&nbsp;Functional | [11](#ref-11) |
| [**HbA1c**](data/biomarkers/metabolic/hba1c.yaml)<br><sub>[Glycated hemoglobin](data/biomarkers/metabolic/hba1c.yaml)</sub><br><sub>[4548-4](https://loinc.org/4548-4/)</sub> | **5&nbsp;–&#8288;&nbsp;5.4** | % | All adults | 🔵&nbsp;Functional | [12](#ref-12) |
| [**Insulin**](data/biomarkers/metabolic/fasting-insulin.yaml)<br><sub>[Fasting insulin](data/biomarkers/metabolic/fasting-insulin.yaml)</sub><br><sub>[20448-7](https://loinc.org/20448-7/)</sub> | **2&nbsp;–&#8288;&nbsp;6** | µIU/mL | All adults | 🔵&nbsp;Functional | [13](#ref-13) |
| [**UA**](data/biomarkers/metabolic/uric-acid.yaml)<br><sub>[Uric acid](data/biomarkers/metabolic/uric-acid.yaml)</sub><br><sub>[3084-1](https://loinc.org/3084-1/)</sub> | **≤&nbsp;5.5** | mg/dL | All adults | 🔵&nbsp;Functional | [14](#ref-14) |

### Inflammation

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**CRP**](data/biomarkers/inflammation/crp.yaml)<br><sub>[C-reactive protein](data/biomarkers/inflammation/crp.yaml)</sub><br><sub>[1988-5](https://loinc.org/1988-5/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [15](#ref-15) |
| [**hs-CRP**](data/biomarkers/inflammation/hs-crp.yaml)<br><sub>[High-sensitivity C-reactive protein](data/biomarkers/inflammation/hs-crp.yaml)</sub><br><sub>[30522-7](https://loinc.org/30522-7/)</sub> | **≤&nbsp;1** | mg/L | All adults | 🟢&nbsp;Longevity | [16](#ref-16) |

### Liver, pancreas & enzymes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**ALB**](data/biomarkers/liver/albumin.yaml)<br><sub>[Albumin](data/biomarkers/liver/albumin.yaml)</sub><br><sub>[1751-7](https://loinc.org/1751-7/)</sub> | **4.5&nbsp;–&#8288;&nbsp;5** | g/dL | All adults | 🔵&nbsp;Functional | [17](#ref-17) |
| [**ALP**](data/biomarkers/liver/alp.yaml)<br><sub>[Alkaline phosphatase](data/biomarkers/liver/alp.yaml)</sub><br><sub>[6768-6](https://loinc.org/6768-6/)</sub> | **≤&nbsp;80** | U/L | All adults | 🔵&nbsp;Functional | [18](#ref-18) |
| [**ALT**](data/biomarkers/liver/alt.yaml)<br><sub>[Alanine aminotransferase](data/biomarkers/liver/alt.yaml)</sub><br><sub>[1742-6](https://loinc.org/1742-6/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [19](#ref-19) |
| [**AST**](data/biomarkers/liver/ast.yaml)<br><sub>[Aspartate aminotransferase](data/biomarkers/liver/ast.yaml)</sub><br><sub>[1920-8](https://loinc.org/1920-8/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [20](#ref-20) |
| [**CK**](data/biomarkers/liver/creatine-kinase.yaml)<br><sub>[Creatine kinase](data/biomarkers/liver/creatine-kinase.yaml)</sub><br><sub>[2157-6](https://loinc.org/2157-6/)</sub> | **39&nbsp;–&#8288;&nbsp;308** | U/L | Men | ⚪&nbsp;Lab&nbsp;reference | [21](#ref-21) |
|  | **26&nbsp;–&#8288;&nbsp;192** | U/L | Women | ⚪&nbsp;Lab&nbsp;reference | [21](#ref-21) |
| [**DBIL**](data/biomarkers/liver/direct-bilirubin.yaml)<br><sub>[Direct bilirubin](data/biomarkers/liver/direct-bilirubin.yaml)</sub><br><sub>[1968-7](https://loinc.org/1968-7/)</sub> | **≤&nbsp;0.3** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [22](#ref-22) |
| [**GGT**](data/biomarkers/liver/ggt.yaml)<br><sub>[Gamma-glutamyl transferase](data/biomarkers/liver/ggt.yaml)</sub><br><sub>[2324-2](https://loinc.org/2324-2/)</sub> | **≤&nbsp;25** | U/L | All adults | 🔵&nbsp;Functional | [23](#ref-23) |
| [**LPS**](data/biomarkers/liver/lipase.yaml)<br><sub>[Lipase](data/biomarkers/liver/lipase.yaml)</sub><br><sub>[3040-3](https://loinc.org/3040-3/)</sub> | **13&nbsp;–&#8288;&nbsp;60** | U/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [24](#ref-24) |
| [**TBIL**](data/biomarkers/liver/total-bilirubin.yaml)<br><sub>[Total bilirubin](data/biomarkers/liver/total-bilirubin.yaml)</sub><br><sub>[1975-2](https://loinc.org/1975-2/)</sub> | **0.5&nbsp;–&#8288;&nbsp;1** | mg/dL | All adults | 🔵&nbsp;Functional | [25](#ref-25) |
| [**TP**](data/biomarkers/liver/total-protein.yaml)<br><sub>[Total protein](data/biomarkers/liver/total-protein.yaml)</sub><br><sub>[2885-2](https://loinc.org/2885-2/)</sub> | **6.3&nbsp;–&#8288;&nbsp;7.9** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [26](#ref-26) |

### Kidney

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BUN**](data/biomarkers/kidney/blood-urea-nitrogen.yaml)<br><sub>[Blood urea nitrogen](data/biomarkers/kidney/blood-urea-nitrogen.yaml)</sub><br><sub>[3094-0](https://loinc.org/3094-0/)</sub> | **10&nbsp;–&#8288;&nbsp;16** | mg/dL | All adults | 🔵&nbsp;Functional | [27](#ref-27) |
| [**CREA**](data/biomarkers/kidney/creatinine.yaml)<br><sub>[Creatinine](data/biomarkers/kidney/creatinine.yaml)</sub><br><sub>[2160-0](https://loinc.org/2160-0/)</sub> | **0.8&nbsp;–&#8288;&nbsp;1.1** | mg/dL | Men | 🔵&nbsp;Functional | [28](#ref-28) |
|  | **0.59&nbsp;–&#8288;&nbsp;1.04** | mg/dL | Women | ⚪&nbsp;Lab&nbsp;reference | [29](#ref-29) |
| [**eGFR**](data/biomarkers/kidney/egfr.yaml)<br><sub>[Estimated glomerular filtration rate](data/biomarkers/kidney/egfr.yaml)</sub><br><sub>[98979-8](https://loinc.org/98979-8/)</sub> | **≥&nbsp;90** | mL/min/1.73m² | All adults | 🟢&nbsp;Longevity | [30](#ref-30) |

### Thyroid

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**FT3**](data/biomarkers/thyroid/free-t3.yaml)<br><sub>[Free triiodothyronine](data/biomarkers/thyroid/free-t3.yaml)</sub><br><sub>[3051-0](https://loinc.org/3051-0/)</sub> | **3.2&nbsp;–&#8288;&nbsp;4.2** | pg/mL | All adults | 🔵&nbsp;Functional | [31](#ref-31) |
| [**FT4**](data/biomarkers/thyroid/free-t4.yaml)<br><sub>[Free thyroxine](data/biomarkers/thyroid/free-t4.yaml)</sub><br><sub>[3024-7](https://loinc.org/3024-7/)</sub> | **1.1&nbsp;–&#8288;&nbsp;1.8** | ng/dL | All adults | 🔵&nbsp;Functional | [32](#ref-32) |
| [**TSH**](data/biomarkers/thyroid/tsh.yaml)<br><sub>[Thyroid-stimulating hormone](data/biomarkers/thyroid/tsh.yaml)</sub><br><sub>[3016-3](https://loinc.org/3016-3/)</sub> | **1&nbsp;–&#8288;&nbsp;2** | mIU/L | All adults | 🔵&nbsp;Functional | [33](#ref-33) |

### Sex hormones

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BAT**](data/biomarkers/sex-hormones/bioavailable-testosterone.yaml)<br><sub>[Bioavailable testosterone](data/biomarkers/sex-hormones/bioavailable-testosterone.yaml)</sub><br><sub>[2990-0](https://loinc.org/2990-0/)</sub> | **83&nbsp;–&#8288;&nbsp;257** | ng/dL | Men, 20–29&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [34](#ref-34) |
|  | **72&nbsp;–&#8288;&nbsp;235** | ng/dL | Men, 30–39&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [34](#ref-34) |
|  | **61&nbsp;–&#8288;&nbsp;213** | ng/dL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [34](#ref-34) |
|  | **50&nbsp;–&#8288;&nbsp;190** | ng/dL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [34](#ref-34) |
|  | **40&nbsp;–&#8288;&nbsp;168** | ng/dL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [34](#ref-34) |
|  | **0.8&nbsp;–&#8288;&nbsp;10** | ng/dL | Women, 20–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [34](#ref-34) |
| [**E1**](data/biomarkers/sex-hormones/estrone.yaml)<br><sub>[Estrone](data/biomarkers/sex-hormones/estrone.yaml)</sub><br><sub>[2258-2](https://loinc.org/2258-2/)</sub> | **10&nbsp;–&#8288;&nbsp;60** | pg/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [35](#ref-35) |
|  | **17&nbsp;–&#8288;&nbsp;200** | pg/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [35](#ref-35) |
| [**E2**](data/biomarkers/sex-hormones/estradiol.yaml)<br><sub>[Estradiol](data/biomarkers/sex-hormones/estradiol.yaml)</sub><br><sub>[2243-4](https://loinc.org/2243-4/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | pg/mL | Men | 🔵&nbsp;Functional | [36](#ref-36) |
|  | **27&nbsp;–&#8288;&nbsp;161** | pg/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [37](#ref-37) |
| [**FSH**](data/biomarkers/sex-hormones/fsh.yaml)<br><sub>[Follicle-stimulating hormone](data/biomarkers/sex-hormones/fsh.yaml)</sub><br><sub>[15067-2](https://loinc.org/15067-2/)</sub> | **1.2&nbsp;–&#8288;&nbsp;15.8** | mIU/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [38](#ref-38) |
|  | **2.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [38](#ref-38) |
| [**FT**](data/biomarkers/sex-hormones/free-testosterone.yaml)<br><sub>[Free testosterone](data/biomarkers/sex-hormones/free-testosterone.yaml)</sub><br><sub>[2991-8](https://loinc.org/2991-8/)</sub> | **46&nbsp;–&#8288;&nbsp;224** | pg/mL | Men, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [39](#ref-39) |
|  | **0.2&nbsp;–&#8288;&nbsp;5** | pg/mL | Women, 18–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [39](#ref-39) |
| [**LH**](data/biomarkers/sex-hormones/lh.yaml)<br><sub>[Luteinizing hormone](data/biomarkers/sex-hormones/lh.yaml)</sub><br><sub>[10501-5](https://loinc.org/10501-5/)</sub> | **1.3&nbsp;–&#8288;&nbsp;9.6** | mIU/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [40](#ref-40) |
|  | **1.9&nbsp;–&#8288;&nbsp;14.6** | mIU/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [40](#ref-40) |
| [**P4**](data/biomarkers/sex-hormones/progesterone.yaml)<br><sub>[Progesterone](data/biomarkers/sex-hormones/progesterone.yaml)</sub><br><sub>[2839-9](https://loinc.org/2839-9/)</sub> | **≤&nbsp;0.2** | ng/mL | Men | ⚪&nbsp;Lab&nbsp;reference | [41](#ref-41) |
|  | **1.8&nbsp;–&#8288;&nbsp;24** | ng/mL | Women | ⚪&nbsp;Lab&nbsp;reference | [41](#ref-41) |
| [**SHBG**](data/biomarkers/sex-hormones/shbg.yaml)<br><sub>[Sex hormone-binding globulin](data/biomarkers/sex-hormones/shbg.yaml)</sub><br><sub>[13967-5](https://loinc.org/13967-5/)</sub> | **20&nbsp;–&#8288;&nbsp;40** | nmol/L | Men | 🔵&nbsp;Functional | [42](#ref-42) |
|  | **40&nbsp;–&#8288;&nbsp;80** | nmol/L | Women | 🔵&nbsp;Functional | [42](#ref-42) |
| [**TT**](data/biomarkers/sex-hormones/total-testosterone.yaml)<br><sub>[Total testosterone](data/biomarkers/sex-hormones/total-testosterone.yaml)</sub><br><sub>[2986-8](https://loinc.org/2986-8/)</sub> | **500&nbsp;–&#8288;&nbsp;900** | ng/dL | Men | 🔵&nbsp;Functional | [43](#ref-43) |
|  | **8.4&nbsp;–&#8288;&nbsp;48.1** | ng/dL | Women, 17–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [44](#ref-44) |
|  | **2.9&nbsp;–&#8288;&nbsp;40.1** | ng/dL | Women, 51+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [44](#ref-44) |

### Adrenal & growth

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Cortisol**](data/biomarkers/adrenal-growth/cortisol.yaml)<br><sub>[Cortisol](data/biomarkers/adrenal-growth/cortisol.yaml)</sub><br><sub>[2143-6](https://loinc.org/2143-6/)</sub> | **12&nbsp;–&#8288;&nbsp;20** | µg/dL | All adults | 🔵&nbsp;Functional | [45](#ref-45) |
| [**DHEA**](data/biomarkers/adrenal-growth/dhea.yaml)<br><sub>[Dehydroepiandrosterone](data/biomarkers/adrenal-growth/dhea.yaml)</sub><br><sub>[2193-1](https://loinc.org/2193-1/)</sub> | **≤&nbsp;13** | ng/mL | All, 19–30&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [46](#ref-46) |
|  | **≤&nbsp;10** | ng/mL | All, 31–40&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [46](#ref-46) |
|  | **≤&nbsp;8** | ng/mL | All, 41–50&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [46](#ref-46) |
|  | **≤&nbsp;6** | ng/mL | All, 51–60&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [46](#ref-46) |
|  | **≤&nbsp;5** | ng/mL | All, 61+&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [46](#ref-46) |
| [**DHEA-S**](data/biomarkers/adrenal-growth/dhea-s.yaml)<br><sub>[DHEA sulfate](data/biomarkers/adrenal-growth/dhea-s.yaml)</sub><br><sub>[2191-5](https://loinc.org/2191-5/)</sub> | **300&nbsp;–&#8288;&nbsp;450** | µg/dL | Men | 🔵&nbsp;Functional | [47](#ref-47) |
|  | **150&nbsp;–&#8288;&nbsp;300** | µg/dL | Women | 🔵&nbsp;Functional | [47](#ref-47) |
| [**IGF-1**](data/biomarkers/adrenal-growth/igf-1.yaml)<br><sub>[Insulin-like growth factor 1](data/biomarkers/adrenal-growth/igf-1.yaml)</sub><br><sub>[2484-4](https://loinc.org/2484-4/)</sub> | **120&nbsp;–&#8288;&nbsp;200** | ng/mL | All adults | 🔵&nbsp;Functional | [48](#ref-48) |

### Vitamins, methylation & antioxidants

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**25(OH)D**](data/biomarkers/vitamins/vitamin-d.yaml)<br><sub>[25-hydroxyvitamin D](data/biomarkers/vitamins/vitamin-d.yaml)</sub><br><sub>[62292-8](https://loinc.org/62292-8/)</sub> | **40&nbsp;–&#8288;&nbsp;60** | ng/mL | All adults | 🟢&nbsp;Longevity | [49](#ref-49) |
| [**B12**](data/biomarkers/vitamins/vitamin-b12.yaml)<br><sub>[Vitamin B12](data/biomarkers/vitamins/vitamin-b12.yaml)</sub><br><sub>[2132-9](https://loinc.org/2132-9/)</sub> | **500&nbsp;–&#8288;&nbsp;900** | pg/mL | All adults | 🔵&nbsp;Functional | [50](#ref-50) |
| [**B6**](data/biomarkers/vitamins/vitamin-b6.yaml)<br><sub>[Vitamin B6](data/biomarkers/vitamins/vitamin-b6.yaml)</sub><br><sub>[30552-4](https://loinc.org/30552-4/)</sub> | **5&nbsp;–&#8288;&nbsp;50** | ng/mL | All adults | ⚪&nbsp;Lab&nbsp;reference | [51](#ref-51) |
| [**CoQ10**](data/biomarkers/vitamins/coq10.yaml)<br><sub>[Coenzyme Q10](data/biomarkers/vitamins/coq10.yaml)</sub><br><sub>[27923-2](https://loinc.org/27923-2/)</sub> | **≥&nbsp;1.5** | µg/mL | All adults | 🔵&nbsp;Functional | [52](#ref-52) |
| [**Folate**](data/biomarkers/vitamins/folate.yaml)<br><sub>[Serum folate](data/biomarkers/vitamins/folate.yaml)</sub><br><sub>[2284-8](https://loinc.org/2284-8/)</sub> | **≥&nbsp;10** | ng/mL | All adults | 🔵&nbsp;Functional | [53](#ref-53) |
| [**Hcy**](data/biomarkers/vitamins/homocysteine.yaml)<br><sub>[Homocysteine](data/biomarkers/vitamins/homocysteine.yaml)</sub><br><sub>[13965-9](https://loinc.org/13965-9/)</sub> | **≤&nbsp;7** | µmol/L | All adults | 🔵&nbsp;Functional | [54](#ref-54) |
| [**RBC folate**](data/biomarkers/vitamins/rbc-folate.yaml)<br><sub>[Red blood cell folate](data/biomarkers/vitamins/rbc-folate.yaml)</sub><br><sub>[2283-0](https://loinc.org/2283-0/)</sub> | **≥&nbsp;400** | ng/mL | All adults | 🟢&nbsp;Longevity | [55](#ref-55) |

### Minerals & electrolytes

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Ca**](data/biomarkers/minerals/calcium.yaml)<br><sub>[Calcium](data/biomarkers/minerals/calcium.yaml)</sub><br><sub>[17861-6](https://loinc.org/17861-6/)</sub> | **8.6&nbsp;–&#8288;&nbsp;9.9** | mg/dL | All adults | 🔵&nbsp;Functional | [56](#ref-56) |
| [**Cl**](data/biomarkers/minerals/chloride.yaml)<br><sub>[Chloride](data/biomarkers/minerals/chloride.yaml)</sub><br><sub>[2075-0](https://loinc.org/2075-0/)</sub> | **98&nbsp;–&#8288;&nbsp;107** | mmol/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [26](#ref-26) |
| [**Cu**](data/biomarkers/minerals/copper.yaml)<br><sub>[Copper](data/biomarkers/minerals/copper.yaml)</sub><br><sub>[5631-7](https://loinc.org/5631-7/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL | All adults | 🔵&nbsp;Functional | [57](#ref-57) |
| [**I**](data/biomarkers/minerals/iodine.yaml)<br><sub>[Iodine](data/biomarkers/minerals/iodine.yaml)</sub><br><sub>[2495-0](https://loinc.org/2495-0/)</sub> | **100&nbsp;–&#8288;&nbsp;199** | µg/L | All adults | 🔵&nbsp;Functional | [58](#ref-58) |
| [**K**](data/biomarkers/minerals/potassium.yaml)<br><sub>[Potassium](data/biomarkers/minerals/potassium.yaml)</sub><br><sub>[2823-3](https://loinc.org/2823-3/)</sub> | **4&nbsp;–&#8288;&nbsp;4.5** | mmol/L | All adults | 🟢&nbsp;Longevity | [59](#ref-59) |
| [**Mg**](data/biomarkers/minerals/magnesium.yaml)<br><sub>[Magnesium](data/biomarkers/minerals/magnesium.yaml)</sub><br><sub>[19123-9](https://loinc.org/19123-9/)</sub> | **2.07&nbsp;–&#8288;&nbsp;2.3** | mg/dL | All adults | 🟢&nbsp;Longevity | [60](#ref-60) |
| [**Na**](data/biomarkers/minerals/sodium.yaml)<br><sub>[Sodium](data/biomarkers/minerals/sodium.yaml)</sub><br><sub>[2951-2](https://loinc.org/2951-2/)</sub> | **138&nbsp;–&#8288;&nbsp;142** | mmol/L | All adults | 🔵&nbsp;Functional | [61](#ref-61) |
| [**P**](data/biomarkers/minerals/phosphorus.yaml)<br><sub>[Phosphorus](data/biomarkers/minerals/phosphorus.yaml)</sub><br><sub>[2777-1](https://loinc.org/2777-1/)</sub> | **3.13&nbsp;–&#8288;&nbsp;3.87** | mg/dL | All adults | 🟢&nbsp;Longevity | [62](#ref-62) |
| [**Se**](data/biomarkers/minerals/selenium.yaml)<br><sub>[Selenium](data/biomarkers/minerals/selenium.yaml)</sub><br><sub>[5724-0](https://loinc.org/5724-0/)</sub> | **11&nbsp;–&#8288;&nbsp;15** | µg/dL | All adults | 🔵&nbsp;Functional | [63](#ref-63) |
| [**Zn**](data/biomarkers/minerals/zinc.yaml)<br><sub>[Zinc](data/biomarkers/minerals/zinc.yaml)</sub><br><sub>[5763-8](https://loinc.org/5763-8/)</sub> | **80&nbsp;–&#8288;&nbsp;110** | µg/dL | All adults | 🔵&nbsp;Functional | [64](#ref-64) |

### Iron status

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**Fe**](data/biomarkers/iron/serum-iron.yaml)<br><sub>[Serum iron](data/biomarkers/iron/serum-iron.yaml)</sub><br><sub>[2498-4](https://loinc.org/2498-4/)</sub> | **70&nbsp;–&#8288;&nbsp;130** | µg/dL | All adults | 🔵&nbsp;Functional | [65](#ref-65) |
| [**Ferritin**](data/biomarkers/iron/ferritin.yaml)<br><sub>[Ferritin](data/biomarkers/iron/ferritin.yaml)</sub><br><sub>[2276-4](https://loinc.org/2276-4/)</sub> | **70&nbsp;–&#8288;&nbsp;150** | ng/mL | Men | 🔵&nbsp;Functional | [66](#ref-66) |
|  | **50&nbsp;–&#8288;&nbsp;100** | ng/mL | Women | 🔵&nbsp;Functional | [66](#ref-66) |
| [**Tf**](data/biomarkers/iron/transferrin.yaml)<br><sub>[Transferrin](data/biomarkers/iron/transferrin.yaml)</sub><br><sub>[3034-6](https://loinc.org/3034-6/)</sub> | **200&nbsp;–&#8288;&nbsp;360** | mg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [67](#ref-67) |
| [**TIBC**](data/biomarkers/iron/tibc.yaml)<br><sub>[Total iron-binding capacity](data/biomarkers/iron/tibc.yaml)</sub><br><sub>[2500-7](https://loinc.org/2500-7/)</sub> | **250&nbsp;–&#8288;&nbsp;370** | µg/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [68](#ref-68) |

### Omega fatty acids

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**AA**](data/biomarkers/fatty-acids/arachidonic-acid.yaml)<br><sub>[Arachidonic acid (RBC)](data/biomarkers/fatty-acids/arachidonic-acid.yaml)</sub><br><sub>[90916-8](https://loinc.org/90916-8/)</sub> | **5&nbsp;–&#8288;&nbsp;14.8** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [69](#ref-69) |
| [**ALA**](data/biomarkers/fatty-acids/ala.yaml)<br><sub>[Alpha-linolenic acid (RBC)](data/biomarkers/fatty-acids/ala.yaml)</sub><br><sub>[75113-1](https://loinc.org/75113-1/)</sub> | **0.1&nbsp;–&#8288;&nbsp;1.9** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [69](#ref-69) |
| [**DHA**](data/biomarkers/fatty-acids/dha.yaml)<br><sub>[Docosahexaenoic acid (RBC)](data/biomarkers/fatty-acids/dha.yaml)</sub><br><sub>[90914-3](https://loinc.org/90914-3/)</sub> | **1&nbsp;–&#8288;&nbsp;6.5** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [69](#ref-69) |
| [**EPA**](data/biomarkers/fatty-acids/epa.yaml)<br><sub>[Eicosapentaenoic acid (RBC)](data/biomarkers/fatty-acids/epa.yaml)</sub><br><sub>[90912-7](https://loinc.org/90912-7/)</sub> | **0.14&nbsp;–&#8288;&nbsp;6.92** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [69](#ref-69) |
| [**GLA**](data/biomarkers/fatty-acids/gla.yaml)<br><sub>[Gamma-linolenic acid (RBC)](data/biomarkers/fatty-acids/gla.yaml)</sub><br><sub>[75119-8](https://loinc.org/75119-8/)</sub> | **0.05&nbsp;–&#8288;&nbsp;0.72** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [69](#ref-69) |
| [**LA**](data/biomarkers/fatty-acids/linoleic-acid.yaml)<br><sub>[Linoleic acid (RBC)](data/biomarkers/fatty-acids/linoleic-acid.yaml)</sub><br><sub>[90917-6](https://loinc.org/90917-6/)</sub> | **14&nbsp;–&#8288;&nbsp;31.3** | % | All adults | ⚪&nbsp;Lab&nbsp;reference | [69](#ref-69) |
| [**n-6:n-3**](data/biomarkers/fatty-acids/omega-6-3-ratio.yaml)<br><sub>[Omega-6 to omega-3 ratio](data/biomarkers/fatty-acids/omega-6-3-ratio.yaml)</sub><br><sub>[90910-1](https://loinc.org/90910-1/)</sub> | **≤&nbsp;4** | ratio | All adults | 🟢&nbsp;Longevity | [70](#ref-70) |
| [**O3I**](data/biomarkers/fatty-acids/omega-3-index.yaml)<br><sub>[Omega-3 Index](data/biomarkers/fatty-acids/omega-3-index.yaml)</sub><br><sub>[90911-9](https://loinc.org/90911-9/)</sub> | **8&nbsp;–&#8288;&nbsp;12** | % | All adults | 🟢&nbsp;Longevity | [71](#ref-71) |

### Complete blood count

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**BASO**](data/biomarkers/blood-count/basophils.yaml)<br><sub>[Basophils](data/biomarkers/blood-count/basophils.yaml)</sub><br><sub>[704-7](https://loinc.org/704-7/)</sub> | **0.01&nbsp;–&#8288;&nbsp;0.08** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**EOS**](data/biomarkers/blood-count/eosinophils.yaml)<br><sub>[Eosinophils](data/biomarkers/blood-count/eosinophils.yaml)</sub><br><sub>[711-2](https://loinc.org/711-2/)</sub> | **0.03&nbsp;–&#8288;&nbsp;0.48** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**Hb**](data/biomarkers/blood-count/hemoglobin.yaml)<br><sub>[Hemoglobin](data/biomarkers/blood-count/hemoglobin.yaml)</sub><br><sub>[718-7](https://loinc.org/718-7/)</sub> | **13.2&nbsp;–&#8288;&nbsp;16.6** | g/dL | Men, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
|  | **≥&nbsp;14** | g/dL | Men, 65+&nbsp;y | 🟢&nbsp;Longevity | [73](#ref-73) |
|  | **11.6&nbsp;–&#8288;&nbsp;15** | g/dL | Women, 18–64&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
|  | **12&nbsp;–&#8288;&nbsp;14.9** | g/dL | Women, 65+&nbsp;y | 🟢&nbsp;Longevity | [73](#ref-73) |
| [**Hct**](data/biomarkers/blood-count/hematocrit.yaml)<br><sub>[Hematocrit](data/biomarkers/blood-count/hematocrit.yaml)</sub><br><sub>[4544-3](https://loinc.org/4544-3/)</sub> | **38.3&nbsp;–&#8288;&nbsp;48.6** | % | Men | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
|  | **35.5&nbsp;–&#8288;&nbsp;44.9** | % | Women | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**LYMPH**](data/biomarkers/blood-count/lymphocytes.yaml)<br><sub>[Lymphocytes](data/biomarkers/blood-count/lymphocytes.yaml)</sub><br><sub>[731-0](https://loinc.org/731-0/)</sub> | **0.95&nbsp;–&#8288;&nbsp;3.07** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**MCH**](data/biomarkers/blood-count/mch.yaml)<br><sub>[Mean corpuscular hemoglobin](data/biomarkers/blood-count/mch.yaml)</sub><br><sub>[785-6](https://loinc.org/785-6/)</sub> | **27&nbsp;–&#8288;&nbsp;32** | pg | All adults | ⚪&nbsp;Lab&nbsp;reference | [74](#ref-74) |
| [**MCHC**](data/biomarkers/blood-count/mchc.yaml)<br><sub>[Mean corpuscular hemoglobin concentration](data/biomarkers/blood-count/mchc.yaml)</sub><br><sub>[786-4](https://loinc.org/786-4/)</sub> | **32&nbsp;–&#8288;&nbsp;36** | g/dL | All adults | ⚪&nbsp;Lab&nbsp;reference | [74](#ref-74) |
| [**MCV**](data/biomarkers/blood-count/mcv.yaml)<br><sub>[Mean corpuscular volume](data/biomarkers/blood-count/mcv.yaml)</sub><br><sub>[787-2](https://loinc.org/787-2/)</sub> | **78.2&nbsp;–&#8288;&nbsp;97.9** | fL | All adults | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**MONO**](data/biomarkers/blood-count/monocytes.yaml)<br><sub>[Monocytes](data/biomarkers/blood-count/monocytes.yaml)</sub><br><sub>[742-7](https://loinc.org/742-7/)</sub> | **0.26&nbsp;–&#8288;&nbsp;0.81** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**NEUT**](data/biomarkers/blood-count/neutrophils.yaml)<br><sub>[Neutrophils](data/biomarkers/blood-count/neutrophils.yaml)</sub><br><sub>[751-8](https://loinc.org/751-8/)</sub> | **1.56&nbsp;–&#8288;&nbsp;6.45** | 10^3/µL | All adults | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**PLT**](data/biomarkers/blood-count/platelets.yaml)<br><sub>[Platelets](data/biomarkers/blood-count/platelets.yaml)</sub><br><sub>[777-3](https://loinc.org/777-3/)</sub> | **200&nbsp;–&#8288;&nbsp;300** | 10^3/µL | All adults | 🔵&nbsp;Functional | [61](#ref-61) |
| [**RBC**](data/biomarkers/blood-count/red-blood-cells.yaml)<br><sub>[Red blood cells](data/biomarkers/blood-count/red-blood-cells.yaml)</sub><br><sub>[789-8](https://loinc.org/789-8/)</sub> | **4.35&nbsp;–&#8288;&nbsp;5.65** | 10^6/µL | Men | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
|  | **3.92&nbsp;–&#8288;&nbsp;5.13** | 10^6/µL | Women | ⚪&nbsp;Lab&nbsp;reference | [72](#ref-72) |
| [**RDW**](data/biomarkers/blood-count/rdw.yaml)<br><sub>[Red cell distribution width](data/biomarkers/blood-count/rdw.yaml)</sub><br><sub>[788-0](https://loinc.org/788-0/)</sub> | **≤&nbsp;13.6** | % | All adults | 🟢&nbsp;Longevity | [75](#ref-75) |
| [**WBC**](data/biomarkers/blood-count/white-blood-cells.yaml)<br><sub>[White blood cells](data/biomarkers/blood-count/white-blood-cells.yaml)</sub><br><sub>[6690-2](https://loinc.org/6690-2/)</sub> | **3.5&nbsp;–&#8288;&nbsp;6** | 10^3/µL | All adults | 🟢&nbsp;Longevity | [76](#ref-76) |

### Prostate

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**%fPSA**](data/biomarkers/prostate/psa-free-ratio.yaml)<br><sub>[Free-to-total PSA ratio](data/biomarkers/prostate/psa-free-ratio.yaml)</sub><br><sub>[12841-3](https://loinc.org/12841-3/)</sub> | **≥&nbsp;25** | % | Men | 🟢&nbsp;Longevity | [77](#ref-77) |
| [**fPSA**](data/biomarkers/prostate/psa-free.yaml)<br><sub>[Free PSA](data/biomarkers/prostate/psa-free.yaml)</sub><br><sub>[10886-0](https://loinc.org/10886-0/)</sub> | **≤&nbsp;0.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [78](#ref-78) |
|  | **≤&nbsp;0.7** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [78](#ref-78) |
|  | **≤&nbsp;1** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [78](#ref-78) |
|  | **≤&nbsp;1.2** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [78](#ref-78) |
| [**PSA**](data/biomarkers/prostate/psa-total.yaml)<br><sub>[Total prostate-specific antigen](data/biomarkers/prostate/psa-total.yaml)</sub><br><sub>[2857-1](https://loinc.org/2857-1/)</sub> | **≤&nbsp;2.5** | ng/mL | Men, 40–49&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [79](#ref-79) |
|  | **≤&nbsp;3.5** | ng/mL | Men, 50–59&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [79](#ref-79) |
|  | **≤&nbsp;4.5** | ng/mL | Men, 60–69&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [79](#ref-79) |
|  | **≤&nbsp;6.5** | ng/mL | Men, 70–79&nbsp;y | ⚪&nbsp;Lab&nbsp;reference | [79](#ref-79) |

### Toxic metals

| Biomarker | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-: | :-- | :-- | :-- | :-: |
| [**As**](data/biomarkers/toxic-metals/arsenic.yaml)<br><sub>[Arsenic (whole blood)](data/biomarkers/toxic-metals/arsenic.yaml)</sub><br><sub>[5583-0](https://loinc.org/5583-0/)</sub> | **≤&nbsp;13** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [80](#ref-80) |
| [**Hg**](data/biomarkers/toxic-metals/mercury.yaml)<br><sub>[Mercury (whole blood)](data/biomarkers/toxic-metals/mercury.yaml)</sub><br><sub>[5685-3](https://loinc.org/5685-3/)</sub> | **≤&nbsp;10** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [80](#ref-80) |
| [**Ni**](data/biomarkers/toxic-metals/nickel.yaml)<br><sub>[Nickel (blood)](data/biomarkers/toxic-metals/nickel.yaml)</sub><br><sub>[5702-6](https://loinc.org/5702-6/)</sub> | **≤&nbsp;2** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [81](#ref-81) |
| [**Pb**](data/biomarkers/toxic-metals/lead.yaml)<br><sub>[Lead (whole blood)](data/biomarkers/toxic-metals/lead.yaml)</sub><br><sub>[77307-7](https://loinc.org/77307-7/)</sub> | **≤&nbsp;35** | µg/L | All adults | ⚪&nbsp;Lab&nbsp;reference | [82](#ref-82) |
<!-- generated:tables:end -->

<!-- generated:calculations:start -->
### Derived calculations

| Calculation | Formula | Optimal | Unit | Applies to | Basis | Source |
| :-- | :-- | :-: | :-- | :-- | :-- | :-: |
| [**HOMA-IR**](data/calculations/metabolic/homa-ir.yaml)<br><sub>[Insulin resistance index](data/calculations/metabolic/homa-ir.yaml)</sub><br><sub>[47214-2](https://loinc.org/47214-2/)</sub> | `(glucose * insulin) / 405`<br><sub>glucose ← `fasting-glucose` (mg/dL), insulin ← `fasting-insulin` (µIU/mL) · [83](#ref-83)</sub> | **≤&nbsp;1** | ratio | All adults | 🔵&nbsp;Functional | [84](#ref-84) |
<!-- generated:calculations:end -->

## Use the data

The data is published as JSON and CSV, regenerated from the YAML sources on every change:

| Format | URL |
| :-- | :-- |
| JSON | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.json` |
| JSON (CDN) | `https://cdn.jsdelivr.net/gh/Biokub/longevity-ranges@main/dist/longevity-ranges.json` |
| CSV (biomarkers) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges.csv` |
| CSV (calculations) | `https://raw.githubusercontent.com/Biokub/longevity-ranges/main/dist/longevity-ranges-calculations.csv` |

The JSON carries `biomarkers` and derived `calculations`.

Pin a release tag instead of `main` (for example `@v1.0.0`) if you need stable values.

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
      "age": { "min": null, "max": null },
      "optimal": { "min": 20, "max": 60 },
      "basis": "longevity",
      "source": { "citation": "Peter Attia (Outlive / AMA #43) 2022 (...)", "urls": ["https://..."] }
    }
  ]
}
```

`null` bounds are open-ended. `loinc` is the [LOINC](https://loinc.org) code of the test, the international standard used by labs and health records, so you can match the data to lab results. The full contracts are in [`schema/biomarker.schema.json`](schema/biomarker.schema.json), [`schema/calculation.schema.json`](schema/calculation.schema.json) and [`schema/defs.schema.json`](schema/defs.schema.json).

## Methodology and known gaps

Each range was checked against the page it cites. Where the source did not state the number, the range was aligned to the source or given a source that does. The rule is strict: **every bound appears, word for word, in a cited source**, and each range carries that quote and the date it was checked. If a source gives only an upper limit, the lower bound is left open rather than invented. Where several sources disagree, the range follows the one it cites, not an average. Derived calculations follow the same rule for their formula and constants: the formula cites a source with a verbatim quote, and its optimal range cites its own source.

<!-- generated:gaps:start -->
- **Basis mix:** 23 ranges 🟢 longevity, 40 🔵 functional, 66 ⚪ lab reference. Moving lab-reference rows to outcome-based targets is the main open work.
- **Source links:** all 129 ranges link to at least one source. Some publishers block automated link checkers, so a link that fails in a script may still open in a browser.
- **LOINC:** 94 of 94 biomarkers carry a LOINC code.
- **Units:** conventional US units only. SI conversions (mmol/L, nmol/L) are not included yet.
- **Calculations:** 1 derived calculation with a sourced formula.
<!-- generated:gaps:end -->

Help closing these gaps is the most valuable contribution you can make.

## References

<!-- generated:references:start -->
1. <a id="ref-1"></a>Faaborg-Andersen et al. 2023, Eur J Prev Cardiol: U-shaped ApoA1 mortality in UK Biobank (upper bound); Lamkin Clinic functional optimal range (lower bound) · [academic.oup.com](https://academic.oup.com/eurjpc/article-abstract/30/4/293/6815667) · [lamkinclinic.com](https://lamkinclinic.com/apolipoprotein-a1/)
2. <a id="ref-2"></a>Peter Attia (Outlive / AMA #43) 2022 (ceiling ~60 mg/dL, target 30-40; lower is better, no biological floor) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/) · [peterattiamd.com](https://peterattiamd.com/ama43/)
3. <a id="ref-3"></a>U-shaped HDL-C mortality curve (nadir ~50-60 mg/dL men, risk inflection ~80; PubMed 37971636, 41284745, 28419274) · [PubMed 37971636](https://pubmed.ncbi.nlm.nih.gov/37971636/) · [PubMed 41284745](https://pubmed.ncbi.nlm.nih.gov/41284745/) · [PubMed 28419274](https://pubmed.ncbi.nlm.nih.gov/28419274/)
4. <a id="ref-4"></a>U-shaped HDL-C mortality curve: lowest death risk at 58-74 mg/dL in women; excess mortality from 116 mg/dL in women (Madsen et al. 2017, Eur Heart J) · [PubMed 37971636](https://pubmed.ncbi.nlm.nih.gov/37971636/) · [PubMed 41284745](https://pubmed.ncbi.nlm.nih.gov/41284745/) · [PubMed 28419274](https://pubmed.ncbi.nlm.nih.gov/28419274/)
5. <a id="ref-5"></a>AHA/ACC 2018 (LDL <70 mg/dL for very high risk); Attia (LDL <30 associated with very low ASCVD risk) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/CIR.0000000000000625) · [peterattiamd.com](https://peterattiamd.com/early-and-aggressive-lowering-of-apob/)
6. <a id="ref-6"></a>Kronenberg et al. 2022, European Atherosclerosis Society consensus statement on lipoprotein(a), Eur Heart J · [PubMed 36036785](https://pubmed.ncbi.nlm.nih.gov/36036785/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9639807/)
7. <a id="ref-7"></a>Lamkin Clinic, Lab Reference Library: Oxidized LDL (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/oxidized-ldl/)
8. <a id="ref-8"></a>NCEP Adult Treatment Panel III (NHLBI), At-a-Glance Quick Desk Reference, 2001 · [nhlbi.nih.gov](https://www.nhlbi.nih.gov/files/docs/guidelines/atglance.pdf)
9. <a id="ref-9"></a>Lamkin Clinic, Lab Reference Library: Triglycerides (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/triglycerides/)
10. <a id="ref-10"></a>Time in Tight Range consensus 70-140 mg/dL (International Consensus on Time in Range, Diabetes Care 2019; TITR review Dom 2024) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6467165/) · [onlinelibrary.wiley.com](https://onlinelibrary.wiley.com/doi/10.1111/dom.16033)
11. <a id="ref-11"></a>Lamkin Clinic, Lab Reference Library: Fasting Glucose (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-glucose/)
12. <a id="ref-12"></a>Rupa Health, Optimal Ranges (Labcorp column) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
13. <a id="ref-13"></a>Lamkin Clinic, Lab Reference Library: Fasting Insulin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/fasting-insulin/)
14. <a id="ref-14"></a>Lamkin Clinic, Lab Reference Library: Uric Acid (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/uric-acid/)
15. <a id="ref-15"></a>Pearson et al. 2003, AHA/CDC scientific statement on markers of inflammation and cardiovascular disease, Circulation · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
16. <a id="ref-16"></a>AHA/CDC consensus (Pearson 2003) (<1.0) · [ahajournals.org](https://www.ahajournals.org/doi/10.1161/01.CIR.0000052939.59093.45) · [PubMed 12551878](https://pubmed.ncbi.nlm.nih.gov/12551878/)
17. <a id="ref-17"></a>OptimalDX, Protein Biomarkers: Albumin (ODX functional optimal range) · [optimaldx.com](https://www.optimaldx.com/research-blog/protein-biomarkers-albumin)
18. <a id="ref-18"></a>Lamkin Clinic, Lab Reference Library: ALP (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/alp/)
19. <a id="ref-19"></a>Lamkin Clinic, Lab Reference Library: ALT (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/alt/)
20. <a id="ref-20"></a>Lamkin Clinic, Lab Reference Library: AST (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ast/)
21. <a id="ref-21"></a>Mayo Clinic Laboratories, Creatine Kinase (CK), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8336)
22. <a id="ref-22"></a>Mayo Clinic Laboratories, Bilirubin, Direct, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81787/bilirubin-direct-serum)
23. <a id="ref-23"></a>Lamkin Clinic, Lab Reference Library: GGT (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ggt/)
24. <a id="ref-24"></a>Mayo Clinic Laboratories, Lipase, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8328)
25. <a id="ref-25"></a>Lamkin Clinic, Lab Reference Library: Total Bilirubin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-bilirubin/)
26. <a id="ref-26"></a>Mayo Clinic Laboratories, Comprehensive Metabolic Panel, Serum (CMAMA) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/113631)
27. <a id="ref-27"></a>Lamkin Clinic, Lab Reference Library: BUN (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/bun/)
28. <a id="ref-28"></a>Lamkin Clinic, Lab Reference Library: Creatinine (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/creatinine/)
29. <a id="ref-29"></a>Mayo Clinic Laboratories, Creatinine with eGFR, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/48216/creatinine-with-estimated-glomerular-filtration-rate-egfr-serum)
30. <a id="ref-30"></a>KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD (GFR category G1) · [kdigo.org](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf)
31. <a id="ref-31"></a>Lamkin Clinic, Lab Reference Library: Free T3 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/free-t3/)
32. <a id="ref-32"></a>Lamkin Clinic, Lab Reference Library: Free T4 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/free-t4/)
33. <a id="ref-33"></a>Lamkin Clinic, Lab Reference Library: TSH (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/tsh/)
34. <a id="ref-34"></a>Mayo Clinic Laboratories, Testosterone, Total and Bioavailable, Serum (TTBS) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/80065)
35. <a id="ref-35"></a>Mayo Clinic Laboratories, Estrone, Serum (adult reference values), Tanner stage V · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81418/estrone-serum)
36. <a id="ref-36"></a>Lamkin Clinic, Lab Reference Library: Estradiol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
37. <a id="ref-37"></a>Lamkin Clinic, Lab Reference Library: Estradiol (standard range, follicular phase) · [lamkinclinic.com](https://lamkinclinic.com/estradiol/)
38. <a id="ref-38"></a>Mayo Clinic Laboratories, Follicle-Stimulating Hormone (FSH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602753)
39. <a id="ref-39"></a>Quest Diagnostics, Testosterone Free, Calculation (adult reference range, 18-69 years) · [testdirectory.questdiagnostics.com](https://testdirectory.questdiagnostics.com/test/test-detail/18944/testosterone-free?cc=MASTER)
40. <a id="ref-40"></a>Mayo Clinic Laboratories, Luteinizing Hormone (LH), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/602752)
41. <a id="ref-41"></a>Mayo Clinic Laboratories, Progesterone, Serum (adult reference values) · [mayocliniclabs.com](https://mayocliniclabs.com/test-catalog/overview/8141/progesterone-serum)
42. <a id="ref-42"></a>Lamkin Clinic, Lab Reference Library: SHBG (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/shbg/)
43. <a id="ref-43"></a>Lamkin Clinic, Lab Reference Library: Total Testosterone (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/total-testosterone/)
44. <a id="ref-44"></a>MedlinePlus (US National Library of Medicine), Testosterone test · [medlineplus.gov](https://medlineplus.gov/ency/article/003707.htm)
45. <a id="ref-45"></a>Lamkin Clinic, Lab Reference Library: Cortisol (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/cortisol/)
46. <a id="ref-46"></a>Mayo Clinic Laboratories, Dehydroepiandrosterone (DHEA), Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/81405/dehydroepiandrosterone-dhea-serum)
47. <a id="ref-47"></a>Lamkin Clinic, Lab Reference Library: DHEA-S (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/dhea-s/)
48. <a id="ref-48"></a>Lamkin Clinic, Lab Reference Library: IGF-1 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/igf-1/)
49. <a id="ref-49"></a>Holick 2011/2024 Endocrine Society (preferred 40-60 ng/mL); SBEM/SPBC 2020 (ideal 30-60, do not exceed 60); Quest (40-60 optimal) · [doi.org](https://doi.org/10.1210/jc.2011-0385) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC10522078/) · [questdiagnostics.com](https://www.questdiagnostics.com/content/dam/corporate/unrestricted/documents/other/coverage-and-coding/Clinical_Focus_Vitamin_D_Aid_(002).pdf)
50. <a id="ref-50"></a>Lamkin Clinic, Lab Reference Library: Vitamin B12 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/vitamin-b12/)
51. <a id="ref-51"></a>Mayo Clinic Laboratories, Vitamin B6 Profile, Plasma (pyridoxal 5-phosphate) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/42360)
52. <a id="ref-52"></a>Lamkin Clinic, Lab Reference Library: CoQ10 (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/coq10/)
53. <a id="ref-53"></a>Lamkin Clinic, Lab Reference Library: Folate (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/folate/)
54. <a id="ref-54"></a>Lamkin Clinic, Lab Reference Library: Homocysteine (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/homocysteine/)
55. <a id="ref-55"></a>WHO red blood cell folate threshold for neural tube defect prevention, as applied in Am J Clin Nutr 2019;109(5):1452-1461 · [PubMed 31005964](https://pubmed.ncbi.nlm.nih.gov/31005964/)
56. <a id="ref-56"></a>Rupa Health, Optimal Ranges (Access Medical Labs column) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
57. <a id="ref-57"></a>Lamkin Clinic, Lab Reference Library: Copper (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/copper/)
58. <a id="ref-58"></a>WHO 2013, urinary iodine concentration criteria for assessing iodine nutrition · [who.int](https://who.int/data/nutrition/nlis/info/iodine-deficiency) · [who.int](https://who.int/publications/i/item/WHO-NMH-NHD-EPG-13.1)
59. <a id="ref-59"></a>CKD Prognosis Consortium meta-analysis (lowest all-cause mortality 4.0-4.5 mmol/L; PMC5930249) · [PMC5930249](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5930249/)
60. <a id="ref-60"></a>MaGNet 2022 (0.85-0.95 mmol/L = 2.07-2.31 mg/dL; Rosanoff et al., Eur J Nutr); Rotterdam Study (lowest risk 1.97-2.14 mg/dL; Kieboom 2016 JAHA) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9186275/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC4859391/)
61. <a id="ref-61"></a>Rupa Health, Optimal Ranges (Labcorp column; Access Medical Labs and Boston Heart agree) · [rupahealth.com](https://www.rupahealth.com/optimal-ranges)
62. <a id="ref-62"></a>Hayward et al. 2017, PLoS One: U-shaped relationship between serum phosphate and cardiovascular risk (lowest event frequency at phosphate 1.01-1.25 mmol/L) · [journals.plos.org](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0184774)
63. <a id="ref-63"></a>Lamkin Clinic, Lab Reference Library: Selenium (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/selenium/)
64. <a id="ref-64"></a>Lamkin Clinic, Lab Reference Library: Zinc (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/zinc/)
65. <a id="ref-65"></a>Lamkin Clinic, Lab Reference Library: Iron (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/iron/)
66. <a id="ref-66"></a>Lamkin Clinic, Lab Reference Library: Ferritin (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/ferritin/)
67. <a id="ref-67"></a>Mayo Clinic Laboratories, Transferrin, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/34623)
68. <a id="ref-68"></a>Lamkin Clinic, Lab Reference Library: TIBC (standard range) · [lamkinclinic.com](https://lamkinclinic.com/tibc/)
69. <a id="ref-69"></a>OmegaQuant Analytics, Omega-3 Index Complete report (reference ranges cover about 99% of US adults) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
70. <a id="ref-70"></a>Simopoulos 2002 (Omega-6:3 ratio) (<4:1 optimal) · [PubMed 12442909](https://pubmed.ncbi.nlm.nih.gov/12442909/)
71. <a id="ref-71"></a>Harris & von Schacky (Omega-3 Index risk zones); OmegaQuant Analytics desirable range · [PubMed 18541601](https://pubmed.ncbi.nlm.nih.gov/18541601/) · [PubMed 15208005](https://pubmed.ncbi.nlm.nih.gov/15208005/) · [cdn.shopify.com](https://cdn.shopify.com/s/files/1/0400/2273/files/Omega_Quant_Complete.pdf)
72. <a id="ref-72"></a>Mayo Clinic Laboratories, Complete Blood Cell Count (CBC) with Differential, Blood (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/9109)
73. <a id="ref-73"></a>Ni et al. 2024, Front Public Health: hemoglobin levels and cause-specific and all-cause mortality among older adults (Shenzhen Healthy Ageing Research) · [frontiersin.org](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2024.1435283/full)
74. <a id="ref-74"></a>MedlinePlus (US National Library of Medicine), Complete blood count · [medlineplus.gov](https://medlineplus.gov/ency/article/003642.htm)
75. <a id="ref-75"></a>Tonelli et al. 2019, PLoS One: red cell distribution width and clinical outcomes in 3.16 million Alberta adults · [PubMed 30865651](https://pubmed.ncbi.nlm.nih.gov/30865651/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6415845/)
76. <a id="ref-76"></a>Baltimore Longitudinal Study of Aging (lowest mortality 3.5-6.0 x10^3/uL; PMC2646088) · [PMC2646088](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2646088/)
77. <a id="ref-77"></a>Catalona et al. 1998, JAMA: use of the percentage of free PSA to enhance differentiation of prostate cancer from benign disease · [PubMed 9605898](https://pubmed.ncbi.nlm.nih.gov/9605898/)
78. <a id="ref-78"></a>Oesterling et al. 1995, J Urol: age-specific reference ranges for free, complexed and total PSA (95th percentile) · [PubMed 7543605](https://pubmed.ncbi.nlm.nih.gov/7543605/)
79. <a id="ref-79"></a>Oesterling et al. 1993, JAMA: age-specific reference ranges for serum PSA (Olmsted County, 95th percentile) · [PubMed 7688054](https://pubmed.ncbi.nlm.nih.gov/7688054/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC11060750/)
80. <a id="ref-80"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB) (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183)
81. <a id="ref-81"></a>Mayo Clinic Laboratories, Nickel, Serum (adult reference values) · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/8622)
82. <a id="ref-82"></a>Mayo Clinic Laboratories, Heavy Metals Screen with Demographics, Blood (HMDB); Lanphear et al. 2018, Lancet Public Health · [mayocliniclabs.com](https://www.mayocliniclabs.com/test-catalog/overview/39183) · [PubMed 29544878](https://pubmed.ncbi.nlm.nih.gov/29544878/)
83. <a id="ref-83"></a>Matthews et al. 1985, Diabetologia (HOMA model); Sama et al. 2021, PMC8693111 (mg/dL formula) · [PubMed 3899825](https://pubmed.ncbi.nlm.nih.gov/3899825/) · [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC8693111/)
84. <a id="ref-84"></a>Lamkin Clinic, Lab Reference Library: HOMA-IR (functional medicine optimal range) · [lamkinclinic.com](https://lamkinclinic.com/homa-ir/)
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
