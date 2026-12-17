import { readFileSync } from "node:fs";

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Longevity Ranges Explorer</title>
<meta name="description" content="Searchable, sourced optimal biomarker ranges, longevity metrics and derived calculations, with a private browser-only lab panel.">
<style>__CSS__</style>
</head>
<body>
<header class="app-header no-print">
  <div class="header-main">
    <div>
      <p class="eyebrow">Longevity Ranges</p>
      <h1>Explorer &amp; personal lab panel</h1>
      <p class="sub" id="dataset-meta"></p>
    </div>
    <nav class="tabs" aria-label="Views">
      <button class="tab active" type="button" data-tab="explore">Explore</button>
      <button class="tab" type="button" data-tab="panel">My lab panel <span class="pill" id="panel-count">0</span></button>
      <button class="tab" type="button" data-tab="report">Report</button>
    </nav>
  </div>
  <p class="disclaimer" id="disclaimer"></p>
</header>

<section class="profile-bar no-print" aria-label="Your profile">
  <strong>Your profile</strong>
  <label>Sex
    <select id="profile-sex">
      <option value="">Not set</option>
      <option value="male">Male</option>
      <option value="female">Female</option>
    </select>
  </label>
  <label>Age
    <input id="profile-age" type="number" min="0" max="120" step="1" inputmode="numeric" placeholder="years">
  </label>
  <label>Ancestry
    <select id="profile-ancestry"></select>
  </label>
  <span class="profile-hint">Used to pick the matching sex, age and ancestry row. Stored in this browser only.</span>
</section>

<main>
  <section id="view-explore" class="view active">
    <div class="filters no-print" aria-label="Filters">
      <label class="search-field">Search
        <input id="filter-search" type="search" placeholder="Name, abbreviation, id, LOINC, category…" autocomplete="off">
      </label>
      <label>Kind
        <select id="filter-kind">
          <option value="">All kinds</option>
          <option value="biomarker">Biomarkers</option>
          <option value="metric">Longevity metrics</option>
          <option value="calculation">Calculations</option>
        </select>
      </label>
      <label>Category
        <select id="filter-category"></select>
      </label>
      <label>Basis
        <select id="filter-basis">
          <option value="">All bases</option>
          <option value="longevity">Longevity</option>
          <option value="functional">Functional</option>
          <option value="lab-reference">Lab reference</option>
        </select>
      </label>
      <label class="check"><input id="filter-profile" type="checkbox"> Applicable to my profile</label>
      <button id="clear-filters" class="btn ghost no-print" type="button">Clear</button>
    </div>
    <p class="results-meta"><span id="result-count"></span> <span id="profile-note"></span></p>
    <div id="results" class="cards"></div>
  </section>

  <section id="view-panel" class="view">
    <div class="panel-toolbar no-print">
      <div class="add-box">
        <label for="add-search">Add a biomarker, metric or calculation</label>
        <div class="combo">
          <input id="add-search" type="search" placeholder="Type a name, abbreviation, id or LOINC…" autocomplete="off">
          <ul id="add-results" class="combo-list" hidden></ul>
        </div>
      </div>
      <div class="panel-actions">
        <label>Group
          <select id="group-mode">
            <option value="status">Status / priority</option>
            <option value="category">Category</option>
          </select>
        </label>
        <button id="print-report" class="btn" type="button">Print report</button>
        <button id="share-panel" class="btn" type="button">Copy share link</button>
        <button id="clear-panel" class="btn danger ghost" type="button">Clear all</button>
      </div>
    </div>
    <div id="panel-summary" class="summary"></div>
    <div id="panel-entries"></div>
    <p class="honesty-note">Status compares each measured value with the published optimal range for your profile. The dataset has no population standard deviations or risk model, so no z-score or hazard ratio is computed. Distances are shown in the entry's own units.</p>
  </section>

  <section id="view-report" class="view">
    <div id="report" class="report"></div>
  </section>
</main>

<footer class="no-print">
  <p>Educational reference for adults. Not medical advice. Data CC BY 4.0 · Code MIT · <a id="homepage-link" href="#">Source repository</a></p>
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
  const json = JSON.stringify(doc)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return HTML.replace("__CSS__", () => css)
    .replace("__DATA__", () => json)
    .replace("__CALC__", () => toCalcScript(calcJs, functionNames).replace(/<\/script/gi, "<\\/script"))
    .replace("__JS__", () => js);
}
