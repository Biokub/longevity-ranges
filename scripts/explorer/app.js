(() => {
  "use strict";

  const DATA = JSON.parse(document.getElementById("explorer-data").textContent);
  const STORAGE_KEY = "longevity-ranges-explorer-v1";

  const categoryById = new Map(DATA.categories.map((c, index) => [c.id, { ...c, order: index }]));
  const populationById = new Map(DATA.populations.map((p) => [p.id, p]));
  const KIND_ORDER = { biomarker: 0, metric: 1, calculation: 2 };
  const BASIS_RANK = { longevity: 0, functional: 1, "lab-reference": 2 };
  const LANG_KEY = "longevity-ranges-explorer-lang";
  const I18N = {
    en: {
      language: "Language",
      title: "Explorer",
      tabExplore: "Explore",
      tabPanel: "My results",
      profile: "Your profile",
      sex: "Sex",
      notSet: "Not set",
      male: "Male",
      female: "Female",
      age: "Age",
      years: "years",
      ancestry: "Ancestry",
      ancestryDefault: "Not set (default)",
      profileHint: "Used to pick the matching sex, age and ancestry row. Stored in this browser only.",
      search: "Search",
      searchPlaceholder: "Name, abbreviation, id, LOINC, category…",
      kind: "Kind",
      allKinds: "All kinds",
      kindsBiomarker: "Biomarkers",
      kindsMetric: "Longevity metrics",
      kindsCalculation: "Calculations",
      category: "Category",
      allCategories: "All categories",
      basis: "Basis",
      allBases: "All bases",
      basisLongevity: "Longevity",
      basisFunctional: "Functional",
      basisLab: "Lab reference",
      applicable: "Applicable to my profile",
      clear: "Clear",
      addLabel: "Add a biomarker, metric or calculation",
      addPlaceholder: "Type a name, abbreviation, id or LOINC…",
      group: "Group",
      groupStatus: "Status / priority",
      groupCategory: "Category",
      clearAll: "Clear all",
      honesty:
        "Status compares each measured value with the published optimal range for your profile. The dataset has no population standard deviations or risk model, so no z-score or hazard ratio is computed. Distances are shown in the entry's own units.",
      footer: "Educational reference for adults. Not medical advice. Data CC BY 4.0 · Code MIT",
      sourceRepo: "Source repository",
      tabApi: "MCP & API",
      apiEyebrow: "For developers",
      apiTitle: "MCP & API",
      apiIntro: "The same dataset, served by Biokub as an MCP server for AI assistants and a public REST API. Read-only, no key or sign-up needed.",
      apiDocs: "Full documentation",
      apiRestTitle: "REST API",
      apiRestText: "Search entries, resolve the range for a sex, age and ancestry profile, classify a value and evaluate derived calculations.",
      apiMcpTitle: "MCP server",
      apiMcpText: "Streamable HTTP, stateless, no authentication. Add it to any MCP client (Claude, Cursor, etc.) to query the ranges from an assistant.",
      apiExample: "Example",
      apiConfig: "Client configuration",
      apiTools: "Read-only tools",
      apiEndpoints: "REST endpoints",
      epMeta: "Dataset metadata: version, license, disclaimer, counts, categories, populations",
      epDataset: "The complete dataset JSON",
      epBiomarkers: "Biomarker and longevity-metric summaries",
      epBiomarker: "One entry and the range matching the profile",
      epClassify: "Classifies a measured value: optimal, borderline, abnormal, outside_optimal or unresolved",
      epCalcs: "Derived-calculation summaries",
      epCalc: "One calculation with inputs, formula, sources and resolved range",
      epEvaluate: "Computes a calculation from supplied inputs",
      apiIdNote: ":id accepts the kebab id or the UPPER_SNAKE code (apob or APO_B). A missing sex, age or ancestry only matches unisex, unbounded or default rows.",
      apiLimits: "Limits: 120 requests per minute per IP for REST, 60 for MCP. Reads are cached for 5 minutes. The API serves the dataset version deployed on Biokub's backend, reported by the metadata endpoint. Educational reference, not medical advice.",
      copy: "Copy",
      toastCopied: "Copied",
      disclaimer: "Educational reference for adults. Not medical advice.",
      datasetMeta: "dataset v{version}",
      kindBiomarker: "Biomarker",
      kindMetric: "Longevity metric",
      kindCalculation: "Calculation",
      statusBelow: "Below optimal",
      statusWithin: "Within optimal",
      statusAbove: "Above optimal",
      statusElite: "Elite",
      eliteSource: "Elite target source",
      statusBorderline: "Borderline",
      statusAbnormal: "Abnormal",
      notEvaluated: "Not evaluated",
      noValue: "No value",
      allAdults: "All adults",
      men: "Men",
      women: "Women",
      all: "All",
      ageUnit: "y",
      source: "Source",
      formulaSource: "Formula source",
      thresholdSource: "Threshold source",
      accessed: "Accessed {date}",
      reasonSex: "Set your sex to match a sex-specific range.",
      reasonAncestry: "Set your ancestry to match an ancestry-specific range.",
      reasonNoRange: "No published range applies to this profile.",
      reasonAge: "Set your age to choose the matching age band.",
      reasonAgeUncovered: "No published range covers age {age}.",
      reasonMultiple: "Multiple ranges match; refine your profile.",
      reasonUnknown: "Unknown entry.",
      belowLower: "{delta} {unit} below the lower bound ({range} {unit})",
      aboveUpper: "{delta} {unit} above the upper bound ({range} {unit})",
      insideAboveLower: "{delta} {unit} above the lower bound",
      insideBelowUpper: "{delta} {unit} below the upper bound",
      insideRange: "Inside range",
      computedUsed: "Computed from your values: {value}. The value you typed is used instead.",
      computedOverride: "Computed from your values: {value}. Type a value to override it.",
      formulaUndefined: "The formula is undefined for these values (for example the log of 0).",
      valuesFor: "values for {names}",
      needAge: "your age",
      needSex: "your sex",
      inProfile: "{list} in the profile",
      and: "and",
      toCompute: "To compute it from your results, add {parts}.",
      addMissing: "Add missing inputs",
      target: "Target",
      siTarget: "SI target",
      appliesTo: "Applies to",
      enterValue: "Enter a measured value in {unit}.",
      formula: "Formula",
      inputs: "Inputs",
      demographics: "Demographics",
      sexCode: "sex (1 = male, 0 = female)",
      ageYears: "age (years)",
      interpretation: "Interpretation",
      unit: "unit",
      siUnit: "SI unit",
      addToPanel: "+ Add to my results",
      forProfile: "For your profile:",
      noProfileMatch: "No range matches your profile: {reason}",
      resultCount: "{shown} of {total} entries shown",
      viewGraph: "Graph",
      viewList: "List",
      graphCount: "{shown} of {total} nodes",
      legendBiomarker: "Biomarker",
      legendMetric: "Longevity metric",
      legendCalc: "Calculation",
      legendLink: "Calculation input",
      legendResolved: "Range resolved for your profile",
      legendUnresolved: "Not resolved for your profile",
      legendValue: "Your value: in range / out of range",
      inputsOf: "Inputs",
      usedIn: "Used in",
      connections: "Connections",
      rangesCount: "{count} ranges",
      oneRange: "1 range",
      clickForDetails: "Click for sources",
      profileNote: "Profile: {profile}",
      applicableOnly: "applicable only",
      matchHighlighted: "matching range highlighted",
      setProfileToFilter: "Set a profile above to filter entries applicable to you",
      noResults: "No entries match these filters.",
      ageYearsShort: "age {age}",
      trackedEntries: "Tracked entries",
      groupOut: "Needs attention · outside optimal range",
      groupUnresolved: "Not evaluated · profile or range not resolved",
      groupNoValue: "No value entered",
      groupWithin: "Within optimal range",
      panelEmpty: "No values tracked yet. Search above to add a biomarker, longevity metric or derived calculation.",
      measured: "Measured",
      remove: "Remove",
      toastAlready: "Already in my results",
      toastAdded: "Added to my results",
      comboNone: "No matching entries",
      inPanel: "In my results",
      toastAddedInputs: "Added {count} input(s)",
      toastRemoved: "Removed from my results",
      confirmClear: "Remove all entries from your results? This cannot be undone.",
      toastCleared: "Results cleared",
      englishOnly: "",
      direction: "Direction",
      directionLower: "Lower is better",
      directionHigher: "Higher is better",
      directionRange: "Aim for the range",
      directionU: "U-shaped: risk rises on both sides",
      specimen: "Specimen",
      specimenSerum: "serum",
      specimenPlasma: "plasma",
      specimenWholeBlood: "whole blood",
      specimenRbc: "red blood cells",
      specimenUrine: "urine",
      specimenSaliva: "saliva",
      specimenInterstitial: "interstitial fluid",
      or: "or",
      fasting: "Fasting",
      fastingRequired: "required",
      fastingMaybe: "may be required",
      fastingAtLeast: "at least {hours} h",
      sourceLink: "source",
      alsoReportedAs: "Also reported as",
      whatYouNeed: "What you need",
      formulaAndSource: "Formula and source",
      addWithInputs: "+ Add with its {count} inputs",
      toastAddedWithInputs: "{name} and its inputs added to my results",
      yourAge: "your age (profile)",
      tabPheno: "PhenoAge",
      phenoEyebrow: "Biological age",
      phenoTitle: "PhenoAge",
      phenoText: "Levine's PhenoAge estimates a biological age from 9 routine blood tests and your age. Enter the values from a recent blood test; the result is computed in this browser and nothing is sent.",
      phenoTests: "The 9 blood tests, usually in a standard check-up",
      phenoAgeHint: "Add your age in the profile above.",
      phenoShared: "Values entered here also appear in My results.",
      phenoDetails: "See the formula and sources",
      phenoResultTitle: "Your PhenoAge",
      phenoYears: "{value} years",
      phenoYounger: "{value} years younger than your age ({age})",
      phenoOlder: "{value} years older than your age ({age})",
      phenoSame: "Same as your age ({age})",
      phenoAdvanceOnly: "Gap with chronological age: {value} years. Add your age in the profile to see your phenotypic age.",
      phenoProgress: "{have} of {total} blood tests entered",
      phenoMissing: "Missing: {list}",
      phenoSource: "Levine et al. 2018. Educational estimate, not a diagnosis.",
    },
    fr: {
      language: "Langue",
      title: "Explorateur",
      tabExplore: "Explorer",
      tabPanel: "Mes résultats",
      profile: "Votre profil",
      sex: "Sexe",
      notSet: "Non renseigné",
      male: "Homme",
      female: "Femme",
      age: "Âge",
      years: "ans",
      ancestry: "Ascendance",
      ancestryDefault: "Non renseignée (par défaut)",
      profileHint: "Sert à choisir la ligne qui correspond au sexe, à l'âge et à l'ascendance. Enregistré uniquement dans ce navigateur.",
      search: "Rechercher",
      searchPlaceholder: "Nom, abréviation, id, LOINC, catégorie…",
      kind: "Type",
      allKinds: "Tous les types",
      kindsBiomarker: "Biomarqueurs",
      kindsMetric: "Indicateurs de longévité",
      kindsCalculation: "Calculs",
      category: "Catégorie",
      allCategories: "Toutes les catégories",
      basis: "Fondement",
      allBases: "Tous les fondements",
      basisLongevity: "Longévité",
      basisFunctional: "Fonctionnel",
      basisLab: "Référence labo",
      applicable: "Applicable à mon profil",
      clear: "Effacer",
      addLabel: "Ajouter un biomarqueur, un indicateur ou un calcul",
      addPlaceholder: "Nom, abréviation, id ou LOINC…",
      group: "Grouper",
      groupStatus: "Statut / priorité",
      groupCategory: "Catégorie",
      clearAll: "Tout effacer",
      honesty:
        "Le statut compare chaque valeur mesurée à la plage optimale publiée pour votre profil. Le jeu de données ne contient ni écart-type de population ni modèle de risque : aucun z-score ni hazard ratio n'est calculé. Les écarts sont exprimés dans l'unité de chaque entrée.",
      footer: "Référence éducative pour adultes. Ne constitue pas un avis médical. Données CC BY 4.0 · Code MIT",
      sourceRepo: "Dépôt source",
      tabApi: "MCP et API",
      apiEyebrow: "Pour les développeurs",
      apiTitle: "MCP et API",
      apiIntro: "Le même jeu de données, servi par Biokub via un serveur MCP pour les assistants IA et une API REST publique. Lecture seule, sans clé ni inscription.",
      apiDocs: "Documentation complète",
      apiRestTitle: "API REST",
      apiRestText: "Rechercher des entrées, obtenir la plage adaptée à un profil (sexe, âge, ascendance), classer une valeur et évaluer les calculs dérivés.",
      apiMcpTitle: "Serveur MCP",
      apiMcpText: "Streamable HTTP, sans état, sans authentification. Ajoutez-le à n'importe quel client MCP (Claude, Cursor, etc.) pour interroger les plages depuis un assistant.",
      apiExample: "Exemple",
      apiConfig: "Configuration du client",
      apiTools: "Outils en lecture seule",
      apiEndpoints: "Endpoints REST",
      epMeta: "Métadonnées : version, licence, avertissement, compteurs, catégories, populations",
      epDataset: "Le jeu de données JSON complet",
      epBiomarkers: "Résumés des biomarqueurs et indicateurs de longévité",
      epBiomarker: "Une entrée et la plage correspondant au profil",
      epClassify: "Classe une valeur mesurée : optimal, borderline, abnormal, outside_optimal ou unresolved",
      epCalcs: "Résumés des calculs dérivés",
      epCalc: "Un calcul avec ses entrées, sa formule, ses sources et sa plage",
      epEvaluate: "Calcule un résultat à partir des entrées fournies",
      apiIdNote: ":id accepte l'id kebab ou le code UPPER_SNAKE (apob ou APO_B). Sans sexe, âge ou ascendance, seules les lignes unisexes, sans borne d'âge ou par défaut s'appliquent.",
      apiLimits: "Limites : 120 requêtes par minute et par IP pour REST, 60 pour MCP. Les lectures sont mises en cache 5 minutes. L'API sert la version du jeu de données déployée sur le backend Biokub, indiquée par l'endpoint de métadonnées. Référence éducative, pas un avis médical.",
      copy: "Copier",
      toastCopied: "Copié",
      disclaimer: "Référence éducative pour adultes. Ne constitue pas un avis médical.",
      datasetMeta: "données v{version}",
      kindBiomarker: "Biomarqueur",
      kindMetric: "Indicateur de longévité",
      kindCalculation: "Calcul",
      statusBelow: "Sous l'optimal",
      statusWithin: "Dans l'optimal",
      statusAbove: "Au-dessus de l'optimal",
      statusElite: "Élite",
      eliteSource: "Source de la cible élite",
      statusBorderline: "Limite",
      statusAbnormal: "Anormal",
      notEvaluated: "Non évalué",
      noValue: "Sans valeur",
      allAdults: "Tous les adultes",
      men: "Hommes",
      women: "Femmes",
      all: "Tous",
      ageUnit: "ans",
      source: "Source",
      formulaSource: "Source de la formule",
      thresholdSource: "Source du seuil",
      accessed: "Consulté le {date}",
      reasonSex: "Renseignez votre sexe pour appliquer une plage propre au sexe.",
      reasonAncestry: "Renseignez votre ascendance pour appliquer une plage propre à l'ascendance.",
      reasonNoRange: "Aucune plage publiée ne s'applique à ce profil.",
      reasonAge: "Renseignez votre âge pour choisir la tranche d'âge correspondante.",
      reasonAgeUncovered: "Aucune plage publiée ne couvre l'âge de {age} ans.",
      reasonMultiple: "Plusieurs plages correspondent ; précisez votre profil.",
      reasonUnknown: "Entrée inconnue.",
      belowLower: "{delta} {unit} sous la borne basse ({range} {unit})",
      aboveUpper: "{delta} {unit} au-dessus de la borne haute ({range} {unit})",
      insideAboveLower: "{delta} {unit} au-dessus de la borne basse",
      insideBelowUpper: "{delta} {unit} sous la borne haute",
      insideRange: "Dans la plage",
      computedUsed: "Calculé à partir de vos valeurs : {value}. La valeur saisie est utilisée à la place.",
      computedOverride: "Calculé à partir de vos valeurs : {value}. Saisissez une valeur pour le remplacer.",
      formulaUndefined: "La formule n'est pas définie pour ces valeurs (par exemple le log de 0).",
      valuesFor: "des valeurs pour {names}",
      needAge: "votre âge",
      needSex: "votre sexe",
      inProfile: "{list} dans le profil",
      and: "et",
      toCompute: "Pour le calculer à partir de vos résultats, ajoutez {parts}.",
      addMissing: "Ajouter les valeurs manquantes",
      target: "Cible",
      siTarget: "Cible SI",
      appliesTo: "S'applique à",
      enterValue: "Saisissez une valeur mesurée en {unit}.",
      formula: "Formule",
      inputs: "Entrées",
      demographics: "Données démographiques",
      sexCode: "sexe (1 = homme, 0 = femme)",
      ageYears: "âge (années)",
      interpretation: "Interprétation",
      unit: "unité",
      siUnit: "unité SI",
      addToPanel: "+ Ajouter à mes résultats",
      forProfile: "Pour votre profil :",
      noProfileMatch: "Aucune plage ne correspond à votre profil : {reason}",
      resultCount: "{shown} entrées affichées sur {total}",
      viewGraph: "Graphe",
      viewList: "Liste",
      graphCount: "{shown} nœuds sur {total}",
      legendBiomarker: "Biomarqueur",
      legendMetric: "Métrique de longévité",
      legendCalc: "Calcul",
      legendLink: "Entrée de calcul",
      legendResolved: "Plage résolue pour votre profil",
      legendUnresolved: "Non résolue pour votre profil",
      legendValue: "Votre valeur : dans la plage / hors plage",
      inputsOf: "Entrées",
      usedIn: "Utilisé dans",
      connections: "Connexions",
      rangesCount: "{count} plages",
      oneRange: "1 plage",
      clickForDetails: "Cliquer pour les sources",
      profileNote: "Profil : {profile}",
      applicableOnly: "applicables uniquement",
      matchHighlighted: "plage correspondante mise en évidence",
      setProfileToFilter: "Renseignez un profil ci-dessus pour filtrer les entrées qui vous concernent",
      noResults: "Aucune entrée ne correspond à ces filtres.",
      ageYearsShort: "{age} ans",
      trackedEntries: "Entrées suivies",
      groupOut: "À surveiller · hors de la plage optimale",
      groupUnresolved: "Non évalué · profil ou plage non résolu",
      groupNoValue: "Aucune valeur saisie",
      groupWithin: "Dans la plage optimale",
      panelEmpty: "Aucune valeur suivie pour l'instant. Recherchez ci-dessus pour ajouter un biomarqueur, un indicateur de longévité ou un calcul dérivé.",
      measured: "Mesuré",
      remove: "Retirer",
      toastAlready: "Déjà dans mes résultats",
      toastAdded: "Ajouté à mes résultats",
      comboNone: "Aucune entrée correspondante",
      inPanel: "Dans mes résultats",
      toastAddedInputs: "{count} valeur(s) ajoutée(s)",
      toastRemoved: "Retiré de mes résultats",
      confirmClear: "Retirer toutes les entrées de vos résultats ? Cette action est irréversible.",
      toastCleared: "Résultats vidés",
      englishOnly: "Texte source en anglais",
      direction: "Sens",
      directionLower: "Plus bas, c'est mieux",
      directionHigher: "Plus haut, c'est mieux",
      directionRange: "Viser la plage",
      directionU: "En U : le risque augmente des deux côtés",
      specimen: "Échantillon",
      specimenSerum: "sérum",
      specimenPlasma: "plasma",
      specimenWholeBlood: "sang total",
      specimenRbc: "globules rouges",
      specimenUrine: "urine",
      specimenSaliva: "salive",
      specimenInterstitial: "liquide interstitiel",
      or: "ou",
      fasting: "Jeûne",
      fastingRequired: "requis",
      fastingMaybe: "parfois requis",
      fastingAtLeast: "au moins {hours} h",
      sourceLink: "source",
      alsoReportedAs: "Aussi appelé",
      whatYouNeed: "Ce qu'il faut",
      formulaAndSource: "Formule et source",
      addWithInputs: "+ Ajouter avec ses {count} entrées",
      toastAddedWithInputs: "{name} et ses entrées ajoutés à mes résultats",
      yourAge: "votre âge (profil)",
      tabPheno: "PhenoAge",
      phenoEyebrow: "Âge biologique",
      phenoTitle: "PhenoAge",
      phenoText: "Le PhenoAge de Levine estime un âge biologique à partir de 9 analyses de sang courantes et de votre âge. Saisissez les valeurs d'une prise de sang récente ; le calcul se fait dans ce navigateur et rien n'est envoyé.",
      phenoTests: "Les 9 analyses, présentes dans un bilan sanguin standard",
      phenoAgeHint: "Renseignez aussi votre âge dans le profil ci-dessus.",
      phenoShared: "Les valeurs saisies ici apparaissent aussi dans Mes résultats.",
      phenoDetails: "Voir la formule et les sources",
      phenoResultTitle: "Votre PhenoAge",
      phenoYears: "{value} ans",
      phenoYounger: "{value} ans de moins que votre âge ({age} ans)",
      phenoOlder: "{value} ans de plus que votre âge ({age} ans)",
      phenoSame: "Identique à votre âge ({age} ans)",
      phenoAdvanceOnly: "Écart avec l'âge chronologique : {value} ans. Renseignez votre âge dans le profil pour voir votre âge phénotypique.",
      phenoProgress: "{have} analyses saisies sur {total}",
      phenoMissing: "Manquantes : {list}",
      phenoSource: "Levine et al. 2018. Estimation éducative, pas un diagnostic.",
    },
  };

  function initialLang() {
    try {
      const fromUrl = new URLSearchParams(location.search).get("lang");
      if (fromUrl === "en" || fromUrl === "fr") return fromUrl;
    } catch {
      // ignore malformed URLs
    }
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === "en" || stored === "fr") return stored;
    } catch {
      // localStorage can be unavailable in private or file contexts
    }
    return /^fr\b/i.test(navigator.language || "") ? "fr" : "en";
  }

  let lang = initialLang();

  // Translates a UI string; {name} placeholders are filled from vars (not escaped).
  function t(key, vars) {
    const template = I18N[lang][key] ?? I18N.en[key] ?? key;
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
  }

  // Picks the active language from a bilingual { en, fr } data field.
  function loc(field) {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || "";
  }

  // The full name under the abbreviation, unless it only repeats it (for example Galectin-3).
  function entryNameHtml(entry) {
    const name = loc(entry.name);
    if (normalizeText(name) === normalizeText(entry.abbreviation)) return "";
    return ` <span class="entry-name">${esc(name)}</span>`;
  }

  function kindLabel(kind) {
    return t({ biomarker: "kindBiomarker", metric: "kindMetric", calculation: "kindCalculation" }[kind] || kind);
  }

  function basisLabel(basis) {
    return t({ longevity: "basisLongevity", functional: "basisFunctional", "lab-reference": "basisLab" }[basis] || basis);
  }

  function statusLabel(status) {
    return t({ below: "statusBelow", within: "statusWithin", above: "statusAbove" }[status]);
  }

  // Free-text dataset fields (descriptions, notes, citations, quotes) exist in English only.
  function enAttr() {
    return lang === "en" ? "" : ' lang="en"';
  }

  const ENTRIES = [];
  for (const b of DATA.biomarkers) {
    ENTRIES.push({ ...b, kind: categoryById.get(b.category)?.kind || "biomarker" });
  }
  for (const c of DATA.calculations) {
    ENTRIES.push({ ...c, kind: "calculation" });
  }
  ENTRIES.sort((a, b) => {
    const catA = categoryById.get(a.category)?.order ?? 99;
    const catB = categoryById.get(b.category)?.order ?? 99;
    if (catA !== catB) return catA - catB;
    if (KIND_ORDER[a.kind] !== KIND_ORDER[b.kind]) return KIND_ORDER[a.kind] - KIND_ORDER[b.kind];
    return a.abbreviation.localeCompare(b.abbreviation, "en", { sensitivity: "base" });
  });
  const entryById = new Map(ENTRIES.map((e) => [e.id, e]));
  const CALC_FUNCTIONS = window.LONGEVITY_RANGES_CALCULATIONS || {};

  function normalizeText(value) {
    return String(value ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  for (const entry of ENTRIES) {
    const cat = categoryById.get(entry.category);
    entry.searchText = normalizeText(
      [
        entry.id,
        entry.code,
        entry.abbreviation,
        entry.name?.en,
        entry.name?.fr,
        entry.loinc,
        entry.kind,
        I18N.en[{ biomarker: "kindBiomarker", metric: "kindMetric", calculation: "kindCalculation" }[entry.kind]],
        I18N.fr[{ biomarker: "kindBiomarker", metric: "kindMetric", calculation: "kindCalculation" }[entry.kind]],
        entry.category,
        cat?.name?.en,
        cat?.name?.fr,
        entry.description,
        ...(entry.aliases?.en || []),
        ...(entry.aliases?.fr || []),
      ]
        .filter(Boolean)
        .join(" "),
    );
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNum(value) {
    return Number.isFinite(value) ? String(value) : "";
  }

  function formatDelta(value) {
    if (!Number.isFinite(value)) return "";
    const rounded = Number(value.toPrecision(6));
    return String(rounded);
  }

  function formatOpt(optimal) {
    const { min, max } = optimal;
    if ((min === null || min === 0) && max !== null) return `≤ ${formatNum(max)}`;
    if (max === null && min !== null) return `≥ ${formatNum(min)}`;
    return `${formatNum(min)} – ${formatNum(max)}`;
  }

  function formatAge(age) {
    const { min, max } = age;
    if (min === null && max === null) return "";
    const unit = t("ageUnit");
    if (min === null) return `≤ ${max} ${unit}`;
    if (max === null) return `${min}+ ${unit}`;
    return `${min}–${max} ${unit}`;
  }

  function appliesTo(range) {
    const sex = { all: t("allAdults"), male: t("men"), female: t("women") }[range.sex] || range.sex;
    const age = formatAge(range.age);
    let base;
    if (!age) base = sex;
    else base = `${range.sex === "all" ? t("all") : sex}, ${age}`;
    const ancestryId = range.ancestry || "all";
    if (ancestryId === "all") return base;
    const pop = populationById.get(ancestryId);
    return `${pop ? loc(pop.name) : ancestryId} · ${base}`;
  }

  function basisBadge(basis) {
    return `<span class="badge basis-${esc(basis)}">${esc(basisLabel(basis))}</span>`;
  }

  function urlLabel(url) {
    let match = url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/);
    if (match) return `PubMed ${match[1]}`;
    match = url.match(/\/pmc\/articles\/(PMC\d+)/);
    if (match) return match[1];
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }

  function linksHtml(urls) {
    if (!urls || !urls.length) return "";
    return urls
      .map(
        (url) =>
          `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(urlLabel(url))}</a>`,
      )
      .join(" · ");
  }

  function sourceBlock(source, label) {
    return `<div class="source">
  <div class="source-line">
    <span class="citation"><strong>${esc(label || t("source"))}</strong> <span${enAttr()}>${esc(source.citation)}</span></span>
    <span class="source-links">${linksHtml(source.urls)}</span>
    <span class="accessed">${esc(t("accessed", { date: source.accessed }))}</span>
  </div>
  <blockquote class="quote"${enAttr()}>${esc(source.quote)}</blockquote>
</div>`;
  }

  function makeDefaultState() {
    return { profile: { sex: "", age: "", ancestry: "" }, entries: {}, groupMode: "status" };
  }

  function sanitizeState(raw) {
    const state = makeDefaultState();
    if (!raw || typeof raw !== "object") return state;
    const profile = raw.profile && typeof raw.profile === "object" ? raw.profile : {};
    state.profile.sex = profile.sex === "male" || profile.sex === "female" ? profile.sex : "";
    if (typeof profile.age === "number" || typeof profile.age === "string") {
      state.profile.age = String(profile.age);
    }
    state.profile.ancestry =
      typeof profile.ancestry === "string" &&
      profile.ancestry !== "all" &&
      populationById.has(profile.ancestry)
        ? profile.ancestry
        : "";
    if (raw.entries && typeof raw.entries === "object") {
      for (const [id, record] of Object.entries(raw.entries)) {
        if (!entryById.has(id)) continue;
        const value = record && typeof record === "object" ? record.value : record;
        state.entries[id] = {
          value: typeof value === "number" && Number.isFinite(value) ? value : null,
        };
      }
    }
    if (raw.groupMode === "status" || raw.groupMode === "category") {
      state.groupMode = raw.groupMode;
    }
    return state;
  }

  function loadStoredState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? sanitizeState(JSON.parse(raw)) : makeDefaultState();
    } catch {
      return makeDefaultState();
    }
  }

  let state = loadStoredState();

  // Sharing was removed: drop any panel data left in the address bar by an old share link.
  if (/^#panel=/.test(location.hash || "")) {
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {
      location.hash = "";
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage can be unavailable in private or file contexts
    }
  }

  function profileAge() {
    const raw = state.profile.age;
    if (raw === "" || raw === null || raw === undefined) return null;
    const age = Number(raw);
    return Number.isFinite(age) ? age : null;
  }

  function profileForResolve() {
    return {
      sex: state.profile.sex || "",
      age: profileAge(),
      ancestry: state.profile.ancestry || "all",
    };
  }

  function profileHasAny() {
    return Boolean(state.profile.sex) || profileAge() !== null || Boolean(state.profile.ancestry);
  }

  function describeProfile() {
    const parts = [];
    if (state.profile.sex) parts.push(t(state.profile.sex === "male" ? "male" : "female"));
    const age = profileAge();
    if (age !== null) parts.push(t("ageYearsShort", { age }));
    if (state.profile.ancestry) {
      const pop = populationById.get(state.profile.ancestry);
      parts.push(pop ? loc(pop.name) : state.profile.ancestry);
    }
    return parts.join(", ");
  }

  function resolveEntry(entry, profile) {
    const sex = profile.sex || "";
    const age = profile.age;
    const ancestry = profile.ancestry || "all";
    const base = entry.ranges.filter((range) => {
      if (range.sex !== "all" && range.sex !== sex) return false;
      const rangeAncestry = range.ancestry || "all";
      if (rangeAncestry !== "all" && rangeAncestry !== ancestry) return false;
      return true;
    });

    if (!base.length) {
      const hasSexSpecific = entry.ranges.some((range) => range.sex !== "all");
      if (!sex && hasSexSpecific) {
        return { ok: false, reason: t("reasonSex"), need: "sex" };
      }
      const hasAncestrySpecific = entry.ranges.some((range) => (range.ancestry || "all") !== "all");
      if (ancestry === "all" && hasAncestrySpecific) {
        return {
          ok: false,
          reason: t("reasonAncestry"),
          need: "ancestry",
        };
      }
      return { ok: false, reason: t("reasonNoRange") };
    }

    let pool;
    if (age === null) {
      const unrestricted = base.filter(
        (range) => range.age.min === null && range.age.max === null,
      );
      if (!unrestricted.length) {
        return { ok: false, reason: t("reasonAge"), need: "age" };
      }
      pool = unrestricted;
    } else {
      pool = base.filter(
        (range) =>
          (range.age.min === null || age >= range.age.min) &&
          (range.age.max === null || age <= range.age.max),
      );
      if (!pool.length) {
        return { ok: false, reason: t("reasonAgeUncovered", { age }) };
      }
    }

    const score = (range) =>
      ((range.ancestry || "all") !== "all" ? 4 : 0) +
      (range.sex !== "all" ? 2 : 0) +
      (range.age.min !== null || range.age.max !== null ? 1 : 0);
    const maxScore = Math.max(...pool.map(score));
    const best = pool.filter((range) => score(range) === maxScore);
    if (best.length > 1) {
      return { ok: false, reason: t("reasonMultiple") };
    }
    return { ok: true, range: best[0] };
  }

  function evaluateValue(entry, value, profile) {
    const missing = value === null || value === undefined || !Number.isFinite(value);
    const resolution = resolveEntry(entry, profile);
    if (missing) {
      return resolution.ok
        ? { kind: "no-value", range: resolution.range }
        : { kind: "no-value", reason: resolution.reason };
    }
    if (!resolution.ok) {
      return { kind: "unresolved", reason: resolution.reason };
    }
    const range = resolution.range;
    const { min, max } = range.optimal;
    let status;
    if (min !== null && value < min) status = "below";
    else if (max !== null && value > max) status = "above";
    else status = "within";

    let distanceText;
    const unit = entry.unit;
    if (status === "below") {
      distanceText = t("belowLower", { delta: formatDelta(min - value), unit, range: formatOpt(range.optimal) });
    } else if (status === "above") {
      distanceText = t("aboveUpper", { delta: formatDelta(value - max), unit, range: formatOpt(range.optimal) });
    } else {
      const parts = [];
      if (min !== null) parts.push(t("insideAboveLower", { delta: formatDelta(value - min), unit }));
      if (max !== null) parts.push(t("insideBelowUpper", { delta: formatDelta(max - value), unit }));
      distanceText = parts.length
        ? `${t("insideRange")}${lang === "fr" ? " : " : ": "}${parts.join(", ")}`
        : t("insideRange");
    }
    return { kind: "evaluated", status, tier: tierOf(range, value), range, distanceText };
  }

  // Mirrors tierOf in scripts/lib.ts: elite = inside the stricter elite bounds; borderline = outside optimal but not past a sourced abnormal threshold.
  function tierOf(range, value) {
    const inside = (b) => (b.min === null || value >= b.min) && (b.max === null || value <= b.max);
    if (inside(range.optimal)) return range.elite && inside(range.elite) ? "elite" : "optimal";
    const a = range.abnormal;
    if (!a) return null;
    if (a.low && ("lt" in a.low ? value < a.low.lt : value <= a.low.lte)) return "abnormal";
    if (a.high && ("gt" in a.high ? value > a.high.gt : value >= a.high.gte)) return "abnormal";
    return "borderline";
  }

  function abnormalText(a, unit) {
    const parts = [];
    if (a.low) parts.push("lt" in a.low ? `< ${a.low.lt}` : `≤ ${a.low.lte}`);
    if (a.high) parts.push("gt" in a.high ? `> ${a.high.gt}` : `≥ ${a.high.gte}`);
    return `${parts.join(` ${t("or")} `)} ${unit}`;
  }

  const TIER_KEY = { elite: "statusElite", borderline: "statusBorderline", abnormal: "statusAbnormal" };

  function manualValue(id) {
    const record = state.entries[id];
    return record && typeof record.value === "number" && Number.isFinite(record.value) ? record.value : null;
  }

  // Computes a derived calculation from the values entered in the panel and the profile.
  // Returns { ok: true, value } or { ok: false, missing: [entry ids], needs: [demographics], error }.
  function computeCalculation(entry) {
    const fn = CALC_FUNCTIONS[entry.id];
    if (entry.kind !== "calculation" || typeof fn !== "function") return { ok: false, missing: [], needs: [] };
    const inputs = {};
    const missing = [];
    for (const input of entry.inputs) {
      const value = manualValue(input.ref);
      if (value === null) missing.push(input.ref);
      else inputs[input.as] = value;
    }
    const needs = [];
    for (const d of entry.demographics || []) {
      if (d === "age") {
        if (profileAge() === null) needs.push("age");
        else inputs.age = profileAge();
      } else if (d === "sex") {
        if (!state.profile.sex) needs.push("sex");
        else inputs.sex = state.profile.sex;
      }
    }
    if (missing.length || needs.length) return { ok: false, missing: [...new Set(missing)], needs };
    const value = fn(inputs);
    if (!Number.isFinite(value)) {
      return { ok: false, missing: [], needs: [], error: t("formulaUndefined") };
    }
    return { ok: true, value };
  }

  // The value used for status: a value typed by the user wins over a computed one.
  function effectiveValue(id) {
    const manual = manualValue(id);
    if (manual !== null) return { value: manual, computed: false };
    const entry = entryById.get(id);
    if (entry && entry.kind === "calculation") {
      const result = computeCalculation(entry);
      if (result.ok) return { value: result.value, computed: true };
    }
    return { value: null, computed: false };
  }

  function evalForId(id) {
    const entry = entryById.get(id);
    if (!entry) return { kind: "no-value", reason: t("reasonUnknown") };
    return evaluateValue(entry, effectiveValue(id).value, profileForResolve());
  }

  function formatComputed(value) {
    return String(Number(value.toPrecision(4)));
  }

  function calcStatusHtml(entry) {
    if (entry.kind !== "calculation") return "";
    const result = computeCalculation(entry);
    const manual = manualValue(entry.id);
    if (result.ok) {
      const strong = `<strong>${esc(formatComputed(result.value))} ${esc(entry.unit)}</strong>`;
      const text = esc(t(manual !== null ? "computedUsed" : "computedOverride")).replace("{value}", strong);
      return `<p class="calc-status ok">${text}</p>`;
    }
    if (result.error) return `<p class="calc-status">${esc(result.error)}</p>`;
    const parts = [];
    if (result.missing && result.missing.length) {
      const names = result.missing.map((ref) => entryById.get(ref)?.abbreviation || ref).join(", ");
      parts.push(t("valuesFor", { names }));
    }
    if (result.needs && result.needs.length) {
      const list = result.needs.map((need) => t(need === "age" ? "needAge" : "needSex")).join(` ${t("and")} `);
      parts.push(t("inProfile", { list }));
    }
    if (!parts.length) return "";
    const button = result.missing && result.missing.length
      ? ` <button class="btn small ghost no-print" type="button" data-add-missing="${esc(entry.id)}">${esc(t("addMissing"))}</button>`
      : "";
    return `<p class="calc-status">${esc(t("toCompute", { parts: parts.join(` ${t("and")} `) }))}${button}</p>`;
  }

  function targetBox(entry, range) {
    const si =
      range.optimal_si && entry.si
        ? `<p><strong>${esc(t("siTarget"))}</strong> ${formatOpt(range.optimal_si)} ${esc(entry.si.unit)}</p>`
        : "";
    const note = range.note ? `<p class="range-note"${enAttr()}>${esc(range.note)}</p>` : "";
    return `<div class="target-box">
  <p><strong>${esc(t("target"))}</strong> ${formatOpt(range.optimal)} ${esc(entry.unit)}</p>
  ${si}
  <p><strong>${esc(t("appliesTo"))}</strong> ${esc(appliesTo(range))} ${basisBadge(range.basis)}</p>
  ${note}
  ${sourceBlock(range.source)}
</div>`;
  }

  function computedHtml(entry, evaluation) {
    return calcStatusHtml(entry) + evaluationHtml(entry, evaluation);
  }

  function evaluationHtml(entry, evaluation) {
    if (evaluation.kind === "evaluated") {
      const tier = TIER_KEY[evaluation.tier]
        ? ` <span class="tier-badge ${evaluation.tier}">${esc(t(TIER_KEY[evaluation.tier]))}</span>`
        : "";
      return `<span class="status-badge ${evaluation.status}">${esc(statusLabel(evaluation.status))}</span>${tier}
<p class="distance">${esc(evaluation.distanceText)}</p>
${targetBox(entry, evaluation.range)}`;
    }
    if (evaluation.kind === "unresolved") {
      return `<span class="status-badge unresolved">${esc(t("notEvaluated"))}</span>
<p class="unresolved-note">${esc(evaluation.reason)}</p>`;
    }
    return `<span class="status-badge no-value">${esc(t("noValue"))}</span>
<p class="unresolved-note">${esc(t("enterValue", { unit: entry.unit }))}</p>
${evaluation.range ? targetBox(entry, evaluation.range) : ""}`;
  }

  function evalStatusKey(evaluation) {
    if (evaluation.kind === "evaluated") return evaluation.status;
    return evaluation.kind === "unresolved" ? "unresolved" : "no-value";
  }

  function calcInputsHtml(entry) {
    const items = entry.inputs.map((input) => {
      const ref = entryById.get(input.ref);
      const name = ref ? loc(ref.name) : input.ref;
      return `<li><span>${esc(name)}</span> <span class="unit">${esc(input.unit)}</span></li>`;
    });
    for (const d of entry.demographics || []) {
      items.push(`<li class="demo"><span>${esc(d === "sex" ? t("needSex") : t("yourAge"))}</span></li>`);
    }
    return `<ul class="calc-inputs">${items.join("")}</ul>`;
  }

  function renderCalculationBox(entry) {
    const mapping = entry.inputs
      .map((input) => `<code>${esc(input.as)}</code> ← <code>${esc(input.ref)}</code> (${esc(input.unit)})`)
      .join(", ");
    const demographics = entry.demographics?.length
      ? `<p><strong>${esc(t("demographics"))}</strong> ${entry.demographics
          .map((d) => esc(t(d === "sex" ? "sexCode" : "ageYears")))
          .join(", ")}</p>`
      : "";
    const interpretation = entry.interpretation
      ? `<p class="interpretation"><strong>${esc(t("interpretation"))}</strong> ${esc(loc(entry.interpretation))}</p>`
      : "";
    const note = entry.note ? `<p class="range-note"${enAttr()}>${esc(entry.note)}</p>` : "";
    return `<div class="calc-box">
  <p class="calc-label">${esc(t("whatYouNeed"))}</p>
  ${calcInputsHtml(entry)}
  ${interpretation}
  <details class="calc-details">
    <summary>${esc(t("formulaAndSource"))}</summary>
    <code class="formula">${esc(entry.formula)}</code>
    <p><strong>${esc(t("inputs"))}</strong> ${mapping}</p>
    ${demographics}
    ${sourceBlock(entry.formula_source, t("formulaSource"))}
    ${note}
  </details>
</div>`;
  }

  function renderRange(entry, range, matched) {
    const si =
      range.optimal_si && entry.si
        ? `<span class="optimal-si">SI: ${formatOpt(range.optimal_si)} ${esc(entry.si.unit)}</span>`
        : "";
    const note = range.note ? `<p class="range-note"${enAttr()}>${esc(range.note)}</p>` : "";
    const elite = range.elite
      ? `<div class="elite"><p><span class="tier-badge elite">${esc(t("statusElite"))}</span> ${formatOpt(range.elite)} ${esc(entry.unit)} ${basisBadge(range.elite.basis)}${range.elite.note ? ` · <span${enAttr()}>${esc(range.elite.note)}</span>` : ""}</p>
  ${sourceBlock(range.elite.source, t("eliteSource"))}</div>`
      : "";
    const abnormal = range.abnormal
      ? `<div class="abnormal"><p><span class="tier-badge abnormal">${esc(t("statusAbnormal"))}</span> ${esc(abnormalText(range.abnormal, entry.unit))}${range.abnormal.note ? ` · <span${enAttr()}>${esc(range.abnormal.note)}</span>` : ""}</p>
  ${sourceBlock(range.abnormal.source, t("thresholdSource"))}</div>`
      : "";
    return `<div class="range${matched ? " match" : ""}">
  <div class="range-main">
    <span class="optimal">${formatOpt(range.optimal)} ${esc(entry.unit)}</span>
    ${si}
    ${basisBadge(range.basis)}
    <span class="applies">${esc(appliesTo(range))}</span>
  </div>
  ${note}
  ${sourceBlock(range.source)}
  ${elite}
  ${abnormal}
</div>`;
  }

  const DIRECTION_KEY = {
    lower_better: "directionLower",
    higher_better: "directionHigher",
    in_range: "directionRange",
    u_shaped: "directionU",
  };
  const SPECIMEN_KEY = {
    serum: "specimenSerum",
    plasma: "specimenPlasma",
    "whole-blood": "specimenWholeBlood",
    "red-blood-cells": "specimenRbc",
    urine: "specimenUrine",
    saliva: "specimenSaliva",
    "interstitial-fluid": "specimenInterstitial",
  };

  function renderFacts(entry) {
    const facts = [];
    if (entry.direction) {
      const label = DIRECTION_KEY[entry.direction] ? t(DIRECTION_KEY[entry.direction]) : entry.direction;
      facts.push(`<span><strong>${esc(t("direction"))}</strong> ${esc(label)}</span>`);
    }
    if (entry.specimen) {
      const specimens = entry.specimen.map((x) => (SPECIMEN_KEY[x] ? t(SPECIMEN_KEY[x]) : x)).join(` ${t("or")} `);
      facts.push(`<span><strong>${esc(t("specimen"))}</strong> ${esc(specimens)}</span>`);
    }
    if (entry.fasting) {
      const h = entry.fasting.hours;
      let hours = "";
      if (h) {
        if (h.max === null) hours = ` (${t("fastingAtLeast", { hours: h.min })})`;
        else if (h.min === h.max) hours = ` (${h.min} h)`;
        else hours = ` (${h.min}–${h.max} h)`;
      }
      const label = t(entry.fasting.status === "required" ? "fastingRequired" : "fastingMaybe");
      const link = entry.fasting.source.urls[0]
        ? ` · <a href="${esc(entry.fasting.source.urls[0])}" target="_blank" rel="noopener noreferrer">${esc(t("sourceLink"))}</a>`
        : "";
      facts.push(`<span><strong>${esc(t("fasting"))}</strong> ${esc(label + hours)}${link}</span>`);
    }
    // Aliases help match the names printed on lab reports, so the active language's are shown.
    const aliases = entry.aliases?.[lang] || [];
    const aliasLine = aliases.length
      ? `<p class="aliases"><strong>${esc(t("alsoReportedAs"))}</strong> ${esc(aliases.join(" · "))}</p>`
      : "";
    return (facts.length ? `<p class="facts">${facts.join("")}</p>` : "") + aliasLine;
  }

  function renderEntryCard(entry, displayedRanges, resolution, hasProfile) {
    const cat = categoryById.get(entry.category);
    const loinc = entry.loinc
      ? `<span>LOINC <a href="https://loinc.org/${esc(entry.loinc)}/" target="_blank" rel="noopener noreferrer">${esc(entry.loinc)}</a></span>`
      : "";
    const si = entry.si ? `<span>${esc(t("siUnit"))} <code>${esc(entry.si.unit)}</code></span>` : "";
    const description = entry.description
      ? `<p class="desc"${enAttr()}>${esc(entry.description)}</p>`
      : "";
    let profileBanner = "";
    if (hasProfile && resolution) {
      profileBanner = resolution.ok
        ? `<div class="profile-match">${esc(t("forProfile"))} <strong>${formatOpt(resolution.range.optimal)} ${esc(entry.unit)}</strong> · ${esc(appliesTo(resolution.range))} · ${esc(basisLabel(resolution.range.basis))}</div>`
        : `<div class="profile-match no-match">${esc(t("noProfileMatch", { reason: resolution.reason }))}</div>`;
    }
    const calc = entry.kind === "calculation" ? renderCalculationBox(entry) : "";
    const ranges = displayedRanges
      .map((range) => renderRange(entry, range, resolution?.ok && resolution.range === range))
      .join("\n");
    return `<article class="card" data-entry-id="${esc(entry.id)}">
  <div class="card-head">
    <div class="card-title">
      <p class="meta"><span class="meta-kind">${esc(kindLabel(entry.kind))}</span> · ${esc(loc(cat?.name) || entry.category)}</p>
      <h2><span class="abbr">${esc(entry.abbreviation)}</span>${entryNameHtml(entry)}</h2>
      ${description}
      <p class="ids"><span>id <code>${esc(entry.id)}</code></span><span>code <code>${esc(entry.code)}</code></span>${loinc}<span>${esc(t("unit"))} <code>${esc(entry.unit)}</code></span>${si}</p>
      ${renderFacts(entry)}
    </div>
    <div class="card-actions no-print">
      ${entry.kind === "calculation" ? `<button class="btn small" type="button" data-add-with-inputs="${esc(entry.id)}">${esc(t("addWithInputs", { count: entry.inputs.length }))}</button>` : ""}
      <button class="btn small" type="button" data-add-id="${esc(entry.id)}">${esc(t("addToPanel"))}</button>
    </div>
  </div>
  ${profileBanner}
  ${calc}
  <div class="ranges">${ranges}</div>
</article>`;
  }

  function renderExplore() {
    const query = normalizeText(document.getElementById("filter-search").value.trim());
    const kind = document.getElementById("filter-kind").value;
    const category = document.getElementById("filter-category").value;
    const basis = document.getElementById("filter-basis").value;
    const onlyProfile = document.getElementById("filter-profile").checked;
    const profile = profileForResolve();
    const hasProfile = profileHasAny();

    const results = [];
    for (const entry of ENTRIES) {
      if (kind && entry.kind !== kind) continue;
      if (category && entry.category !== category) continue;
      if (query && !entry.searchText.includes(query)) continue;
      const displayedRanges = basis
        ? entry.ranges.filter((range) => range.basis === basis)
        : entry.ranges;
      if (!displayedRanges.length) continue;
      const resolution = hasProfile ? resolveEntry(entry, profile) : null;
      if (onlyProfile && (!resolution || !resolution.ok)) continue;
      results.push({ entry, displayedRanges, resolution });
    }

    document.getElementById("result-count").textContent = t("resultCount", {
      shown: results.length,
      total: ENTRIES.length,
    });
    const profileNote = document.getElementById("profile-note");
    if (hasProfile) {
      profileNote.textContent = `· ${t("profileNote", { profile: describeProfile() })} · ${t(onlyProfile ? "applicableOnly" : "matchHighlighted")}`;
    } else if (onlyProfile) {
      profileNote.textContent = `· ${t("setProfileToFilter")}`;
    } else {
      profileNote.textContent = "";
    }

    const resultsEl = document.getElementById("results");
    resultsEl.innerHTML = results.length
      ? results
          .map(({ entry, displayedRanges, resolution }) =>
            renderEntryCard(entry, displayedRanges, resolution, hasProfile),
          )
          .join("\n")
      : `<div class="empty-state">${esc(t("noResults"))}</div>`;
    updateGraph();
  }

  function renderSummaryHtml() {
    const ids = Object.keys(state.entries);
    let below = 0;
    let above = 0;
    let within = 0;
    let unresolved = 0;
    let noValue = 0;
    let abnormal = 0;
    for (const id of ids) {
      const evaluation = evalForId(id);
      if (evaluation.kind === "evaluated") {
        if (evaluation.status === "below") below++;
        else if (evaluation.status === "above") above++;
        else within++;
        if (evaluation.tier === "abnormal") abnormal++;
      } else if (evaluation.kind === "unresolved") unresolved++;
      else noValue++;
    }
    const stat = (key, label, value) =>
      `<div class="stat ${key}"><strong>${value}</strong><span>${esc(label)}</span></div>`;
    return [
      stat("total", t("trackedEntries"), ids.length),
      stat("below", t("statusBelow"), below),
      stat("within", t("statusWithin"), within),
      stat("above", t("statusAbove"), above),
      stat("abnormal", t("statusAbnormal"), abnormal),
      stat("unresolved", t("notEvaluated"), unresolved),
      stat("unresolved", t("noValue"), noValue),
    ].join("");
  }

  function statusGroupKey(evaluation) {
    if (evaluation.kind === "evaluated") {
      return evaluation.status === "within" ? "within" : "out";
    }
    return evaluation.kind === "unresolved" ? "unresolved" : "no-value";
  }

  function statusRank(evaluation) {
    if (evaluation.kind === "evaluated") return evaluation.status === "within" ? 3 : evaluation.tier === "abnormal" ? -1 : 0;
    return evaluation.kind === "unresolved" ? 1 : 2;
  }

  function sortIds(ids) {
    return ids.slice().sort((a, b) => {
      const evalA = evalForId(a);
      const evalB = evalForId(b);
      const statusDiff = statusRank(evalA) - statusRank(evalB);
      if (statusDiff) return statusDiff;
      const basisA = evalA.kind === "evaluated" ? BASIS_RANK[evalA.range.basis] ?? 9 : 9;
      const basisB = evalB.kind === "evaluated" ? BASIS_RANK[evalB.range.basis] ?? 9 : 9;
      if (basisA !== basisB) return basisA - basisB;
      const entryA = entryById.get(a);
      const entryB = entryById.get(b);
      const catA = categoryById.get(entryA.category)?.order ?? 99;
      const catB = categoryById.get(entryB.category)?.order ?? 99;
      if (catA !== catB) return catA - catB;
      return entryA.abbreviation.localeCompare(entryB.abbreviation, "en", {
        sensitivity: "base",
      });
    });
  }

  function renderPanelEntryHtml(entry, evaluation) {
    const record = state.entries[entry.id];
    const value = record && record.value !== null ? record.value : "";
    const statusKey = evalStatusKey(evaluation);
    const computedResult = entry.kind === "calculation" ? computeCalculation(entry) : null;
    const placeholder = computedResult && computedResult.ok ? formatComputed(computedResult.value) : "";
    const cat = categoryById.get(entry.category);
    const loinc = entry.loinc
      ? ` · LOINC <a href="https://loinc.org/${esc(entry.loinc)}/" target="_blank" rel="noopener noreferrer">${esc(entry.loinc)}</a>`
      : "";
    return `<article class="panel-entry status-${esc(statusKey)}" data-panel-id="${esc(entry.id)}">
  <div class="pe-head">
    <div>
      <p class="pe-title"><span class="abbr">${esc(entry.abbreviation)}</span>${entryNameHtml(entry)}</p>
      <p class="pe-sub">${esc(kindLabel(entry.kind))} · ${esc(loc(cat?.name) || entry.category)} · id <code>${esc(entry.id)}</code>${loinc}</p>
    </div>
    <button class="btn small ghost remove-entry-btn no-print" type="button" data-remove-id="${esc(entry.id)}">${esc(t("remove"))}</button>
  </div>
  <div class="pe-body">
    <div>
      <label class="value-label">${esc(t("measured"))}
        <input type="number" step="any" inputmode="decimal" data-value-id="${esc(entry.id)}" value="${esc(value)}" placeholder="${esc(placeholder)}">
        <span>${esc(entry.unit)}</span>
      </label>
    </div>
    <div class="pe-computed" data-computed-id="${esc(entry.id)}">${computedHtml(entry, evaluation)}</div>
  </div>
</article>`;
  }

  function renderPanel() {
    const ids = Object.keys(state.entries);
    const entriesEl = document.getElementById("panel-entries");
    document.getElementById("panel-count").textContent = String(ids.length);
    document.getElementById("panel-summary").innerHTML = renderSummaryHtml();
    document.getElementById("group-mode").value = state.groupMode;
    if (phenoEditing) renderPhenoResult();
    else renderPhenoView();

    if (!ids.length) {
      entriesEl.innerHTML = `<div class="pe-empty">${esc(t("panelEmpty"))}</div>`;
      return;
    }

    const evaluations = new Map(ids.map((id) => [id, evalForId(id)]));
    if (state.groupMode === "category") {
      const groups = [];
      for (const category of [...categoryById.values()].sort((a, b) => a.order - b.order)) {
        const groupIds = sortIds(ids.filter((id) => entryById.get(id).category === category.id));
        if (!groupIds.length) continue;
        groups.push({
          title: loc(category.name),
          ids: groupIds,
        });
      }
      entriesEl.innerHTML = groups
        .map(
          (group) => `<h3 class="group-title">${esc(group.title)}</h3>
${group.ids
  .map((id) => renderPanelEntryHtml(entryById.get(id), evaluations.get(id)))
  .join("\n")}`,
        )
        .join("\n");
    } else {
      const groups = [
        {
          title: t("groupOut"),
          ids: sortIds(ids.filter((id) => statusGroupKey(evaluations.get(id)) === "out")),
        },
        {
          title: t("groupUnresolved"),
          ids: sortIds(
            ids.filter((id) => statusGroupKey(evaluations.get(id)) === "unresolved"),
          ),
        },
        {
          title: t("groupNoValue"),
          ids: sortIds(
            ids.filter((id) => statusGroupKey(evaluations.get(id)) === "no-value"),
          ),
        },
        {
          title: t("groupWithin"),
          ids: sortIds(ids.filter((id) => statusGroupKey(evaluations.get(id)) === "within")),
        },
      ].filter((group) => group.ids.length);
      entriesEl.innerHTML = groups
        .map(
          (group) => `<h3 class="group-title">${esc(group.title)}</h3>
${group.ids
  .map((id) => renderPanelEntryHtml(entryById.get(id), evaluations.get(id)))
  .join("\n")}`,
        )
        .join("\n");
    }
  }

  function switchTab(name) {
    document.querySelectorAll(".tab").forEach((button) => {
      const active = button.dataset.tab === name;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((view) => {
      view.classList.toggle("active", view.id === `view-${name}`);
    });
    document.body.dataset.tab = name;
    if (name === "explore") {
      updateGraph();
      if (GX.mode === "graph") requestAnimationFrame(() => fitGraph(false));
    }
  }

  function updatePanelCount() {
    document.getElementById("panel-count").textContent = String(
      Object.keys(state.entries).length,
    );
  }

  function focusValueInput(id) {
    const input = document.querySelector(`[data-value-id="${id}"]`);
    if (input) input.focus();
  }

  // Adds a calculation and every input it needs, then opens the panel on the first empty value.
  function addWithInputs(calcId) {
    const calc = entryById.get(calcId);
    if (!calc || calc.kind !== "calculation") return;
    for (const id of [calcId, ...calc.inputs.map((input) => input.ref)]) {
      if (entryById.has(id) && !state.entries[id]) state.entries[id] = { value: null };
    }
    saveState();
    updatePanelCount();
    renderPanel();
    renderExplore();
    switchTab("panel");
    const firstEmpty = calc.inputs.map((input) => input.ref).find((ref) => manualValue(ref) === null);
    if (firstEmpty) focusValueInput(firstEmpty);
    else if (profileAge() === null) document.getElementById("profile-age").focus();
    showToast(t("toastAddedWithInputs", { name: calc.abbreviation }));
  }

  const PHENOAGE_ID = "phenoage-advance";

  function formatYears(value) {
    const text = String(Math.round(Math.abs(value) * 10) / 10);
    return lang === "fr" ? text.replace(".", ",") : text;
  }

  // State of the PhenoAge calculation from the panel values and the profile.
  function phenoStatus() {
    const calc = entryById.get(PHENOAGE_ID);
    if (!calc) return null;
    const refs = calc.inputs.map((input) => input.ref);
    const missing = refs.filter((ref) => manualValue(ref) === null);
    const effective = state.entries[PHENOAGE_ID] ? effectiveValue(PHENOAGE_ID) : { value: null };
    let advance = effective.value;
    if (advance === null) {
      const result = computeCalculation(calc);
      if (result.ok) advance = result.value;
    }
    const age = profileAge();
    return {
      calc,
      total: refs.length,
      have: refs.length - missing.length,
      missing,
      age,
      advance,
      phenoAge: advance !== null && age !== null ? age + advance : null,
    };
  }

  function phenoResultHtml(status) {
    if (status.advance === null) {
      const missingNames = status.missing.map((ref) => loc(entryById.get(ref)?.name) || ref).join(", ");
      return `<div class="pheno-progress">
  <div class="pheno-bar"><span style="width:${Math.round((status.have / status.total) * 100)}%"></span></div>
  <p>${esc(t("phenoProgress", { have: status.have, total: status.total }))}</p>
  ${missingNames ? `<p class="pheno-missing">${esc(t("phenoMissing", { list: missingNames }))}</p>` : ""}
  ${status.age === null ? `<p class="pheno-missing">${esc(t("phenoAgeHint"))}</p>` : ""}
</div>`;
    }
    if (status.phenoAge === null) {
      const signed = `${status.advance > 0 ? "+" : status.advance < 0 ? "−" : ""}${formatYears(status.advance)}`;
      return `<p class="pheno-gap">${esc(t("phenoAdvanceOnly", { value: signed }))}</p>`;
    }
    const gap = Math.round(status.advance * 10) / 10;
    let gapText;
    let gapClass;
    if (gap < 0) {
      gapText = t("phenoYounger", { value: formatYears(gap), age: status.age });
      gapClass = "within";
    } else if (gap > 0) {
      gapText = t("phenoOlder", { value: formatYears(gap), age: status.age });
      gapClass = "above";
    } else {
      gapText = t("phenoSame", { age: status.age });
      gapClass = "within";
    }
    return `<p class="pheno-value">${esc(t("phenoYears", { value: formatYears(status.phenoAge) }))}</p>
<p class="pheno-gap ${gapClass}">${esc(gapText)}</p>`;
  }

  // Featured block at the top of Explore: how to get PhenoAge, or its result once computed.
  let phenoEditing = false;

  // PhenoAge tab: a short form over the 9 inputs, sharing values with the lab panel.
  function renderPhenoView() {
    const el = document.getElementById("pheno-view");
    const status = phenoStatus();
    if (!status) {
      el.innerHTML = "";
      return;
    }
    const fields = status.calc.inputs
      .map((input) => {
        const ref = entryById.get(input.ref);
        const value = manualValue(input.ref);
        return `<label class="pheno-field">
  <span class="pheno-field-name">${esc(loc(ref?.name) || input.ref)}</span>
  <span class="pheno-field-input"><input type="number" step="any" inputmode="decimal" data-pheno-input="${esc(input.ref)}" value="${value === null ? "" : esc(value)}"><span class="unit">${esc(input.unit)}</span></span>
</label>`;
      })
      .join("");
    el.innerHTML = `<div class="pheno-intro">
  <p class="pheno-eyebrow">${esc(t("phenoEyebrow"))}</p>
  <h2>${esc(t("phenoTitle"))}</h2>
  <p class="pheno-text">${esc(t("phenoText"))}</p>
</div>
<div class="pheno-layout">
  <div class="pheno-form">
    <p class="calc-label">${esc(t("phenoTests"))}</p>
    <div class="pheno-fields">${fields}</div>
    <p class="pheno-note">${esc(t("phenoShared"))}</p>
  </div>
  <aside class="pheno-result" id="pheno-result" aria-live="polite"></aside>
</div>`;
    renderPhenoResult();
  }

  function renderPhenoResult() {
    const el = document.getElementById("pheno-result");
    const status = phenoStatus();
    if (!el || !status) return;
    el.innerHTML = `<h3>${esc(t("phenoResultTitle"))}</h3>
${phenoResultHtml(status)}
<p class="pheno-source">${esc(t("phenoSource"))}</p>
<button class="btn small ghost" type="button" data-pheno-details>${esc(t("phenoDetails"))}</button>`;
  }

  function onPhenoInput(input) {
    const ref = input.dataset.phenoInput;
    const raw = input.value;
    let value = raw === "" ? null : Number(raw);
    if (value !== null && !Number.isFinite(value)) value = null;
    if (!state.entries[ref]) state.entries[ref] = { value: null };
    state.entries[ref].value = value;
    if (!state.entries[PHENOAGE_ID]) state.entries[PHENOAGE_ID] = { value: null };
    saveState();
    phenoEditing = true;
    renderPanel();
    phenoEditing = false;
    renderPhenoResult();
  }

  function addEntry(id, options) {
    const opts = options || {};
    if (!entryById.has(id)) return;
    if (state.entries[id]) {
      showToast(t("toastAlready"));
      if (opts.switchToPanel) {
        switchTab("panel");
        focusValueInput(id);
      }
      return;
    }
    state.entries[id] = { value: null };
    saveState();
    updatePanelCount();
    renderPanel();
    showToast(t("toastAdded"));
    if (opts.switchToPanel) {
      switchTab("panel");
      focusValueInput(id);
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function renderAddCombo() {
    const input = document.getElementById("add-search");
    const list = document.getElementById("add-results");
    const query = normalizeText(input.value.trim());
    if (!query) {
      list.hidden = true;
      list.innerHTML = "";
      return;
    }
    const matches = ENTRIES.filter((entry) => entry.searchText.includes(query)).slice(0, 30);
    if (!matches.length) {
      list.innerHTML = `<li class="combo-sub">${esc(t("comboNone"))}</li>`;
      list.hidden = false;
      return;
    }
    list.innerHTML = matches
      .map((entry) => {
        const inPanel = Boolean(state.entries[entry.id]);
        return `<li data-add-id="${esc(entry.id)}">
  <span><strong>${esc(entry.abbreviation)}</strong> · ${esc(loc(entry.name))}</span>
  <span class="combo-sub">${esc(inPanel ? t("inPanel") : kindLabel(entry.kind))} · ${esc(entry.unit)}</span>
</li>`;
      })
      .join("");
    list.hidden = false;
  }

  function onProfileChange() {
    state.profile.sex = document.getElementById("profile-sex").value;
    state.profile.age = document.getElementById("profile-age").value;
    state.profile.ancestry = document.getElementById("profile-ancestry").value;
    syncProfileInputs();
    saveState();
    renderExplore();
    renderPanel();
  }

  function refreshRow(id) {
    const entry = entryById.get(id);
    if (!entry || !state.entries[id]) return;
    const evaluation = evalForId(id);
    const computed = document.querySelector(`[data-computed-id="${id}"]`);
    if (computed) computed.innerHTML = computedHtml(entry, evaluation);
    const input = document.querySelector(`input[data-value-id="${id}"]`);
    if (input && entry.kind === "calculation") {
      const result = computeCalculation(entry);
      input.placeholder = result.ok ? formatComputed(result.value) : "";
    }
    const row = document.querySelector(`[data-panel-id="${id}"]`);
    if (row) {
      row.classList.remove(
        "status-below",
        "status-above",
        "status-within",
        "status-unresolved",
        "status-no-value",
      );
      row.classList.add(`status-${evalStatusKey(evaluation)}`);
    }
  }

  function onValueInput(input) {
    const id = input.dataset.valueId;
    if (!state.entries[id]) return;
    const raw = input.value;
    let value = raw === "" ? null : Number(raw);
    if (value !== null && !Number.isFinite(value)) value = null;
    state.entries[id].value = value;
    saveState();
    refreshRow(id);
    for (const otherId of Object.keys(state.entries)) {
      const other = entryById.get(otherId);
      if (other && other.kind === "calculation" && other.inputs.some((i) => i.ref === id)) refreshRow(otherId);
    }
    document.getElementById("panel-summary").innerHTML = renderSummaryHtml();
    renderPhenoView();
  }

  function renderSelectOptions() {
    const ancestrySelect = document.getElementById("profile-ancestry");
    ancestrySelect.innerHTML = [
      `<option value="">${esc(t("ancestryDefault"))}</option>`,
      ...DATA.populations
        .filter((population) => population.id !== "all")
        .map((population) => `<option value="${esc(population.id)}">${esc(loc(population.name))}</option>`),
    ].join("");
    ancestrySelect.value = state.profile.ancestry;
    const gxAncestry = document.getElementById("gx-ancestry");
    gxAncestry.innerHTML = ancestrySelect.innerHTML;
    gxAncestry.value = state.profile.ancestry;

    const categorySelect = document.getElementById("filter-category");
    const selectedCategory = categorySelect.value;
    const usedCategories = new Set(ENTRIES.map((entry) => entry.category));
    categorySelect.innerHTML = [
      `<option value="">${esc(t("allCategories"))}</option>`,
      ...[...categoryById.values()]
        .filter((category) => usedCategories.has(category.id))
        .sort((a, b) => a.order - b.order)
        .map((category) => `<option value="${esc(category.id)}">${esc(loc(category.name))}</option>`),
    ].join("");
    categorySelect.value = selectedCategory;
  }

  // Applies the active language to the static page text, the selects and the dataset header.
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = lang === "fr" ? "Explorateur Longevity Ranges" : "Longevity Ranges Explorer";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll(".lang-switch button[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.lang === lang ? "true" : "false");
    });
    document.getElementById("dataset-meta").textContent = t("datasetMeta", { version: DATA.version });
    document.getElementById("disclaimer").textContent = lang === "en" ? DATA.disclaimer : t("disclaimer");
    renderSelectOptions();
    applyGraphLanguage();
  }

  function setLanguage(next) {
    if (next !== "en" && next !== "fr") return;
    lang = next;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // localStorage can be unavailable in private or file contexts
    }
    applyLanguage();
    renderExplore();
    renderPanel();
    renderAddCombo();
  }

  // ---------------------------------------------------------------------------
  // Context graph: category hubs on a ring, entries clustered around their hub,
  // packed into a point cloud; calculation inputs drawn as links between points.
  // ---------------------------------------------------------------------------
  const SVG_NS = "http://www.w3.org/2000/svg";
  const GX = {
    built: false,
    nodes: new Map(),
    hubs: new Map(),
    links: [],
    view: { x: 0, y: 0, k: 1 },
    bounds: null,
    selected: null,
    hover: null,
    visible: new Set(),
    mode: "graph",
  };

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs || {})) el.setAttribute(key, String(value));
    if (parent) parent.appendChild(el);
    return el;
  }

  function hexPath(r) {
    const pts = [];
    for (let i = 0; i < 6; i += 1) {
      const a = Math.PI / 6 + (i * Math.PI) / 3;
      pts.push(`${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`);
    }
    return `M${pts.join("L")}Z`;
  }

  function buildGraph() {
    const svg = document.getElementById("gx-svg");
    if (!svg) return;
    svg.innerHTML = "";
    GX.nodes.clear();
    GX.hubs.clear();
    GX.links = [];

    const cats = [...categoryById.values()]
      .filter((cat) => ENTRIES.some((entry) => entry.category === cat.id))
      .sort((a, b) => a.order - b.order);
    const SPACING = 21;
    const PAD = 22;
    const clusters = cats.map((cat, index) => {
      const members = ENTRIES.filter((entry) => entry.category === cat.id).sort(
        (a, b) => KIND_ORDER[b.kind] - KIND_ORDER[a.kind] || a.abbreviation.localeCompare(b.abbreviation),
      );
      const r = SPACING * Math.sqrt(members.length + 0.6) + 12;
      // Golden-angle seed: deterministic, roughly even start positions.
      const seed = 60 * Math.sqrt(index + 1);
      const a = index * 2.39996323;
      // Collision radius also leaves room for the category title above the bubble.
      const title = Math.max(cat.name.en.length, cat.name.fr.length) + 1;
      const cr = Math.max(r, title * 3.1);
      return { cat, members, r, cr, x: seed * Math.cos(a) * 1.6, y: seed * Math.sin(a), hue: Math.round((index * 360) / cats.length + 185) % 360 };
    });
    const clusterOf = new Map();
    clusters.forEach((c) => c.members.forEach((entry) => clusterOf.set(entry.id, c)));

    // Category pairs joined by calculation inputs pull together, so links stay short.
    const pairs = new Map();
    for (const entry of ENTRIES) {
      if (entry.kind !== "calculation") continue;
      for (const input of entry.inputs || []) {
        const a = clusterOf.get(input.ref);
        const b = clusterOf.get(entry.id);
        if (!a || !b || a === b) continue;
        const key = a.cat.order < b.cat.order ? `${a.cat.id}|${b.cat.id}` : `${b.cat.id}|${a.cat.id}`;
        const pair = pairs.get(key) || { a, b, w: 0 };
        pair.w += 1;
        pairs.set(key, pair);
      }
    }

    // Pack the clusters: gravity (wider than tall), link springs, hard collisions.
    const ASPECT = 1.9;
    for (let step = 0; step < 900; step += 1) {
      const cool = 1 - step / 900;
      for (const c of clusters) {
        c.x -= c.x * 0.012 * cool;
        c.y -= c.y * 0.012 * ASPECT * cool;
      }
      for (const { a, b, w } of pairs.values()) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const target = a.cr + b.cr + PAD;
        const f = ((d - target) / d) * Math.min(0.05, 0.012 * w) * cool;
        a.x += dx * f; a.y += dy * f;
        b.x -= dx * f; b.y -= dy * f;
      }
      for (let i = 0; i < clusters.length; i += 1) {
        for (let j = i + 1; j < clusters.length; j += 1) {
          const a = clusters[i];
          const b = clusters[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.01;
          const min = a.cr + b.cr + PAD;
          if (d < min) {
            const push = (min - d) / d / 2;
            a.x -= dx * push; a.y -= dy * push;
            b.x += dx * push; b.y += dy * push;
          }
        }
      }
    }

    const defs = svgEl("defs", {}, svg);
    const glow = svgEl("filter", { id: "gx-glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    svgEl("feGaussianBlur", { stdDeviation: "2.4", result: "b" }, glow);
    const merge = svgEl("feMerge", {}, glow);
    svgEl("feMergeNode", { in: "b" }, merge);
    svgEl("feMergeNode", { in: "SourceGraphic" }, merge);

    const root = svgEl("g", { class: "gx-root" }, svg);
    const fieldLayer = svgEl("g", { class: "gx-fields" }, root);
    const linkLayer = svgEl("g", { class: "gx-links" }, root);
    const nodeLayer = svgEl("g", { class: "gx-nodes" }, root);
    const hubLayer = svgEl("g", { class: "gx-hubs" }, root);
    GX.root = root;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const c of clusters) {
      const color = `hsl(${c.hue} 95% 64%)`;
      const hub = { id: c.cat.id, cat: c.cat, x: c.x, y: c.y, radius: c.r, color, members: [], count: c.members.length };
      GX.hubs.set(c.cat.id, hub);
      const field = svgEl("circle", { cx: c.x, cy: c.y, r: c.r, class: "gx-hub-field", "data-hub": c.cat.id, style: `--c:${color}` }, fieldLayer);
      const hubG = svgEl("g", { class: "gx-hub", "data-hub": c.cat.id, transform: `translate(${c.x.toFixed(1)},${(c.y - c.r - 5).toFixed(1)})`, style: `--c:${color}` }, hubLayer);
      hub.label = svgEl("text", { "text-anchor": "middle", class: "gx-hub-label" }, hubG);
      hub.el = hubG;
      hub.field = field;
      minX = Math.min(minX, c.x - c.r - 40);
      maxX = Math.max(maxX, c.x + c.r + 40);
      minY = Math.min(minY, c.y - c.r - 30);
      maxY = Math.max(maxY, c.y + c.r + 16);

      c.members.forEach((entry, i) => {
        const r = c.members.length === 1 ? 0 : SPACING * Math.sqrt(i + 0.5);
        const a = i * 2.39996323;
        const node = { entry, hub, x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a), links: [] };
        const g = svgEl("g", { class: `gx-node kind-${entry.kind}`, "data-id": entry.id, transform: `translate(${node.x.toFixed(1)},${node.y.toFixed(1)})`, style: `--c:${color}` }, nodeLayer);
        svgEl("circle", { r: 9, class: "gx-halo" }, g);
        svgEl("circle", { r: 7.5, class: "gx-value-ring" }, g);
        if (entry.kind === "calculation") svgEl("path", { d: hexPath(5.6), class: "gx-shape" }, g);
        else if (entry.kind === "metric") svgEl("rect", { x: -3.9, y: -3.9, width: 7.8, height: 7.8, transform: "rotate(45)", class: "gx-shape" }, g);
        else svgEl("circle", { r: 4.4, class: "gx-shape" }, g);
        const label = svgEl("text", { y: 6, dy: "0.95em", "text-anchor": "middle", class: "gx-label" }, g);
        label.textContent = entry.abbreviation;
        node.el = g;
        hub.members.push(node);
        GX.nodes.set(entry.id, node);
      });
    }

    for (const node of GX.nodes.values()) {
      if (node.entry.kind !== "calculation") continue;
      const seen = new Set();
      for (const input of node.entry.inputs || []) {
        const from = GX.nodes.get(input.ref);
        if (!from || seen.has(input.ref)) continue;
        seen.add(input.ref);
        const dx = node.x - from.x;
        const dy = node.y - from.y;
        const bend = 0.18;
        const cx = (from.x + node.x) / 2 - dy * bend;
        const cy = (from.y + node.y) / 2 + dx * bend;
        const path = svgEl("path", {
          d: `M${from.x.toFixed(1)},${from.y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${node.x.toFixed(1)},${node.y.toFixed(1)}`,
          class: "gx-link",
          style: `--c:${from.hub.color};--c2:${node.hub.color}`,
        }, linkLayer);
        const link = { from, to: node, el: path };
        GX.links.push(link);
        from.links.push(link);
        node.links.push(link);
      }
    }

    GX.bounds = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    GX.built = true;
    applyGraphLanguage();
    fitGraph(false);
  }

  function applyGraphLanguage() {
    if (!GX.built) return;
    for (const hub of GX.hubs.values()) hub.label.textContent = loc(hub.cat.name);
    const legend = document.getElementById("gx-legend");
    legend.innerHTML = `<span><svg viewBox="-8 -8 16 16"><circle r="5" class="lg-shape"/></svg>${esc(t("legendBiomarker"))}</span>
<span><svg viewBox="-8 -8 16 16"><rect x="-4.5" y="-4.5" width="9" height="9" transform="rotate(45)" class="lg-shape"/></svg>${esc(t("legendMetric"))}</span>
<span><svg viewBox="-8 -8 16 16"><path d="${hexPath(6.5)}" class="lg-shape"/></svg>${esc(t("legendCalc"))}</span>
<span><svg viewBox="0 -8 22 16"><path d="M1,4 Q11,-8 21,4" class="lg-link"/></svg>${esc(t("legendLink"))}</span>
<span><svg viewBox="-8 -8 16 16"><circle r="5" class="lg-resolved"/></svg>${esc(t("legendResolved"))}</span>
<span><svg viewBox="-8 -8 16 16"><circle r="5" class="lg-unresolved"/></svg>${esc(t("legendUnresolved"))}</span>
<span><svg viewBox="-9 -9 18 18"><circle r="7" class="lg-within"/></svg><svg viewBox="-9 -9 18 18"><circle r="7" class="lg-out"/></svg>${esc(t("legendValue"))}</span>`;
  }

  function graphFilters() {
    return {
      query: normalizeText(document.getElementById("filter-search").value.trim()),
      kind: document.getElementById("filter-kind").value,
      category: document.getElementById("filter-category").value,
      basis: document.getElementById("filter-basis").value,
      onlyProfile: document.getElementById("filter-profile").checked,
    };
  }

  function updateGraph() {
    if (!GX.built) return;
    const f = graphFilters();
    const profile = profileForResolve();
    const hasProfile = profileHasAny();
    GX.visible.clear();
    for (const node of GX.nodes.values()) {
      const entry = node.entry;
      let visible = true;
      if (f.kind && entry.kind !== f.kind) visible = false;
      if (f.category && entry.category !== f.category) visible = false;
      if (f.basis && !entry.ranges.some((range) => range.basis === f.basis)) visible = false;
      node.resolution = hasProfile ? resolveEntry(entry, profile) : null;
      if (f.onlyProfile && !(node.resolution && node.resolution.ok)) visible = false;
      const match = Boolean(f.query) && entry.searchText.includes(f.query);
      const cls = node.el.classList;
      cls.toggle("hidden", !visible);
      cls.toggle("match", match);
      cls.toggle("faded", Boolean(f.query) && !match);
      cls.toggle("resolved", Boolean(node.resolution && node.resolution.ok));
      cls.toggle("unresolved", Boolean(node.resolution && !node.resolution.ok));
      const evaluation = state.entries[entry.id] ? evalForId(entry.id) : null;
      const status = evaluation && evaluation.kind === "evaluated" ? (evaluation.status === "within" ? "v-within" : "v-out") : "";
      cls.remove("v-within", "v-out");
      if (status) cls.add(status);
      if (visible) GX.visible.add(entry.id);
    }
    for (const link of GX.links) {
      const visible = GX.visible.has(link.from.entry.id) && GX.visible.has(link.to.entry.id);
      link.el.classList.toggle("hidden", !visible);
      link.el.classList.toggle("faded", Boolean(f.query) && !link.from.el.classList.contains("match") && !link.to.el.classList.contains("match"));
    }
    for (const hub of GX.hubs.values()) {
      const any = hub.members.some((node) => GX.visible.has(node.entry.id));
      hub.el.classList.toggle("faded", !any);
      hub.field.classList.toggle("faded", !any);
    }
    document.getElementById("gx-svg").classList.toggle("has-query", Boolean(f.query));
    document.getElementById("gx-count").textContent = t("graphCount", { shown: GX.visible.size, total: GX.nodes.size });
    if (GX.selected && GX.visible.has(GX.selected)) renderDrawer(GX.selected);
    else if (GX.selected) closeDrawer();
  }

  // Pan and zoom -------------------------------------------------------------
  function applyView() {
    const { x, y, k } = GX.view;
    GX.root.setAttribute("transform", `translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${k.toFixed(4)})`);
    const svg = document.getElementById("gx-svg");
    svg.classList.toggle("zoom-near", k > 1.6);
    // Labels keep a readable on-screen size when zoomed out.
    svg.style.setProperty("--lk", String(Math.max(1, 1.05 / k)));
    svg.classList.toggle("zoom-mid", k > 0.6);
  }

  function stageSize() {
    const svg = document.getElementById("gx-svg");
    return { w: svg.clientWidth || 800, h: svg.clientHeight || 600 };
  }

  function animateView(target, smooth) {
    if (!smooth || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      GX.view = target;
      applyView();
      return;
    }
    const start = { ...GX.view };
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 520);
      const e = 1 - Math.pow(1 - p, 3);
      GX.view = { x: start.x + (target.x - start.x) * e, y: start.y + (target.y - start.y) * e, k: start.k + (target.k - start.k) * e };
      applyView();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function fitGraph(smooth) {
    if (!GX.bounds) return;
    const { w, h } = stageSize();
    const b = GX.bounds;
    const k = Math.min(w / b.w, h / b.h) * 0.98;
    animateView({ k, x: w / 2 - (b.x + b.w / 2) * k, y: h / 2 - (b.y + b.h / 2) * k }, smooth);
  }

  function focusPoint(px, py, k, smooth) {
    const { w, h } = stageSize();
    // Keep the focused point clear of the drawer: on the left of a side drawer, above a bottom sheet.
    const side = w > 860;
    const cx = GX.selected && side ? (w - 470) / 2 : w / 2;
    const cy = GX.selected && !side ? h * 0.22 : h / 2;
    animateView({ k, x: cx - px * k, y: cy - py * k }, smooth);
  }

  function zoomAt(factor, cx, cy) {
    const k = Math.max(0.2, Math.min(6, GX.view.k * factor));
    const ratio = k / GX.view.k;
    GX.view = { k, x: cx - (cx - GX.view.x) * ratio, y: cy - (cy - GX.view.y) * ratio };
    applyView();
  }

  function initPanZoom() {
    const svg = document.getElementById("gx-svg");
    const pointers = new Map();
    let drag = null;
    let pinch = null;
    svg.addEventListener("wheel", (event) => {
      event.preventDefault();
      const rect = svg.getBoundingClientRect();
      zoomAt(Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.0018)), event.clientX - rect.left, event.clientY - rect.top);
    }, { passive: false });
    svg.addEventListener("pointerdown", (event) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 1) drag = { x: event.clientX, y: event.clientY, vx: GX.view.x, vy: GX.view.y, moved: false, target: event.target };
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: GX.view.k };
        drag = null;
      }
    });
    svg.addEventListener("pointermove", (event) => {
      if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pinch && pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const rect = svg.getBoundingClientRect();
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt((pinch.k * (d / pinch.d)) / GX.view.k, (a.x + b.x) / 2 - rect.left, (a.y + b.y) / 2 - rect.top);
        return;
      }
      if (drag) {
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) > 4) {
          drag.moved = true;
          svg.setPointerCapture(event.pointerId);
          svg.classList.add("panning");
          hideTip();
        }
        if (drag.moved) {
          GX.view = { ...GX.view, x: drag.vx + dx, y: drag.vy + dy };
          applyView();
        }
        return;
      }
      onGraphHover(event);
    });
    const end = (event) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinch = null;
      if (drag && !drag.moved && event.type === "pointerup") onGraphClick(drag.target);
      if (pointers.size === 0) {
        drag = null;
        svg.classList.remove("panning");
      }
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    svg.addEventListener("pointerleave", () => {
      if (!drag) {
        hideTip();
        setHover(null);
      }
    });
    document.querySelectorAll("[data-gx-zoom]").forEach((button) => {
      button.addEventListener("click", () => {
        const { w, h } = stageSize();
        const action = button.dataset.gxZoom;
        if (action === "fit") fitGraph(true);
        else zoomAt(action === "in" ? 1.35 : 1 / 1.35, w / 2, h / 2);
      });
    });
    window.addEventListener("resize", () => {
      if (GX.mode === "graph" && document.body.dataset.tab === "explore") fitGraph(false);
    });
  }

  // Hover, tooltip, selection -------------------------------------------------
  function neighborIds(id) {
    const node = GX.nodes.get(id);
    const ids = new Set([id]);
    if (!node) return ids;
    for (const link of node.links) {
      ids.add(link.from.entry.id);
      ids.add(link.to.entry.id);
    }
    return ids;
  }

  function setHover(id) {
    const focus = id || GX.selected;
    const svg = document.getElementById("gx-svg");
    svg.classList.toggle("has-focus", Boolean(focus));
    const ids = focus ? neighborIds(focus) : new Set();
    for (const node of GX.nodes.values()) {
      node.el.classList.toggle("lit", ids.has(node.entry.id));
      node.el.classList.toggle("selected", node.entry.id === GX.selected);
    }
    for (const link of GX.links) {
      link.el.classList.toggle("lit", Boolean(focus) && (link.from.entry.id === focus || link.to.entry.id === focus));
    }
    const hubId = focus ? GX.nodes.get(focus)?.hub.id : null;
    for (const hub of GX.hubs.values()) {
      hub.el.classList.toggle("lit", hub.id === hubId);
      hub.field.classList.toggle("lit", hub.id === hubId);
    }
  }

  function rangeSummary(node) {
    const entry = node.entry;
    if (node.resolution) {
      if (node.resolution.ok) {
        const range = node.resolution.range;
        const elite = range.elite ? `<span class="tip-elite">${esc(t("statusElite"))} ${formatOpt(range.elite)}</span>` : "";
        return `<div class="tip-range"><span class="tip-k">${esc(t("forProfile"))}</span> <strong>${formatOpt(range.optimal)} ${esc(entry.unit)}</strong></div>
<div class="tip-sub">${esc(appliesTo(range))} · ${esc(basisLabel(range.basis))}</div>${elite}`;
      }
      return `<div class="tip-sub warn">${esc(node.resolution.reason)}</div>`;
    }
    const first = entry.ranges[0];
    const count = entry.ranges.length === 1 ? t("oneRange") : t("rangesCount", { count: entry.ranges.length });
    return `<div class="tip-range"><strong>${formatOpt(first.optimal)} ${esc(entry.unit)}</strong> <span class="tip-k">${esc(appliesTo(first))}</span></div><div class="tip-sub">${esc(count)}</div>`;
  }

  function showTip(node, event) {
    const tip = document.getElementById("gx-tip");
    const entry = node.entry;
    tip.style.setProperty("--c", node.hub.color);
    tip.innerHTML = `<div class="tip-meta">${esc(kindLabel(entry.kind))} · ${esc(loc(node.hub.cat.name))}</div>
<div class="tip-title">${esc(entry.abbreviation)}</div>
<div class="tip-name">${esc(loc(entry.name))}</div>
${rangeSummary(node)}
<div class="tip-foot">${esc(t("clickForDetails"))}</div>`;
    tip.hidden = false;
    const stage = document.getElementById("gx-stage").getBoundingClientRect();
    let x = event.clientX - stage.left + 16;
    let y = event.clientY - stage.top + 16;
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    if (x + tw > stage.width - 8) x = event.clientX - stage.left - tw - 16;
    if (y + th > stage.height - 8) y = event.clientY - stage.top - th - 16;
    tip.style.transform = `translate(${Math.max(8, x)}px, ${Math.max(8, y)}px)`;
  }

  function hideTip() {
    document.getElementById("gx-tip").hidden = true;
  }

  function onGraphHover(event) {
    const g = event.target.closest(".gx-node");
    const id = g && !g.classList.contains("hidden") ? g.dataset.id : null;
    if (id !== GX.hover) {
      GX.hover = id;
      setHover(id);
    }
    if (id) showTip(GX.nodes.get(id), event);
    else hideTip();
  }

  function onGraphClick(target) {
    const g = target.closest && target.closest(".gx-node");
    if (g && !g.classList.contains("hidden")) {
      selectNode(g.dataset.id, true);
      return;
    }
    const hubG = target.closest && (target.closest(".gx-hub") || target.closest(".gx-hub-field"));
    if (hubG) {
      const hub = GX.hubs.get(hubG.dataset.hub);
      closeDrawer();
      focusPoint(hub.x, hub.y, Math.max(1.6, Math.min(3.2, 260 / hub.radius)), true);
      return;
    }
    closeDrawer();
  }

  function selectNode(id, pan) {
    const node = GX.nodes.get(id);
    if (!node) return;
    GX.selected = id;
    renderDrawer(id);
    setHover(GX.hover);
    hideTip();
    if (pan) focusPoint(node.x, node.y, Math.max(GX.view.k, 2.4), true);
  }

  function chip(node) {
    return `<button type="button" class="gx-chip" data-gx-go="${esc(node.entry.id)}" style="--c:${node.hub.color}">${esc(node.entry.abbreviation)}</button>`;
  }

  function renderDrawer(id) {
    const node = GX.nodes.get(id);
    if (!node) return;
    const entry = node.entry;
    const basis = document.getElementById("filter-basis").value;
    const ranges = basis ? entry.ranges.filter((range) => range.basis === basis) : entry.ranges;
    const hasProfile = profileHasAny();
    const resolution = hasProfile ? resolveEntry(entry, profileForResolve()) : null;
    const inputs = node.links.filter((link) => link.to === node).map((link) => chip(link.from));
    const usedIn = node.links.filter((link) => link.from === node).map((link) => chip(link.to));
    const conn = inputs.length || usedIn.length
      ? `<div class="gx-conn"><p class="calc-label">${esc(t("connections"))}</p>
${inputs.length ? `<p><span class="gx-conn-k">${esc(t("inputsOf"))}</span> ${inputs.join("")}</p>` : ""}
${usedIn.length ? `<p><span class="gx-conn-k">${esc(t("usedIn"))}</span> ${usedIn.join("")}</p>` : ""}</div>`
      : "";
    const body = document.getElementById("gx-drawer-body");
    body.innerHTML = conn + renderEntryCard(entry, ranges.length ? ranges : entry.ranges, resolution, hasProfile);
    const drawer = document.getElementById("gx-drawer");
    drawer.style.setProperty("--c", node.hub.color);
    drawer.hidden = false;
  }

  function closeDrawer() {
    GX.selected = null;
    document.getElementById("gx-drawer").hidden = true;
    setHover(GX.hover);
  }

  function setGraphMode(mode) {
    GX.mode = mode === "list" ? "list" : "graph";
    document.getElementById("gx").dataset.mode = GX.mode;
    document.querySelectorAll("[data-gx-mode]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.gxMode === GX.mode ? "true" : "false");
    });
    if (GX.mode === "graph") requestAnimationFrame(() => fitGraph(false));
  }

  function syncProfileInputs() {
    document.getElementById("gx-sex").value = state.profile.sex;
    document.getElementById("gx-age").value = state.profile.age;
    document.getElementById("gx-ancestry").value = state.profile.ancestry;
    document.getElementById("profile-sex").value = state.profile.sex;
    document.getElementById("profile-age").value = state.profile.age;
    document.getElementById("profile-ancestry").value = state.profile.ancestry;
  }

  function initGraph() {
    buildGraph();
    initPanZoom();
    for (const [gxId, key] of [["gx-sex", "sex"], ["gx-age", "age"], ["gx-ancestry", "ancestry"]]) {
      const el = document.getElementById(gxId);
      el.addEventListener(key === "age" ? "input" : "change", () => {
        state.profile[key] = el.value;
        document.getElementById(`profile-${key}`).value = el.value;
        saveState();
        renderExplore();
        renderPanel();
      });
    }
    document.querySelectorAll("[data-gx-mode]").forEach((button) => {
      button.addEventListener("click", () => setGraphMode(button.dataset.gxMode));
    });
    document.getElementById("gx-close").addEventListener("click", closeDrawer);
    document.getElementById("gx-drawer").addEventListener("click", (event) => {
      const go = event.target.closest("button[data-gx-go]");
      if (go) {
        selectNode(go.dataset.gxGo, true);
        return;
      }
      const withInputs = event.target.closest("button[data-add-with-inputs]");
      if (withInputs) {
        addWithInputs(withInputs.dataset.addWithInputs);
        return;
      }
      const add = event.target.closest("button[data-add-id]");
      if (add) addEntry(add.dataset.addId);
    });
    document.getElementById("filter-category").addEventListener("change", (event) => {
      const hub = GX.hubs.get(event.target.value);
      if (hub && GX.mode === "graph") focusPoint(hub.x, hub.y, Math.max(1.4, Math.min(3, 240 / hub.radius)), true);
      else if (!event.target.value) fitGraph(true);
    });
    document.getElementById("filter-search").addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || GX.mode !== "graph") return;
      const first = [...GX.nodes.values()].find((node) => node.el.classList.contains("match") && !node.el.classList.contains("hidden"));
      if (first) selectNode(first.entry.id, true);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && GX.selected) closeDrawer();
    });
  }

  function init() {
    document.getElementById("homepage-link").href = DATA.homepage;
    document.getElementById("github-link").href = DATA.homepage;
    document.querySelectorAll(".copy-btn").forEach((button) => {
      button.addEventListener("click", async () => {
        const target = button.dataset.copyTarget
          ? document.getElementById(button.dataset.copyTarget)
          : button.parentElement.querySelector("code");
        const text = button.dataset.copy || target.textContent;
        try {
          await navigator.clipboard.writeText(text);
          showToast(t("toastCopied"));
        } catch {
          // Clipboard can be unavailable (file:// or denied permission): select the text instead.
          const range = document.createRange();
          range.selectNodeContents(target);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
      });
    });
    document.body.dataset.tab = "explore";
    initGraph();
    applyLanguage();
    document.querySelectorAll(".lang-switch button[data-lang]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });

    document.getElementById("profile-sex").value = state.profile.sex;
    document.getElementById("profile-age").value = state.profile.age;
    document.getElementById("profile-ancestry").value = state.profile.ancestry;
    document.getElementById("group-mode").value = state.groupMode;
    syncProfileInputs();

    document.getElementById("profile-sex").addEventListener("change", onProfileChange);
    document.getElementById("profile-age").addEventListener("input", onProfileChange);
    document.getElementById("profile-ancestry").addEventListener("change", onProfileChange);

    for (const id of [
      "filter-search",
      "filter-kind",
      "filter-category",
      "filter-basis",
      "filter-profile",
    ]) {
      document.getElementById(id).addEventListener("input", renderExplore);
      document.getElementById(id).addEventListener("change", renderExplore);
    }
    document.getElementById("clear-filters").addEventListener("click", () => {
      document.getElementById("filter-search").value = "";
      document.getElementById("filter-kind").value = "";
      document.getElementById("filter-category").value = "";
      document.getElementById("filter-basis").value = "";
      document.getElementById("filter-profile").checked = false;
      renderExplore();
    });

    document.querySelectorAll(".tab").forEach((button) => {
      button.addEventListener("click", () => switchTab(button.dataset.tab));
    });
    // explorer.biokub.com/#api opens the MCP & API tab directly.
    if (location.hash === "#api") switchTab("api");

    document.getElementById("results").addEventListener("click", (event) => {
      const withInputs = event.target.closest("button[data-add-with-inputs]");
      if (withInputs) {
        addWithInputs(withInputs.dataset.addWithInputs);
        return;
      }
      const button = event.target.closest("button[data-add-id]");
      if (!button) return;
      addEntry(button.dataset.addId);
    });

    // "See the formula and sources" in the PhenoAge tab opens its card in Explore.
    document.addEventListener("click", (event) => {
      if (event.target.closest("button[data-pheno-details]")) {
        switchTab("explore");
        if (GX.mode === "graph") {
          selectNode(PHENOAGE_ID, true);
          const details = document.querySelector("#gx-drawer .calc-details");
          if (details) details.open = true;
          return;
        }
        document.getElementById("filter-search").value = "PhenoAge";
        renderExplore();
        const card = document.querySelector(`.card[data-entry-id="${PHENOAGE_ID}"]`);
        if (card) {
          const details = card.querySelector(".calc-details");
          if (details) details.open = true;
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });

    document.getElementById("pheno-view").addEventListener("input", (event) => {
      const input = event.target.closest("input[data-pheno-input]");
      if (input) onPhenoInput(input);
    });

    document.getElementById("add-search").addEventListener("input", renderAddCombo);
    document.getElementById("add-search").addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        document.getElementById("add-results").hidden = true;
      }
    });
    document.getElementById("add-results").addEventListener("click", (event) => {
      const item = event.target.closest("li[data-add-id]");
      if (!item) return;
      const id = item.dataset.addId;
      addEntry(id, { switchToPanel: true });
      document.getElementById("add-search").value = "";
      document.getElementById("add-results").hidden = true;
      focusValueInput(id);
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".combo")) {
        document.getElementById("add-results").hidden = true;
      }
    });

    document.getElementById("group-mode").addEventListener("change", (event) => {
      state.groupMode = event.target.value;
      saveState();
      renderPanel();
    });

    document.getElementById("panel-entries").addEventListener("input", (event) => {
      const input = event.target.closest("input[data-value-id]");
      if (input) onValueInput(input);
    });
    document.getElementById("panel-entries").addEventListener("change", (event) => {
      const input = event.target.closest("input[data-value-id]");
      if (!input) return;
      onValueInput(input);
      renderPanel();
    });
    document.getElementById("panel-entries").addEventListener("click", (event) => {
      const addMissing = event.target.closest("button[data-add-missing]");
      if (addMissing) {
        const entry = entryById.get(addMissing.dataset.addMissing);
        const result = entry ? computeCalculation(entry) : null;
        const missing = (result && result.missing) || [];
        for (const ref of missing) {
          if (entryById.has(ref) && !state.entries[ref]) state.entries[ref] = { value: null };
        }
        if (missing.length) {
          saveState();
          updatePanelCount();
          renderPanel();
          focusValueInput(missing[0]);
          showToast(t("toastAddedInputs", { count: missing.length }));
        }
        return;
      }
      const button = event.target.closest("button[data-remove-id]");
      if (!button) return;
      const id = button.dataset.removeId;
      delete state.entries[id];
      saveState();
      renderPanel();
      showToast(t("toastRemoved"));
    });

    document.getElementById("clear-panel").addEventListener("click", () => {
      if (!Object.keys(state.entries).length) return;
      if (!window.confirm(t("confirmClear"))) return;
      state.entries = {};
      saveState();
      renderPanel();
      showToast(t("toastCleared"));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "/") return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const activeView = document.querySelector(".view.active")?.id;
      if (activeView === "view-explore") {
        event.preventDefault();
        document.getElementById("filter-search").focus();
      } else if (activeView === "view-panel") {
        event.preventDefault();
        document.getElementById("add-search").focus();
      }
    });

    renderExplore();
    renderPanel();
  }

  init();
})();
