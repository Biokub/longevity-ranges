(() => {
  "use strict";

  const DATA = JSON.parse(document.getElementById("explorer-data").textContent);
  const STORAGE_KEY = "longevity-ranges-explorer-v1";

  const categoryById = new Map(DATA.categories.map((c, index) => [c.id, { ...c, order: index }]));
  const populationById = new Map(DATA.populations.map((p) => [p.id, p]));
  const KIND_LABEL = { biomarker: "Biomarker", metric: "Longevity metric", calculation: "Calculation" };
  const KIND_ORDER = { biomarker: 0, metric: 1, calculation: 2 };
  const BASIS_LABEL = { longevity: "Longevity", functional: "Functional", "lab-reference": "Lab reference" };
  const BASIS_RANK = { longevity: 0, functional: 1, "lab-reference": 2 };
  const STATUS_LABEL = { below: "Below optimal", within: "Within optimal", above: "Above optimal" };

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
        KIND_LABEL[entry.kind],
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
    if (min === null) return `≤ ${max} y`;
    if (max === null) return `${min}+ y`;
    return `${min}–${max} y`;
  }

  function appliesTo(range) {
    const sex = { all: "All adults", male: "Men", female: "Women" }[range.sex] || range.sex;
    const age = formatAge(range.age);
    let base;
    if (!age) base = sex;
    else base = `${range.sex === "all" ? "All" : sex}, ${age}`;
    const ancestryId = range.ancestry || "all";
    if (ancestryId === "all") return base;
    const pop = populationById.get(ancestryId);
    return `${pop ? pop.name.en : ancestryId} · ${base}`;
  }

  function basisBadge(basis) {
    return `<span class="badge basis-${esc(basis)}">${esc(BASIS_LABEL[basis] || basis)}</span>`;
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
    <span class="citation"><strong>${esc(label || "Source")}:</strong> ${esc(source.citation)}</span>
    <span>${linksHtml(source.urls)}</span>
    <span>Accessed ${esc(source.accessed)}</span>
  </div>
  <blockquote class="quote">${esc(source.quote)}</blockquote>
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

  function decodeShareHash() {
    const match = (location.hash || "").match(/^#panel=(.+)$/);
    if (!match) return null;
    try {
      const base64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
      const binary = atob(padded);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const decoded = JSON.parse(new TextDecoder().decode(bytes));
      if (!decoded || typeof decoded !== "object") return null;
      return sanitizeState(decoded);
    } catch {
      return null;
    }
  }

  function encodeShareState() {
    const payload = {
      v: 1,
      profile: state.profile,
      entries: state.entries,
      groupMode: state.groupMode,
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  let state = loadStoredState();
  const sharedState = decodeShareHash();
  let openedFromShare = false;
  if (sharedState) {
    state = sharedState;
    openedFromShare = true;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage can be unavailable in private or file contexts
    }
  }
  if (openedFromShare) saveState();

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
    if (state.profile.sex) parts.push(state.profile.sex === "male" ? "Male" : "Female");
    const age = profileAge();
    if (age !== null) parts.push(`age ${age}`);
    if (state.profile.ancestry) {
      const pop = populationById.get(state.profile.ancestry);
      parts.push(pop ? `${pop.name.en} (${pop.name.fr})` : state.profile.ancestry);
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
        return { ok: false, reason: "Set your sex to match a sex-specific range.", need: "sex" };
      }
      const hasAncestrySpecific = entry.ranges.some((range) => (range.ancestry || "all") !== "all");
      if (ancestry === "all" && hasAncestrySpecific) {
        return {
          ok: false,
          reason: "Set your ancestry to match an ancestry-specific range.",
          need: "ancestry",
        };
      }
      return { ok: false, reason: "No published range applies to this profile." };
    }

    let pool;
    if (age === null) {
      const unrestricted = base.filter(
        (range) => range.age.min === null && range.age.max === null,
      );
      if (!unrestricted.length) {
        return { ok: false, reason: "Set your age to choose the matching age band.", need: "age" };
      }
      pool = unrestricted;
    } else {
      pool = base.filter(
        (range) =>
          (range.age.min === null || age >= range.age.min) &&
          (range.age.max === null || age <= range.age.max),
      );
      if (!pool.length) {
        return { ok: false, reason: `No published range covers age ${age}.` };
      }
    }

    const score = (range) =>
      ((range.ancestry || "all") !== "all" ? 4 : 0) +
      (range.sex !== "all" ? 2 : 0) +
      (range.age.min !== null || range.age.max !== null ? 1 : 0);
    const maxScore = Math.max(...pool.map(score));
    const best = pool.filter((range) => score(range) === maxScore);
    if (best.length > 1) {
      return { ok: false, reason: "Multiple ranges match; refine your profile." };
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
    if (status === "below") {
      distanceText = `${formatDelta(min - value)} ${entry.unit} below the lower bound (${formatOpt(range.optimal)} ${entry.unit})`;
    } else if (status === "above") {
      distanceText = `${formatDelta(value - max)} ${entry.unit} above the upper bound (${formatOpt(range.optimal)} ${entry.unit})`;
    } else {
      const parts = [];
      if (min !== null) parts.push(`${formatDelta(value - min)} ${entry.unit} above the lower bound`);
      if (max !== null) parts.push(`${formatDelta(max - value)} ${entry.unit} below the upper bound`);
      distanceText = parts.length ? `Inside range — ${parts.join(", ")}` : "Inside range";
    }
    return { kind: "evaluated", status, tier: tierOf(range, value), range, distanceText };
  }

  // Mirrors tierOf in scripts/lib.ts: borderline = outside optimal but not past a sourced abnormal threshold.
  function tierOf(range, value) {
    const { min, max } = range.optimal;
    if ((min === null || value >= min) && (max === null || value <= max)) return "optimal";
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
    return `${parts.join(" or ")} ${unit}`;
  }

  const TIER_LABEL = { borderline: "Borderline", abnormal: "Abnormal" };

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
      return { ok: false, missing: [], needs: [], error: "The formula is undefined for these values (for example the log of 0)." };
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
    if (!entry) return { kind: "no-value", reason: "Unknown entry." };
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
      const text = manual !== null
        ? `Computed from your values: <strong>${esc(formatComputed(result.value))} ${esc(entry.unit)}</strong>. The value you typed is used instead.`
        : `Computed from your values: <strong>${esc(formatComputed(result.value))} ${esc(entry.unit)}</strong>. Type a value to override it.`;
      return `<p class="calc-status ok">${text}</p>`;
    }
    if (result.error) return `<p class="calc-status">${esc(result.error)}</p>`;
    const parts = [];
    if (result.missing && result.missing.length) {
      const names = result.missing.map((ref) => esc(entryById.get(ref)?.abbreviation || ref)).join(", ");
      parts.push(`values for ${names}`);
    }
    if (result.needs && result.needs.length) parts.push(`your ${result.needs.join(" and ")} in the profile`);
    if (!parts.length) return "";
    const button = result.missing && result.missing.length
      ? ` <button class="btn small ghost no-print" type="button" data-add-missing="${esc(entry.id)}">Add missing inputs</button>`
      : "";
    return `<p class="calc-status">To compute it from your panel, add ${parts.join(" and ")}.${button}</p>`;
  }

  function targetBox(entry, range) {
    const si =
      range.optimal_si && entry.si
        ? `<p><strong>SI target:</strong> ${formatOpt(range.optimal_si)} ${esc(entry.si.unit)}</p>`
        : "";
    const note = range.note ? `<p class="range-note">${esc(range.note)}</p>` : "";
    return `<div class="target-box">
  <p><strong>Target:</strong> ${formatOpt(range.optimal)} ${esc(entry.unit)}</p>
  ${si}
  <p><strong>Applies to:</strong> ${esc(appliesTo(range))} · <strong>Basis:</strong> ${basisBadge(range.basis)}</p>
  ${note}
  ${sourceBlock(range.source, "Source")}
</div>`;
  }

  function computedHtml(entry, evaluation) {
    return calcStatusHtml(entry) + evaluationHtml(entry, evaluation);
  }

  function evaluationHtml(entry, evaluation) {
    if (evaluation.kind === "evaluated") {
      const tier = TIER_LABEL[evaluation.tier]
        ? ` <span class="tier-badge ${evaluation.tier}">${TIER_LABEL[evaluation.tier]}</span>`
        : "";
      return `<span class="status-badge ${evaluation.status}">${STATUS_LABEL[evaluation.status]}</span>${tier}
<p class="distance">${esc(evaluation.distanceText)}</p>
${targetBox(entry, evaluation.range)}`;
    }
    if (evaluation.kind === "unresolved") {
      return `<span class="status-badge unresolved">Not evaluated</span>
<p class="unresolved-note">${esc(evaluation.reason)}</p>`;
    }
    return `<span class="status-badge no-value">No value</span>
<p class="unresolved-note">Enter a measured value in ${esc(entry.unit)}.</p>
${evaluation.range ? targetBox(entry, evaluation.range) : ""}`;
  }

  function evalStatusKey(evaluation) {
    if (evaluation.kind === "evaluated") return evaluation.status;
    return evaluation.kind === "unresolved" ? "unresolved" : "no-value";
  }

  function renderCalculationBox(entry) {
    const inputs = entry.inputs
      .map(
        (input) =>
          `<code>${esc(input.as)}</code> ← <code>${esc(input.ref)}</code> (${esc(input.unit)})`,
      )
      .join(", ");
    const demographics = entry.demographics?.length
      ? `<p><strong>Demographics:</strong> ${entry.demographics
          .map((d) => (d === "sex" ? "sex (1 = male, 0 = female)" : "age (years)"))
          .join(", ")}</p>`
      : "";
    const interpretation = entry.interpretation
      ? `<p class="interpretation"><strong>Interpretation (EN):</strong> ${esc(entry.interpretation.en)}</p>
<p class="interpretation"><strong>Interprétation (FR):</strong> ${esc(entry.interpretation.fr)}</p>`
      : "";
    const note = entry.note ? `<p class="range-note">${esc(entry.note)}</p>` : "";
    return `<div class="calc-box">
  <p><strong>Formula</strong></p>
  <code class="formula">${esc(entry.formula)}</code>
  <p><strong>Inputs:</strong> ${inputs}</p>
  ${demographics}
  ${sourceBlock(entry.formula_source, "Formula source")}
  ${interpretation}
  ${note}
</div>`;
  }

  function renderRange(entry, range, matched) {
    const si =
      range.optimal_si && entry.si
        ? `<span class="optimal-si">SI: ${formatOpt(range.optimal_si)} ${esc(entry.si.unit)}</span>`
        : "";
    const note = range.note ? `<p class="range-note">${esc(range.note)}</p>` : "";
    const abnormal = range.abnormal
      ? `<div class="abnormal"><p><span class="tier-badge abnormal">Abnormal</span> ${esc(abnormalText(range.abnormal, entry.unit))}${range.abnormal.note ? ` · ${esc(range.abnormal.note)}` : ""}</p>
  ${sourceBlock(range.abnormal.source, "Threshold source")}</div>`
      : "";
    return `<div class="range${matched ? " match" : ""}">
  <div class="range-main">
    <span class="optimal">${formatOpt(range.optimal)} ${esc(entry.unit)}</span>
    ${si}
    ${basisBadge(range.basis)}
    <span class="applies">${esc(appliesTo(range))}</span>
  </div>
  ${note}
  ${sourceBlock(range.source, "Source")}
  ${abnormal}
</div>`;
  }

  const DIRECTION_LABEL = {
    lower_better: "Lower is better",
    higher_better: "Higher is better",
    in_range: "Aim for the range",
    u_shaped: "U-shaped: risk rises on both sides",
  };
  const SPECIMEN_LABEL = {
    serum: "serum",
    plasma: "plasma",
    "whole-blood": "whole blood",
    "red-blood-cells": "red blood cells",
    urine: "urine",
    saliva: "saliva",
    "interstitial-fluid": "interstitial fluid",
  };

  function renderFacts(entry) {
    const facts = [];
    if (entry.direction) facts.push(`<span><strong>Direction:</strong> ${esc(DIRECTION_LABEL[entry.direction] || entry.direction)}</span>`);
    if (entry.specimen) {
      facts.push(`<span><strong>Specimen:</strong> ${esc(entry.specimen.map((x) => SPECIMEN_LABEL[x] || x).join(" or "))}</span>`);
    }
    if (entry.fasting) {
      const h = entry.fasting.hours;
      const hours = h ? (h.max === null ? ` (at least ${h.min} h)` : h.min === h.max ? ` (${h.min} h)` : ` (${h.min}–${h.max} h)`) : "";
      const label = entry.fasting.status === "required" ? "required" : "may be required";
      const link = entry.fasting.source.urls[0]
        ? ` · <a href="${esc(entry.fasting.source.urls[0])}" target="_blank" rel="noopener noreferrer">source</a>`
        : "";
      facts.push(`<span><strong>Fasting:</strong> ${esc(label + hours)}${link}</span>`);
    }
    const aliases = [...(entry.aliases?.en || []), ...(entry.aliases?.fr || [])];
    const aliasLine = aliases.length ? `<p class="aliases"><strong>Also reported as:</strong> ${esc(aliases.join(" · "))}</p>` : "";
    return (facts.length ? `<p class="facts">${facts.join("")}</p>` : "") + aliasLine;
  }

  function renderEntryCard(entry, displayedRanges, resolution, hasProfile) {
    const cat = categoryById.get(entry.category);
    const loinc = entry.loinc
      ? ` · LOINC <a href="https://loinc.org/${esc(entry.loinc)}/" target="_blank" rel="noopener noreferrer">${esc(entry.loinc)}</a>`
      : "";
    const si = entry.si ? ` · SI unit ${esc(entry.si.unit)}` : "";
    const description = entry.description
      ? `<p class="desc">${esc(entry.description)}</p>`
      : "";
    let profileBanner = "";
    if (hasProfile && resolution) {
      profileBanner = resolution.ok
        ? `<div class="profile-match">For your profile: <strong>${formatOpt(resolution.range.optimal)} ${esc(entry.unit)}</strong> · ${esc(appliesTo(resolution.range))} · ${esc(BASIS_LABEL[resolution.range.basis])}</div>`
        : `<div class="profile-match no-match">No range matches your profile: ${esc(resolution.reason)}</div>`;
    }
    const calc = entry.kind === "calculation" ? renderCalculationBox(entry) : "";
    const ranges = displayedRanges
      .map((range) => renderRange(entry, range, resolution?.ok && resolution.range === range))
      .join("\n");
    return `<article class="card" data-entry-id="${esc(entry.id)}">
  <div class="card-head">
    <div class="card-title">
      <h2><span class="abbr">${esc(entry.abbreviation)}</span> <span class="name-en">${esc(entry.name.en)}</span></h2>
      <p class="name-fr">${esc(entry.name.fr)}</p>
      <p class="meta">${esc(KIND_LABEL[entry.kind])} · ${esc(cat?.name.en || entry.category)} · <span class="name-fr">${esc(cat?.name.fr || "")}</span></p>
      <p class="ids"><span>id <code>${esc(entry.id)}</code></span><span>code <code>${esc(entry.code)}</code></span>${loinc}<span>unit <code>${esc(entry.unit)}</code>${si}</span></p>
      ${description}
      ${renderFacts(entry)}
    </div>
    <div class="card-actions no-print">
      <span class="badge kind">${esc(KIND_LABEL[entry.kind])}</span>
      <button class="btn small" type="button" data-add-id="${esc(entry.id)}">+ Add to panel</button>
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

    document.getElementById("result-count").textContent =
      `${results.length} of ${ENTRIES.length} entries shown`;
    const profileNote = document.getElementById("profile-note");
    if (hasProfile) {
      profileNote.textContent = `· Profile: ${describeProfile()}${onlyProfile ? " · applicable only" : " · matching range highlighted"}`;
    } else if (onlyProfile) {
      profileNote.textContent = "· Set a profile above to filter entries applicable to you";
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
      : `<div class="empty-state">No entries match these filters.</div>`;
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
      `<div class="stat ${key}"><strong>${value}</strong><span>${label}</span></div>`;
    return [
      stat("", "Tracked entries", ids.length),
      stat("below", "Below optimal", below),
      stat("within", "Within optimal", within),
      stat("above", "Above optimal", above),
      stat("abnormal", "Abnormal", abnormal),
      stat("unresolved", "Not evaluated", unresolved),
      stat("unresolved", "No value", noValue),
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
      <p class="pe-title"><span class="abbr">${esc(entry.abbreviation)}</span> · ${esc(entry.name.en)}</p>
      <p class="pe-sub">${esc(entry.name.fr)} · ${esc(KIND_LABEL[entry.kind])} · ${esc(cat?.name.en || entry.category)} · id <code>${esc(entry.id)}</code>${loinc}</p>
    </div>
    <button class="btn small ghost remove-entry-btn no-print" type="button" data-remove-id="${esc(entry.id)}">Remove</button>
  </div>
  <div class="pe-body">
    <div>
      <label class="value-label">Measured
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

    if (!ids.length) {
      entriesEl.innerHTML = `<div class="pe-empty">No values tracked yet. Search above to add a biomarker, longevity metric or derived calculation.</div>`;
      renderReport();
      return;
    }

    const evaluations = new Map(ids.map((id) => [id, evalForId(id)]));
    if (state.groupMode === "category") {
      const groups = [];
      for (const category of [...categoryById.values()].sort((a, b) => a.order - b.order)) {
        const groupIds = sortIds(ids.filter((id) => entryById.get(id).category === category.id));
        if (!groupIds.length) continue;
        groups.push({
          title: `${category.name.en} · ${category.name.fr}`,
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
          title: "Needs attention — outside optimal range",
          ids: sortIds(ids.filter((id) => statusGroupKey(evaluations.get(id)) === "out")),
        },
        {
          title: "Not evaluated — profile or range not resolved",
          ids: sortIds(
            ids.filter((id) => statusGroupKey(evaluations.get(id)) === "unresolved"),
          ),
        },
        {
          title: "No value entered",
          ids: sortIds(
            ids.filter((id) => statusGroupKey(evaluations.get(id)) === "no-value"),
          ),
        },
        {
          title: "Within optimal range",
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
    renderReport();
  }

  function renderReportItemHtml(entry, value, evaluation, computed) {
    const cat = categoryById.get(entry.category);
    const loinc = entry.loinc
      ? ` · LOINC <a href="https://loinc.org/${esc(entry.loinc)}/" target="_blank" rel="noopener noreferrer">${esc(entry.loinc)}</a>`
      : "";
    const heading = `${esc(entry.abbreviation)} — ${esc(entry.name.en)} / ${esc(entry.name.fr)}`;
    const meta = `${esc(KIND_LABEL[entry.kind])} · ${esc(cat?.name.en || entry.category)} · id <code>${esc(entry.id)}</code>${loinc}`;
    let statusBlock;
    if (evaluation.kind === "evaluated") {
      const range = evaluation.range;
      const si =
        range.optimal_si && entry.si
          ? `<p><strong>SI target:</strong> ${formatOpt(range.optimal_si)} ${esc(entry.si.unit)}</p>`
          : "";
      const note = range.note ? `<p><strong>Range note:</strong> ${esc(range.note)}</p>` : "";
      statusBlock = `<p><strong>Status:</strong> <span class="status-badge ${evaluation.status}">${STATUS_LABEL[evaluation.status]}</span></p>
<p><strong>Distance:</strong> ${esc(evaluation.distanceText)}</p>
<p><strong>Optimal target:</strong> ${formatOpt(range.optimal)} ${esc(entry.unit)} · ${esc(appliesTo(range))} · ${basisBadge(range.basis)}</p>
${si}
${note}
${sourceBlock(range.source, "Source")}`;
    } else {
      statusBlock = `<p><strong>Status:</strong> <span class="status-badge unresolved">Not evaluated</span></p>
<p><strong>Target:</strong> Not resolved — ${esc(evaluation.reason)}</p>`;
    }
    const calc =
      entry.kind === "calculation"
        ? `<p><strong>Formula:</strong> <code>${esc(entry.formula)}</code></p>
${sourceBlock(entry.formula_source, "Formula source")}`
        : "";
    return `<div class="report-item">
  <h4>${heading}</h4>
  <p class="pe-sub">${meta}</p>
  <p><strong>${computed ? "Computed" : "Measured"}:</strong> ${computed ? esc(formatComputed(value)) : formatNum(value)} ${esc(entry.unit)}${computed ? " (from the values in this panel)" : ""}</p>
  ${statusBlock}
  ${calc}
</div>`;
  }

  function renderReport() {
    const container = document.getElementById("report");
    const measuredIds = Object.keys(state.entries).filter((id) => effectiveValue(id).value !== null);
    const generated = new Date().toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const sexText = state.profile.sex
      ? state.profile.sex === "male"
        ? "Male"
        : "Female"
      : "Not set";
    const ageText = profileAge() !== null ? `${profileAge()} years` : "Not set";
    const ancestryText = state.profile.ancestry
      ? (() => {
          const pop = populationById.get(state.profile.ancestry);
          return pop ? `${pop.name.en} / ${pop.name.fr}` : state.profile.ancestry;
        })()
      : "Default (all ancestries)";

    let below = 0;
    let above = 0;
    let within = 0;
    let unresolved = 0;
    const evaluations = new Map();
    for (const id of measuredIds) {
      const evaluation = evalForId(id);
      evaluations.set(id, evaluation);
      if (evaluation.kind === "evaluated") {
        if (evaluation.status === "below") below++;
        else if (evaluation.status === "above") above++;
        else within++;
      } else {
        unresolved++;
      }
    }

    const header = `<div class="report-head">
  <p class="eyebrow">Longevity Ranges</p>
  <h2>Personal lab panel report</h2>
  <p class="report-meta">Generated ${esc(generated)} · dataset v${esc(DATA.version)}</p>
  <div class="report-profile">
    <span><strong>Sex:</strong> ${esc(sexText)}</span>
    <span><strong>Age:</strong> ${esc(ageText)}</span>
    <span><strong>Ancestry:</strong> ${esc(ancestryText)}</span>
  </div>
  <p class="report-disclaimer">${esc(DATA.disclaimer)} This report compares values only with the published optimal ranges; it does not calculate z-scores, hazard ratios or a diagnosis. Share and print with care: it contains personal health values.</p>
</div>`;

    if (!measuredIds.length) {
      container.innerHTML = `${header}<p class="report-empty">No measured values entered yet. Add values in the “My lab panel” tab to generate a report.</p>`;
      return;
    }

    const summary = `<div class="report-summary">
  <div class="stat below"><strong>${below}</strong><span>Below optimal</span></div>
  <div class="stat above"><strong>${above}</strong><span>Above optimal</span></div>
  <div class="stat within"><strong>${within}</strong><span>Within optimal</span></div>
  <div class="stat unresolved"><strong>${unresolved}</strong><span>Not evaluated</span></div>
</div>`;

    const groups = [
      {
        title: "Needs attention — outside optimal range",
        ids: sortIds(
          measuredIds.filter((id) => {
            const evaluation = evaluations.get(id);
            return evaluation.kind === "evaluated" && evaluation.status !== "within";
          }),
        ),
      },
      {
        title: "Not evaluated",
        ids: sortIds(
          measuredIds.filter((id) => evaluations.get(id).kind === "unresolved"),
        ),
      },
      {
        title: "Within optimal range",
        ids: sortIds(
          measuredIds.filter((id) => {
            const evaluation = evaluations.get(id);
            return evaluation.kind === "evaluated" && evaluation.status === "within";
          }),
        ),
      },
    ].filter((group) => group.ids.length);

    const body = groups
      .map(
        (group) => `<h3 class="report-group">${esc(group.title)}</h3>
${group.ids
  .map((id) => {
    const entry = entryById.get(id);
    const effective = effectiveValue(id);
    return renderReportItemHtml(entry, effective.value, evaluations.get(id), effective.computed);
  })
  .join("\n")}`,
      )
      .join("\n");
    container.innerHTML = `${header}${summary}${body}`;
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
    if (name === "report") renderReport();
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

  function addEntry(id, options) {
    const opts = options || {};
    if (!entryById.has(id)) return;
    if (state.entries[id]) {
      showToast("Already in panel");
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
    showToast("Added to panel");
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

  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }

  async function copyShareLink() {
    const hash = `#panel=${encodeShareState()}`;
    try {
      history.replaceState(null, "", hash);
    } catch {
      location.hash = hash;
    }
    const url = `${location.href.split("#")[0]}${hash}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        showToast("Share link copied to clipboard");
        return;
      }
      throw new Error("clipboard unavailable");
    } catch {
      const ok = legacyCopy(url);
      showToast(ok ? "Share link copied to clipboard" : "Share link is now in the address bar");
    }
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
      list.innerHTML = `<li class="combo-sub">No matching entries</li>`;
      list.hidden = false;
      return;
    }
    list.innerHTML = matches
      .map((entry) => {
        const inPanel = Boolean(state.entries[entry.id]);
        return `<li data-add-id="${esc(entry.id)}">
  <span><strong>${esc(entry.abbreviation)}</strong> · ${esc(entry.name.en)} <span class="combo-sub">${esc(entry.name.fr)}</span></span>
  <span class="combo-sub">${inPanel ? "In panel" : esc(KIND_LABEL[entry.kind])} · ${esc(entry.unit)}</span>
</li>`;
      })
      .join("");
    list.hidden = false;
  }

  function onProfileChange() {
    state.profile.sex = document.getElementById("profile-sex").value;
    state.profile.age = document.getElementById("profile-age").value;
    state.profile.ancestry = document.getElementById("profile-ancestry").value;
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
    renderReport();
  }

  function init() {
    document.title = `Longevity Ranges Explorer`;
    const meta = document.getElementById("dataset-meta");
    const rangeCount = ENTRIES.reduce((total, entry) => total + entry.ranges.length, 0);
    meta.innerHTML = `${ENTRIES.length} entries · ${rangeCount} sourced ranges · dataset v${esc(DATA.version)} · <a href="${esc(DATA.homepage)}" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="${esc(DATA.homepage)}/blob/main/dist/explorer.html" target="_blank" rel="noopener noreferrer">self-contained HTML</a>`;
    document.getElementById("homepage-link").href = DATA.homepage;
    document.getElementById("disclaimer").textContent = DATA.disclaimer;

    const ancestrySelect = document.getElementById("profile-ancestry");
    ancestrySelect.innerHTML = [
      `<option value="">Not set (default)</option>`,
      ...DATA.populations
        .filter((population) => population.id !== "all")
        .map(
          (population) =>
            `<option value="${esc(population.id)}">${esc(population.name.en)} · ${esc(population.name.fr)}</option>`,
        ),
    ].join("");

    const categorySelect = document.getElementById("filter-category");
    const usedCategories = new Set(ENTRIES.map((entry) => entry.category));
    categorySelect.innerHTML = [
      `<option value="">All categories</option>`,
      ...[...categoryById.values()]
        .filter((category) => usedCategories.has(category.id))
        .sort((a, b) => a.order - b.order)
        .map(
          (category) =>
            `<option value="${esc(category.id)}">${esc(category.name.en)} · ${esc(category.name.fr)}</option>`,
        ),
    ].join("");

    document.getElementById("profile-sex").value = state.profile.sex;
    document.getElementById("profile-age").value = state.profile.age;
    document.getElementById("profile-ancestry").value = state.profile.ancestry;
    document.getElementById("group-mode").value = state.groupMode;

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

    document.getElementById("results").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-add-id]");
      if (!button) return;
      addEntry(button.dataset.addId);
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
          showToast(`Added ${missing.length} input${missing.length > 1 ? "s" : ""}`);
        }
        return;
      }
      const button = event.target.closest("button[data-remove-id]");
      if (!button) return;
      const id = button.dataset.removeId;
      delete state.entries[id];
      saveState();
      renderPanel();
      showToast("Removed from panel");
    });

    document.getElementById("clear-panel").addEventListener("click", () => {
      if (!Object.keys(state.entries).length) return;
      if (!window.confirm("Remove all entries from your panel? This cannot be undone.")) return;
      state.entries = {};
      saveState();
      renderPanel();
      showToast("Panel cleared");
    });

    document.getElementById("print-report").addEventListener("click", () => {
      switchTab("report");
      setTimeout(() => window.print(), 80);
    });
    document.getElementById("share-panel").addEventListener("click", copyShareLink);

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

    if (openedFromShare) {
      switchTab("report");
      showToast("Loaded shared panel");
    }
  }

  init();
})();
