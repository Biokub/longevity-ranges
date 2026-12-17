import { readFileSync } from "node:fs";

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Longevity Ranges Explorer · Biokub</title>
<meta name="description" content="Searchable, sourced optimal biomarker ranges, longevity metrics and derived calculations, with a private browser-only lab panel.">
<meta name="theme-color" content="#0F1519">
<style>__CSS__</style>
</head>
<body>
<header class="app-header no-print">
  <div class="header-inner">
    <div class="brand-row">
      <span class="brand-product">Longevity Ranges</span>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-aria="language">
        <button type="button" data-lang="en" aria-pressed="true">EN</button>
        <button type="button" data-lang="fr" aria-pressed="false">FR</button>
      </div>
    </div>
    <h1 data-i18n="title">Explorer &amp; personal lab panel</h1>
    <p class="sub" id="dataset-meta"></p>
    <p class="header-links"><a class="gh-link" id="github-link" href="#" target="_blank" rel="noopener noreferrer">__GITHUB__<span>GitHub</span></a> · <a class="gh-link" href="https://www.npmjs.com/package/longevity-ranges" target="_blank" rel="noopener noreferrer">__NPM__<span>npm</span></a></p>
    <p class="disclaimer" id="disclaimer"></p>
    <nav class="tabs" aria-label="Views">
      <button class="tab active" type="button" data-tab="explore"><span data-i18n="tabExplore">Explore</span></button>
      <button class="tab" type="button" data-tab="panel"><span data-i18n="tabPanel">My lab panel</span> <span class="pill" id="panel-count">0</span></button>
      <button class="tab" type="button" data-tab="pheno"><span data-i18n="tabPheno">PhenoAge</span></button>
    </nav>
  </div>
</header>

<section class="profile-bar no-print" aria-label="Your profile" data-i18n-aria="profile">
  <div class="profile-inner">
    <strong class="profile-title" data-i18n="profile">Your profile</strong>
    <label><span data-i18n="sex">Sex</span>
      <select id="profile-sex">
        <option value="" data-i18n="notSet">Not set</option>
        <option value="male" data-i18n="male">Male</option>
        <option value="female" data-i18n="female">Female</option>
      </select>
    </label>
    <label><span data-i18n="age">Age</span>
      <input id="profile-age" type="number" min="0" max="120" step="1" inputmode="numeric" placeholder="years" data-i18n-placeholder="years">
    </label>
    <label><span data-i18n="ancestry">Ancestry</span>
      <select id="profile-ancestry"></select>
    </label>
    <span class="profile-hint" data-i18n="profileHint">Used to pick the matching sex, age and ancestry row. Stored in this browser only.</span>
  </div>
</section>

<main>
  <section id="view-explore" class="view active">
    <div class="filters no-print" aria-label="Filters">
      <label class="search-field"><span data-i18n="search">Search</span>
        <input id="filter-search" type="search" placeholder="Name, abbreviation, id, LOINC, category…" data-i18n-placeholder="searchPlaceholder" autocomplete="off">
      </label>
      <label><span data-i18n="kind">Kind</span>
        <select id="filter-kind">
          <option value="" data-i18n="allKinds">All kinds</option>
          <option value="biomarker" data-i18n="kindsBiomarker">Biomarkers</option>
          <option value="metric" data-i18n="kindsMetric">Longevity metrics</option>
          <option value="calculation" data-i18n="kindsCalculation">Calculations</option>
        </select>
      </label>
      <label><span data-i18n="category">Category</span>
        <select id="filter-category"></select>
      </label>
      <label><span data-i18n="basis">Basis</span>
        <select id="filter-basis">
          <option value="" data-i18n="allBases">All bases</option>
          <option value="longevity" data-i18n="basisLongevity">Longevity</option>
          <option value="functional" data-i18n="basisFunctional">Functional</option>
          <option value="lab-reference" data-i18n="basisLab">Lab reference</option>
        </select>
      </label>
      <label class="check"><input id="filter-profile" type="checkbox"> <span data-i18n="applicable">Applicable to my profile</span></label>
      <button id="clear-filters" class="btn ghost no-print" type="button" data-i18n="clear">Clear</button>
    </div>
    <p class="results-meta"><span id="result-count"></span> <span id="profile-note" class="profile-note"></span></p>
    <div id="results" class="cards"></div>
  </section>

  <section id="view-panel" class="view">
    <div class="panel-toolbar no-print">
      <div class="add-box">
        <label for="add-search" data-i18n="addLabel">Add a biomarker, metric or calculation</label>
        <div class="combo">
          <input id="add-search" type="search" placeholder="Type a name, abbreviation, id or LOINC…" data-i18n-placeholder="addPlaceholder" autocomplete="off">
          <ul id="add-results" class="combo-list" hidden></ul>
        </div>
      </div>
      <div class="panel-actions">
        <label><span data-i18n="group">Group</span>
          <select id="group-mode">
            <option value="status" data-i18n="groupStatus">Status / priority</option>
            <option value="category" data-i18n="groupCategory">Category</option>
          </select>
        </label>
        <button id="clear-panel" class="btn danger ghost" type="button" data-i18n="clearAll">Clear all</button>
      </div>
    </div>
    <div id="panel-summary" class="summary"></div>
    <div id="panel-entries"></div>
    <p class="honesty-note" data-i18n="honesty">Status compares each measured value with the published optimal range for your profile. The dataset has no population standard deviations or risk model, so no z-score or hazard ratio is computed. Distances are shown in the entry's own units.</p>
  </section>

  <section id="view-pheno" class="view">
    <div id="pheno-view" class="pheno-view"></div>
  </section>
</main>

<footer class="no-print">
  <div class="footer-inner">
    <p><span data-i18n="footer">Educational reference for adults. Not medical advice. Data CC BY 4.0 · Code MIT</span> · <a class="gh-link" id="homepage-link" href="#" target="_blank" rel="noopener noreferrer">__GITHUB__<span data-i18n="sourceRepo">Source repository</span></a> · <a class="gh-link" href="https://www.npmjs.com/package/longevity-ranges" target="_blank" rel="noopener noreferrer">__NPM__<span>npm</span></a></p>
  </div>
</footer>
<div id="toast" class="toast" role="status" aria-live="polite"></div>

<script type="application/json" id="explorer-data">__DATA__</script>
<script>__CALC__</script>
<script>__JS__</script>
</body>
</html>
`;

// Inlines the generated calculation module as a classic script exposing
// window.LONGEVITY_RANGES_CALCULATIONS: { [calculation id]: (inputs) => number }.
export function toCalcScript(calcJs: string, functionNames: Record<string, string>): string {
  const body = calcJs.replace(/^export function /gm, "function ");
  const map = Object.entries(functionNames)
    .map(([id, fn]) => `    ${JSON.stringify(id)}: ${fn},`)
    .join("\n");
  return `window.LONGEVITY_RANGES_CALCULATIONS = (() => {\n${body}\n  return {\n${map}\n  };\n})();`;
}

export function toExplorer(doc: unknown, calcJs: string, functionNames: Record<string, string>): string {
  const css = readFileSync(new URL("./explorer/style.css", import.meta.url), "utf8");
  const js = readFileSync(new URL("./explorer/app.js", import.meta.url), "utf8");
  // League Spartan (SIL Open Font License 1.1, see scripts/explorer/fonts/OFL.txt) is inlined
  // so the page stays self-contained and makes no network requests.
  const font = readFileSync(new URL("./explorer/fonts/league-spartan-latin-wght-normal.woff2", import.meta.url)).toString("base64");
  // GitHub mark from Octicons (MIT, github.com/primer/octicons).
  const github = readFileSync(new URL("./explorer/github.svg", import.meta.url), "utf8").trim();
  // npm logo from Simple Icons (CC0, simpleicons.org).
  const npm = readFileSync(new URL("./explorer/npm.svg", import.meta.url), "utf8").trim();
  const json = JSON.stringify(doc)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return HTML.replace("__CSS__", () => css.replace("__FONT__", () => font))
    .replaceAll("__GITHUB__", () => github)
    .replaceAll("__NPM__", () => npm)
    .replace("__DATA__", () => json)
    .replace("__CALC__", () => toCalcScript(calcJs, functionNames).replace(/<\/script/gi, "<\\/script"))
    .replace("__JS__", () => js);
}
