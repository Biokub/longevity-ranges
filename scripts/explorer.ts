import { readFileSync } from "node:fs";

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Longevity Ranges Explorer</title>
<meta name="description" content="Searchable, sourced optimal biomarker ranges, longevity metrics and derived calculations, with a private, browser-only space for your own results.">
<meta name="theme-color" content="#0F1519">
<style>__CSS__</style>
</head>
<body>
<header class="app-header no-print">
  <div class="header-inner">
    <div class="brand-row">
      <h1>Longevity Ranges</h1>
      <p class="sub"><span id="dataset-meta"></span><span class="disclaimer" id="disclaimer"></span></p>
      <div class="brand-right">
        <p class="header-links"><a class="gh-link icon-only" id="github-link" href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">__GITHUB__</a><a class="gh-link icon-only" href="https://www.npmjs.com/package/longevity-ranges" target="_blank" rel="noopener noreferrer" aria-label="npm" title="npm">__NPM__</a></p>
        <a class="bk-home" href="https://biokub.com" target="_blank" rel="noopener noreferrer" title="biokub.com">__BIOKUB__</a>
        <div class="lang-switch" role="group" aria-label="Language" data-i18n-aria="language">
          <button type="button" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" data-lang="fr" aria-pressed="false">FR</button>
        </div>
      </div>
    </div>
    <nav class="tabs" aria-label="Views">
      <button class="tab active" type="button" data-tab="explore"><span data-i18n="tabExplore">Explore</span></button>
      <button class="tab" type="button" data-tab="api"><span data-i18n="tabApi">MCP &amp; API</span></button>
      <button class="tab" type="button" data-tab="panel"><span data-i18n="tabPanel">My results</span> <span class="pill" id="panel-count">0</span></button>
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
    <div class="gx" id="gx" data-mode="graph">
      <div class="gx-hud no-print" aria-label="Filters">
        <div class="gx-row">
          <label class="gx-search"><span data-i18n="search">Search</span>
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
        </div>
        <div class="gx-row gx-row-profile">
          <span class="gx-tag" data-i18n="profile">Your profile</span>
          <label class="gx-inline"><span data-i18n="sex">Sex</span>
            <select id="gx-sex">
              <option value="" data-i18n="notSet">Not set</option>
              <option value="male" data-i18n="male">Male</option>
              <option value="female" data-i18n="female">Female</option>
            </select>
          </label>
          <label class="gx-inline"><span data-i18n="age">Age</span>
            <input id="gx-age" type="number" min="0" max="120" step="1" inputmode="numeric" placeholder="years" data-i18n-placeholder="years">
          </label>
          <label class="gx-inline"><span data-i18n="ancestry">Ancestry</span>
            <select id="gx-ancestry"></select>
          </label>
          <label class="gx-check"><input id="filter-profile" type="checkbox"> <span data-i18n="applicable">Applicable to my profile</span></label>
          <span class="gx-spacer"></span>
          <div class="gx-toggle" role="group">
            <button type="button" data-gx-mode="graph" aria-pressed="true" data-i18n="viewGraph">Graph</button>
            <button type="button" data-gx-mode="list" aria-pressed="false" data-i18n="viewList">List</button>
          </div>
          <button id="clear-filters" class="gx-btn" type="button" data-i18n="clear">Clear</button>
        </div>
      </div>
      <div class="gx-stage" id="gx-stage">
        <svg id="gx-svg" class="gx-svg" role="img" aria-label="Biomarker context graph"></svg>
        <div class="gx-status no-print"><span id="gx-count"></span></div>
        <div class="gx-legend no-print" id="gx-legend"></div>
        <div class="gx-zoom no-print">
          <button type="button" data-gx-zoom="in" aria-label="Zoom in">+</button>
          <button type="button" data-gx-zoom="out" aria-label="Zoom out">−</button>
          <button type="button" data-gx-zoom="fit" aria-label="Fit">⤢</button>
        </div>
        <div class="gx-tip" id="gx-tip" hidden></div>
        <aside class="gx-drawer" id="gx-drawer" hidden>
          <button type="button" class="gx-close" id="gx-close" aria-label="Close">×</button>
          <div id="gx-drawer-body"></div>
        </aside>
      </div>
      <div class="gx-list">
        <p class="results-meta"><span id="result-count"></span> <span id="profile-note" class="profile-note"></span></p>
        <div id="results" class="cards"></div>
      </div>
    </div>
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

  <section id="view-api" class="view">
    <div class="api-view">
      <div class="pheno-intro">
        <p class="pheno-eyebrow" data-i18n="apiEyebrow">For developers</p>
        <h2 data-i18n="apiTitle">MCP &amp; API</h2>
        <p class="pheno-text" data-i18n="apiIntro">The same dataset, served by Biokub as an MCP server for AI assistants and a public REST API. Read-only, no key or sign-up needed.</p>
        <p class="pheno-text"><a href="__API_DOCS__" target="_blank" rel="noopener noreferrer" data-i18n="apiDocs">Full documentation</a></p>
      </div>

      <div class="api-grid">
        <article class="api-card">
          <h3 data-i18n="apiMcpTitle">MCP server</h3>
          <p class="api-text" data-i18n="apiMcpText">Streamable HTTP, stateless, no authentication. Add it to any MCP client (Claude, Cursor, etc.) to query the ranges from an assistant.</p>
          <div class="api-endpoint"><code>https://api.biokub.com/api/longevity-ranges/mcp</code><button class="btn small copy-btn" type="button" data-copy="https://api.biokub.com/api/longevity-ranges/mcp" data-i18n="copy">Copy</button></div>
          <p class="api-label" data-i18n="apiConfig">Client configuration</p>
          <div class="api-code"><pre id="api-mcp-config">{
  "mcpServers": {
    "biokub-longevity-ranges": {
      "type": "http",
      "url": "https://api.biokub.com/api/longevity-ranges/mcp"
    }
  }
}</pre><button class="btn small copy-btn" type="button" data-copy-target="api-mcp-config" data-i18n="copy">Copy</button></div>
          <p class="api-label" data-i18n="apiTools">Read-only tools</p>
          <ul class="api-tools">
            <li><code>get_dataset_info</code></li>
            <li><code>list_biomarkers</code></li>
            <li><code>get_biomarker</code></li>
            <li><code>classify_biomarker_value</code></li>
            <li><code>list_calculations</code></li>
            <li><code>get_calculation</code></li>
            <li><code>evaluate_calculation</code></li>
          </ul>
        </article>

        <article class="api-card">
          <h3 data-i18n="apiRestTitle">REST API</h3>
          <p class="api-text" data-i18n="apiRestText">Search entries, resolve the range for a sex, age and ancestry profile, classify a value and evaluate derived calculations.</p>
          <div class="api-endpoint"><code>https://api.biokub.com/api/longevity-ranges</code><button class="btn small copy-btn" type="button" data-copy="https://api.biokub.com/api/longevity-ranges" data-i18n="copy">Copy</button></div>
          <p class="api-label" data-i18n="apiExample">Example</p>
          <div class="api-code"><pre id="api-example-curl">curl 'https://api.biokub.com/api/longevity-ranges/biomarkers/apob?sex=male&amp;age=42'</pre><button class="btn small copy-btn" type="button" data-copy-target="api-example-curl" data-i18n="copy">Copy</button></div>
        </article>
      </div>

      <article class="api-card api-endpoints">
        <h3 data-i18n="apiEndpoints">REST endpoints</h3>
        <ul class="api-routes">
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges</code></div><p data-i18n="epMeta">Dataset metadata: version, license, disclaimer, counts, categories, populations</p></li>
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges/dataset</code></div><p data-i18n="epDataset">The complete dataset JSON</p></li>
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges/biomarkers?category=&amp;q=</code></div><p data-i18n="epBiomarkers">Biomarker and longevity-metric summaries</p></li>
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges/biomarkers/:id?sex=&amp;age=&amp;ancestry=</code></div><p data-i18n="epBiomarker">One entry and the range matching the profile</p></li>
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges/biomarkers/:id/classify?value=&amp;sex=&amp;age=&amp;ancestry=</code></div><p data-i18n="epClassify">Classifies a measured value: optimal, borderline, abnormal, outside_optimal or unresolved</p></li>
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges/calculations?category=&amp;q=</code></div><p data-i18n="epCalcs">Derived-calculation summaries</p></li>
          <li><div class="api-route"><span class="api-method">GET</span><code>/api/longevity-ranges/calculations/:id?sex=&amp;age=&amp;ancestry=</code></div><p data-i18n="epCalc">One calculation with inputs, formula, sources and resolved range</p></li>
          <li><div class="api-route"><span class="api-method post">POST</span><code>/api/longevity-ranges/calculations/:id/evaluate</code></div><p data-i18n="epEvaluate">Computes a calculation from supplied inputs</p></li>
        </ul>
        <p class="api-note" data-i18n="apiIdNote">:id accepts the kebab id or the UPPER_SNAKE code (apob or APO_B). A missing sex, age or ancestry only matches unisex, unbounded or default rows.</p>
      </article>

      <p class="honesty-note" data-i18n="apiLimits">Limits: 120 requests per minute per IP for REST, 60 for MCP. Reads are cached for 5 minutes. The API serves the dataset version deployed on Biokub's backend, reported by the metadata endpoint. Educational reference, not medical advice.</p>
    </div>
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
  // Biokub logo (biokub-website/public/biokub-logo.svg), fills switched to currentColor.
  const biokub = readFileSync(new URL("./explorer/biokub.svg", import.meta.url), "utf8").trim();
  const json = JSON.stringify(doc)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return HTML.replace("__CSS__", () => css.replace("__FONT__", () => font))
    .replaceAll("__GITHUB__", () => github)
    .replaceAll("__NPM__", () => npm)
    .replace("__BIOKUB__", () => biokub)
    .replaceAll("__API_DOCS__", () => "https://github.com/Biokub/longevity-ranges/blob/main/docs/API.md")
    .replace("__DATA__", () => json)
    .replace("__CALC__", () => toCalcScript(calcJs, functionNames).replace(/<\/script/gi, "<\\/script"))
    .replace("__JS__", () => js);
}
